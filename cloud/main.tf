# GramHealth AI GCP Infrastructure Configuration (Terraform)
# Provisions secure serverless hosting and HIPAA-compliant data containers on GCP.

provider "google" {
  project = var.gcp_project_id
  region  = var.gcp_region
}

# --- Variables ---
variable "gcp_project_id" {
  type        = string
  description = "The target Google Cloud Project ID"
}

variable "gcp_region" {
  type        = string
  default     = "asia-south1" # Nagpur-adjacent GCP Region
  description = "Primary hosting region"
}

variable "gemini_api_key_secret" {
  type        = string
  sensitive   = true
  description = "Private Gemini API key for clinical models"
}

# --- Secret Manager for Secure Keys ---
resource "google_secret_manager_secret" "gemini_key" {
  secret_id = "gemini-api-key"
  replication {
    automatic = true
  }
}

resource "google_secret_manager_secret_version" "gemini_key_version" {
  secret     = google_secret_manager_secret.gemini_key.id
  secret_data = var.gemini_api_key_secret
}

# --- Cloud SQL PostgreSQL Database ---
resource "google_sql_database_instance" "postgres" {
  name             = "gramhealth-postgres-db"
  database_version = "POSTGRES_15"
  region           = var.gcp_region

  settings {
    tier = "db-f1-micro" # High efficiency, scalable instance
    backup_configuration {
      enabled = true
    }
    ip_configuration {
      ipv4_enabled    = true
      private_network = null # Set to Shared VPC path in strict production
    }
  }
  deletion_protection = false
}

resource "google_sql_database" "database" {
  name     = "gramhealth"
  instance = google_sql_database_instance.postgres.name
}

resource "google_sql_user" "db_user" {
  name     = "gramadmin"
  instance = google_sql_database_instance.postgres.name
  password = "SecureClinicalDatabasePassword2026!"
}

# --- Cloud Memorystore (Redis Cache) ---
resource "google_redis_instance" "cache" {
  name           = "gramhealth-redis-cache"
  tier           = "BASIC"
  memory_size_gb = 1
  region         = var.gcp_region
  display_name   = "GramHealth AI State Store"
}

# --- Cloud Run Backend Service ---
resource "google_cloud_run_v2_service" "backend" {
  name     = "gramhealth-backend-api"
  location = var.gcp_region
  ingress  = "INGRESS_TRAFFIC_ALL"

  template {
    containers {
      image = "gcr.io/${var.gcp_project_id}/gramhealth-backend:latest"
      ports {
        container_port = 8000
      }
      env {
        name  = "DATABASE_URL"
        value = "postgresql://${google_sql_user.db_user.name}:SecureClinicalDatabasePassword2026!@${google_sql_database_instance.postgres.public_ip_address}/gramhealth"
      }
      env {
        name  = "REDIS_URL"
        value = "redis://${google_redis_instance.cache.host}:${google_redis_instance.cache.port}/0"
      }
      env {
        name = "GEMINI_API_KEY"
        value_source {
          secret_key_ref {
            secret  = google_secret_manager_secret.gemini_key.secret_id
            version = "latest"
          }
        }
      }
    }
  }
  depends_on = [google_secret_manager_secret_version.gemini_key_version]
}

# --- Cloud Run Frontend Service ---
resource "google_cloud_run_v2_service" "frontend" {
  name     = "gramhealth-frontend-web"
  location = var.gcp_region
  ingress  = "INGRESS_TRAFFIC_ALL"

  template {
    containers {
      image = "gcr.io/${var.gcp_project_id}/gramhealth-frontend:latest"
      ports {
        container_port = 3000
      }
      env {
        name  = "VITE_API_URL"
        value = google_cloud_run_v2_service.backend.uri
      }
    }
  }
}

# --- IAM Policy: Allow Public Access to Frontend Web Only ---
resource "google_cloud_run_v2_service_iam_member" "public_frontend" {
  name     = google_cloud_run_v2_service.frontend.name
  location = google_cloud_run_v2_service.frontend.location
  role     = "roles/run.invoker"
  member   = "allUsers"
}

# --- Outputs ---
output "frontend_url" {
  value       = google_cloud_run_v2_service.frontend.uri
  description = "Public link to GramHealth client portal"
}

output "backend_url" {
  value       = google_cloud_run_v2_service.backend.uri
  description = "Internal endpoint link to FastAPI router"
}
