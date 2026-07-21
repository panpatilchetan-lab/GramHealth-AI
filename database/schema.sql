-- GramHealth AI - Database Schema definition
-- Dialect: PostgreSQL (Version 15+)

-- Enable extension for UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Users Table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL, -- Admin, Doctor, Nurse, ASHA Worker, ANM, Patient, District Officer
    phone VARCHAR(50),
    village VARCHAR(255),
    facility VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_village ON users(village);

-- 2. Patients Table
CREATE TABLE patients (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    age INT NOT NULL,
    gender VARCHAR(20) NOT NULL,
    village VARCHAR(255) NOT NULL,
    photo_url VARCHAR(512),
    blood_pressure VARCHAR(50),
    blood_sugar VARCHAR(50),
    weight FLOAT, -- kg
    height FLOAT, -- cm
    doctor_notes TEXT,
    ai_summary TEXT,
    registered_by UUID REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_patients_name ON patients(name);
CREATE INDEX idx_patients_village ON patients(village);

-- 3. Doctors Table
CREATE TABLE doctors (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE UNIQUE,
    specialty VARCHAR(255) NOT NULL,
    qualification VARCHAR(255) NOT NULL,
    license_number VARCHAR(100) UNIQUE NOT NULL,
    is_active BOOLEAN DEFAULT TRUE
);

-- 4. ASHA Workers Table
CREATE TABLE asha_workers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE UNIQUE,
    village_assigned VARCHAR(255) NOT NULL,
    performance_rating FLOAT DEFAULT 5.0
);

-- 5. Hospitals Table
CREATE TABLE hospitals (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) UNIQUE NOT NULL,
    type VARCHAR(100) NOT NULL, -- PHC, CHC, District Hospital, Private
    distance_km FLOAT NOT NULL,
    village VARCHAR(255) NOT NULL,
    contact VARCHAR(100) NOT NULL,
    beds_available INT DEFAULT 0,
    has_ambulance BOOLEAN DEFAULT TRUE
);

-- 6. Medical Records Table
CREATE TABLE medical_records (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    patient_id UUID REFERENCES patients(id) ON DELETE CASCADE NOT NULL,
    date DATE NOT NULL DEFAULT CURRENT_DATE,
    record_type VARCHAR(100) NOT NULL, -- Prescription, Lab Report, Vaccination Card, General
    summary TEXT NOT NULL,
    extracted_data JSONB,
    image_url VARCHAR(512),
    status VARCHAR(50) DEFAULT 'Pending Review', -- Verified, Pending Review
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_records_patient ON medical_records(patient_id);
CREATE INDEX idx_records_type ON medical_records(record_type);

-- 7. Symptoms Table
CREATE TABLE symptoms (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    patient_id UUID REFERENCES patients(id) ON DELETE CASCADE,
    symptoms JSONB NOT NULL,
    duration VARCHAR(100) NOT NULL,
    severity VARCHAR(50) NOT NULL,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 8. Diagnoses Table
CREATE TABLE diagnoses (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    patient_id UUID REFERENCES patients(id) ON DELETE CASCADE NOT NULL,
    condition VARCHAR(255) NOT NULL,
    probability FLOAT NOT NULL,
    notes TEXT,
    diagnosed_by UUID REFERENCES users(id) ON DELETE SET NULL,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_diagnoses_patient ON diagnoses(patient_id);
CREATE INDEX idx_diagnoses_condition ON diagnoses(condition);

-- 9. Prescriptions Table
CREATE TABLE prescriptions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    patient_id UUID REFERENCES patients(id) ON DELETE CASCADE NOT NULL,
    doctor_id UUID REFERENCES users(id) NOT NULL,
    diagnosis VARCHAR(255),
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 10. Medicines Table
CREATE TABLE medicines (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) UNIQUE NOT NULL,
    category VARCHAR(100) NOT NULL,
    dosage_form VARCHAR(100) NOT NULL,
    indications TEXT,
    contraindications TEXT,
    available_stock INT DEFAULT 0,
    reorder_level INT DEFAULT 50
);

-- 11. Prescription Medicines Table (Junction)
CREATE TABLE prescription_medicines (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    prescription_id UUID REFERENCES prescriptions(id) ON DELETE CASCADE NOT NULL,
    medicine_name VARCHAR(255) NOT NULL,
    dosage VARCHAR(100) NOT NULL,
    frequency VARCHAR(100) NOT NULL,
    duration VARCHAR(100) NOT NULL
);

-- 12. Vaccinations Table
CREATE TABLE vaccinations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    patient_id UUID REFERENCES patients(id) ON DELETE CASCADE NOT NULL,
    vaccine_name VARCHAR(255) NOT NULL,
    dose_number INT DEFAULT 1,
    date_administered DATE NOT NULL,
    administered_by UUID REFERENCES users(id),
    next_dose_due DATE
);

-- 13. Pregnancy Table (Maternal tracker)
CREATE TABLE pregnancy (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    patient_id UUID REFERENCES patients(id) ON DELETE CASCADE UNIQUE NOT NULL,
    last_menstrual_period DATE NOT NULL,
    expected_delivery_date DATE NOT NULL,
    gestational_weeks INT DEFAULT 0,
    risk_level VARCHAR(50) DEFAULT 'Low', -- Low, Medium, High
    anc_visits_completed INT DEFAULT 0,
    nutrition_plan JSONB,
    danger_signs JSONB
);

-- 14. Children Table
CREATE TABLE children (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    patient_id UUID REFERENCES patients(id) ON DELETE CASCADE UNIQUE NOT NULL,
    birth_weight FLOAT,
    growth_metrics JSONB,
    immunization_status JSONB,
    milestones JSONB
);

-- 15. Appointments Table
CREATE TABLE appointments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    patient_id UUID REFERENCES patients(id) ON DELETE CASCADE NOT NULL,
    provider_id UUID REFERENCES users(id) NOT NULL,
    date DATE NOT NULL,
    time VARCHAR(50) NOT NULL,
    purpose VARCHAR(255) NOT NULL,
    status VARCHAR(50) DEFAULT 'Scheduled',
    village VARCHAR(255) NOT NULL
);

CREATE INDEX idx_appts_village ON appointments(village);

-- 16. Emergency Cases Table
CREATE TABLE emergency_cases (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    patient_name VARCHAR(255) NOT NULL,
    village VARCHAR(255) NOT NULL,
    symptoms TEXT NOT NULL,
    severity VARCHAR(50) NOT NULL,
    status VARCHAR(50) DEFAULT 'Dispatched', -- Dispatched, On Route, Resolved
    ambulance_id VARCHAR(100),
    target_hospital VARCHAR(255),
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 17. Health Analytics Table
CREATE TABLE health_analytics (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    village_name VARCHAR(255) UNIQUE NOT NULL,
    health_score FLOAT DEFAULT 100.0,
    vaccinated_percentage FLOAT DEFAULT 0.0,
    high_risk_pregnancies_count INT DEFAULT 0,
    diabetes_count INT DEFAULT 0,
    hypertension_count INT DEFAULT 0,
    last_computed TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 18. Audit Logs Table
CREATE TABLE audit_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE RESTRICT NOT NULL,
    action VARCHAR(255) NOT NULL,
    details TEXT NOT NULL,
    ip_address VARCHAR(100),
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_audit_logs_user ON audit_logs(user_id);
CREATE INDEX idx_audit_logs_timestamp ON audit_logs(timestamp);


-- =========================================================================
-- SEED DATA
-- =========================================================================

-- Insert standard role accounts
INSERT INTO users (id, email, password_hash, name, role, phone, village, facility) VALUES
('a0000000-0000-0000-0000-000000000001', 'admin@gramhealth.ai', '$2b$12$Zp4CmsjT3U7EitIqbe/U0.mB1S28PzT4n1g9k8l7m6n5o4p5q6r7s', 'District Officer Chetna', 'District Officer', '+91 94220 54123', 'Ramtek', 'Nagpur District HQ'),
('a0000000-0000-0000-0000-000000000002', 'doctor@gramhealth.ai', '$2b$12$Zp4CmsjT3U7EitIqbe/U0.mB1S28PzT4n1g9k8l7m6n5o4p5q6r7s', 'Dr. Alok Sen', 'Doctor', '+91 98234 56789', 'Ramtek', 'Pipri Primary Health Centre'),
('a0000000-0000-0000-0000-000000000003', 'asha@gramhealth.ai', '$2b$12$Zp4CmsjT3U7EitIqbe/U0.mB1S28PzT4n1g9k8l7m6n5o4p5q6r7s', 'Rani Shinde', 'ASHA Worker', '+91 88888 77777', 'Pipri', 'Pipri Sub-Centre');

-- Insert hospital listings
INSERT INTO hospitals (id, name, type, distance_km, village, contact, beds_available, has_ambulance) VALUES
('h0000000-0000-0000-0000-000000000001', 'Pipri Primary Health Centre', 'PHC', 1.2, 'Pipri', '+91 98230 11002', 6, TRUE),
('h0000000-0000-0000-0000-000000000002', 'Ramtek Community Health Centre', 'CHC', 12.5, 'Ramtek', '+91 71142 55061', 30, TRUE),
('h0000000-0000-0000-0000-000000000003', 'District General Hospital Nagpur', 'District Hospital', 45.0, 'Nagpur', '+91 71225 32155', 350, TRUE);

-- Insert inventory
INSERT INTO medicines (id, name, category, dosage_form, indications, contraindications, available_stock, reorder_level) VALUES
(uuid_generate_v4(), 'Paracetamol 500mg', 'Analgesic', 'Tablet', 'Fever, mild pain', 'Liver disease', 500, 100),
(uuid_generate_v4(), 'Amoxicillin 250mg', 'Antibiotic', 'Capsule', 'Bacterial infections', 'Penicillin allergy', 250, 50),
(uuid_generate_v4(), 'Oral Rehydration Salts (ORS)', 'Rehydration', 'Sachet', 'Dehydration, Diarrhea', 'Severe kidney failure', 1000, 200),
(uuid_generate_v4(), 'Iron Folic Acid (IFA) Red', 'Nutritional Supplement', 'Tablet', 'Maternal anemia', 'Thalassemia', 2000, 500);

-- Insert analytics summaries
INSERT INTO health_analytics (id, village_name, health_score, vaccinated_percentage, high_risk_pregnancies_count, diabetes_count, hypertension_count) VALUES
(uuid_generate_v4(), 'Pipri', 78.5, 92.4, 3, 8, 16),
(uuid_generate_v4(), 'Khadri', 81.2, 95.0, 1, 4, 9),
(uuid_generate_v4(), 'Mansar', 69.4, 84.1, 5, 12, 22);
