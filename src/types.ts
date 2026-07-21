/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Role = 'Admin' | 'Doctor' | 'Nurse' | 'ASHA Worker' | 'ANM' | 'Patient' | 'District Officer';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  village?: string;
  facility?: string;
  phone?: string;
}

export interface FamilyDetail {
  relation: string;
  name: string;
  age: number;
  healthConditions?: string;
}

export interface Patient {
  id: string;
  photo?: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  village: string;
  familyDetails: FamilyDetail[];
  medicalHistory: string[];
  currentMedicines: string[];
  allergies: string[];
  vaccinationHistory: string[];
  pregnancyStatus?: {
    isPregnant: boolean;
    lastMenstrualPeriodDate?: string;
    expectedDeliveryDate?: string;
    gestationalWeeks?: number;
    riskLevel?: 'Low' | 'Medium' | 'High';
    ancVisitsCompleted: number;
    nutritionPlan?: string[];
    dangerSigns?: string[];
  };
  childStatus?: {
    isChild: boolean;
    birthWeight?: number;
    immunizationStatus?: { vaccine: string; date: string; status: 'Scheduled' | 'Given' | 'Overdue' }[];
    growthMetrics?: { date: string; weight: number; height: number; bmi: number; percentile: number }[];
    developmentalMilestones?: { milestone: string; achievedDate?: string; status: 'Achieved' | 'Pending' | 'Delayed' }[];
  };
  bloodPressure: string;
  bloodSugar: string;
  weight: number;
  height: number;
  doctorNotes?: string;
  aiSummary?: string;
  createdAt: string;
}

export interface MedicalRecord {
  id: string;
  patientId: string;
  patientName: string;
  doctorName: string;
  date: string;
  recordType: 'Prescription' | 'Lab Report' | 'Vaccination Card' | 'ANC Register' | 'General';
  summary: string;
  extractedData?: {
    medicines?: { name: string; dosage: string; frequency: string; duration: string }[];
    vitals?: { bp?: string; bs?: string; hb?: string; temp?: string };
    labResults?: { parameter: string; value: string; status: 'Normal' | 'Abnormal' }[];
    riskScore?: string;
  };
  imageUrl?: string;
  status: 'Verified' | 'Pending Review';
}

export interface SymptomCheck {
  id: string;
  patientId?: string;
  symptoms: string[];
  duration: string;
  severity: 'Mild' | 'Moderate' | 'Severe' | 'Critical';
  analysis: {
    suspectedConditions: { condition: string; probability: number; description: string }[];
    urgency: 'Emergency' | 'Consult Doctor' | 'Home Care';
    dangerFlags: string[];
    recommendedNextSteps: string[];
    otcMedicines: { name: string; dosage: string; purpose: string }[];
  };
  timestamp: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  providerName: string;
  providerRole: 'Doctor' | 'Nurse' | 'ANM';
  date: string;
  time: string;
  purpose: string;
  status: 'Scheduled' | 'Completed' | 'Cancelled';
  village: string;
}

export interface Hospital {
  id: string;
  name: string;
  type: 'PHC' | 'CHC' | 'District Hospital' | 'Private';
  distance: number; // in km
  village: string;
  contact: string;
  bedsAvailable: number;
  specialties: string[];
  hasAmbulance: boolean;
}

export interface EmergencyCase {
  id: string;
  patientName: string;
  village: string;
  symptoms: string;
  severity: 'Critical' | 'Severe';
  status: 'Dispatched' | 'On Route' | 'Resolved';
  ambulanceId?: string;
  targetHospital?: string;
  ashaWorker?: string;
  timestamp: string;
}

export interface HealthAnalytics {
  villageStats: {
    villageName: string;
    healthScore: number; // 0 - 100
    population: number;
    vaccinatedPercentage: number;
    highRiskPregnanciesCount: number;
    diabetesCount: number;
    hypertensionCount: number;
  }[];
  diseaseTrends: {
    month: string;
    malaria: number;
    dengue: number;
    typhoid: number;
    respiratory: number;
    diarrhea: number;
  }[];
  maternalRiskStats: {
    riskLevel: 'Low' | 'Medium' | 'High';
    count: number;
  }[];
  immunizationCoverage: {
    vaccine: string;
    percentage: number;
  }[];
  medicineStock: {
    name: string;
    availableStock: number;
    requiredStock: number;
    status: 'In Stock' | 'Low Stock' | 'Out of Stock';
  }[];
}

export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  userRole: Role;
  action: string;
  details: string;
  ipAddress: string;
  timestamp: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'Emergency' | 'ANC Reminder' | 'Vaccination Alert' | 'Visit Schedule' | 'General';
  village?: string;
  isRead: boolean;
  timestamp: string;
}

export type AgentID = 
  | 'health-screening' 
  | 'medical-knowledge' 
  | 'maternal-care' 
  | 'child-health' 
  | 'chronic-disease' 
  | 'medicine-recommendation' 
  | 'emergency-response' 
  | 'medical-record';

export interface Agent {
  id: AgentID;
  name: string;
  description: string;
  avatar: string;
  color: string;
  responsibilities: string[];
}
