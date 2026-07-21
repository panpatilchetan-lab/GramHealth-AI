# -*- coding: utf-8 -*-
"""
GramHealth AI Database Models
Production-ready SQLAlchemy schema mapping all 18 required entities.
"""

import uuid
from datetime import datetime
from sqlalchemy import (
    Column, String, Integer, Float, Boolean, DateTime, Date, ForeignKey, Text, JSON, Enum, Index
)
from sqlalchemy.dialects.postgresql import UUID, JSONB
from sqlalchemy.orm import declarative_base, relationship

Base = declarative_base()

class User(Base):
    __tablename__ = "users"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    email = Column(String(255), unique=True, nullable=False, index=True)
    password_hash = Column(String(255), nullable=False)
    name = Column(String(255), nullable=False)
    role = Column(String(50), nullable=False, index=True) # Admin, Doctor, Nurse, ASHA Worker, ANM, Patient, District Officer
    phone = Column(String(50), nullable=True)
    village = Column(String(255), nullable=True, index=True)
    facility = Column(String(255), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    audit_logs = relationship("AuditLog", back_populates="user")
    registrations = relationship("Patient", foreign_keys="[Patient.registered_by]", back_populates="registrar")


class Patient(Base):
    __tablename__ = "patients"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    name = Column(String(255), nullable=False, index=True)
    age = Column(Integer, nullable=False)
    gender = Column(String(20), nullable=False)
    village = Column(String(255), nullable=False, index=True)
    photo_url = Column(String(512), nullable=True)
    blood_pressure = Column(String(50), nullable=True)
    blood_sugar = Column(String(50), nullable=True)
    weight = Column(Float, nullable=True) # kg
    height = Column(Float, nullable=True) # cm
    doctor_notes = Column(Text, nullable=True)
    ai_summary = Column(Text, nullable=True)
    registered_by = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow, index=True)

    # Relationships
    registrar = relationship("User", foreign_keys=[registered_by], back_populates="registrations")
    medical_records = relationship("MedicalRecord", back_populates="patient", cascade="all, delete-orphan")
    symptom_checks = relationship("SymptomCheck", back_populates="patient", cascade="all, delete-orphan")
    diagnoses = relationship("Diagnosis", back_populates="patient", cascade="all, delete-orphan")
    appointments = relationship("Appointment", back_populates="patient", cascade="all, delete-orphan")
    pregnancy_profile = relationship("Pregnancy", uselist=False, back_populates="patient", cascade="all, delete-orphan")
    child_profile = relationship("Child", uselist=False, back_populates="patient", cascade="all, delete-orphan")


class Doctor(Base):
    __tablename__ = "doctors"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=False, unique=True)
    specialty = Column(String(255), nullable=False)
    qualification = Column(String(255), nullable=False)
    hospital_id = Column(UUID(as_uuid=True), ForeignKey("hospitals.id"), nullable=True)
    license_number = Column(String(100), unique=True, nullable=False)
    is_active = Column(Boolean, default=True)


class AshaWorker(Base):
    __tablename__ = "asha_workers"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=False, unique=True)
    village_assigned = Column(String(255), nullable=False, index=True)
    supervisor_name = Column(String(255), nullable=True)
    performance_rating = Column(Float, default=5.0)


class MedicalRecord(Base):
    __tablename__ = "medical_records"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    patient_id = Column(UUID(as_uuid=True), ForeignKey("patients.id", ondelete="CASCADE"), nullable=False, index=True)
    date = Column(Date, nullable=False, default=datetime.utcnow)
    record_type = Column(String(100), nullable=False) # Prescription, Lab Report, Vaccination Card, ANC Register, General
    summary = Column(Text, nullable=False)
    extracted_data = Column(JSONB, nullable=True) # stores OCR JSON mappings
    image_url = Column(String(512), nullable=True)
    status = Column(String(50), default="Pending Review") # Verified, Pending Review
    created_at = Column(DateTime, default=datetime.utcnow)

    # Relationships
    patient = relationship("Patient", back_populates="medical_records")


class SymptomCheck(Base):
    __tablename__ = "symptoms"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    patient_id = Column(UUID(as_uuid=True), ForeignKey("patients.id", ondelete="CASCADE"), nullable=True, index=True)
    symptoms = Column(JSONB, nullable=False) # list of symptom strings
    duration = Column(String(100), nullable=False)
    severity = Column(String(50), nullable=False) # Mild, Moderate, Severe, Critical
    timestamp = Column(DateTime, default=datetime.utcnow)

    patient = relationship("Patient", back_populates="symptom_checks")


class Diagnosis(Base):
    __tablename__ = "diagnoses"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    patient_id = Column(UUID(as_uuid=True), ForeignKey("patients.id", ondelete="CASCADE"), nullable=False)
    condition = Column(String(255), nullable=False, index=True)
    probability = Column(Float, nullable=False)
    notes = Column(Text, nullable=True)
    diagnosed_by = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=True)
    timestamp = Column(DateTime, default=datetime.utcnow)

    patient = relationship("Patient", back_populates="diagnoses")


class Prescription(Base):
    __tablename__ = "prescriptions"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    patient_id = Column(UUID(as_uuid=True), ForeignKey("patients.id", ondelete="CASCADE"), nullable=False)
    doctor_id = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=False)
    diagnosis = Column(String(255), nullable=True)
    notes = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    medicines = relationship("PrescriptionMedicine", back_populates="prescription", cascade="all, delete-orphan")


class Medicine(Base):
    __tablename__ = "medicines"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    name = Column(String(255), unique=True, nullable=False, index=True)
    category = Column(String(100), nullable=False) # Antibiotic, Analgesic, OTC, etc.
    dosage_form = Column(String(100), nullable=False) # Tablet, Syrup, Injection
    indications = Column(Text, nullable=True)
    contraindications = Column(Text, nullable=True)
    available_stock = Column(Integer, default=0)
    reorder_level = Column(Integer, default=50)


class PrescriptionMedicine(Base):
    __tablename__ = "prescription_medicines"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    prescription_id = Column(UUID(as_uuid=True), ForeignKey("prescriptions.id", ondelete="CASCADE"), nullable=False)
    medicine_name = Column(String(255), nullable=False)
    dosage = Column(String(100), nullable=False) # e.g., 500mg
    frequency = Column(String(100), nullable=False) # e.g., Twice daily
    duration = Column(String(100), nullable=False) # e.g., 5 days

    prescription = relationship("Prescription", back_populates="medicines")


class Vaccination(Base):
    __tablename__ = "vaccinations"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    patient_id = Column(UUID(as_uuid=True), ForeignKey("patients.id", ondelete="CASCADE"), nullable=False)
    vaccine_name = Column(String(255), nullable=False)
    dose_number = Column(Integer, default=1)
    date_administered = Column(Date, nullable=False)
    administered_by = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=True)
    next_dose_due = Column(Date, nullable=True)


class Pregnancy(Base):
    __tablename__ = "pregnancy"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    patient_id = Column(UUID(as_uuid=True), ForeignKey("patients.id", ondelete="CASCADE"), nullable=False, unique=True)
    last_menstrual_period = Column(Date, nullable=False)
    expected_delivery_date = Column(Date, nullable=False)
    gestational_weeks = Column(Integer, default=0)
    risk_level = Column(String(50), default="Low") # Low, Medium, High
    anc_visits_completed = Column(Integer, default=0)
    nutrition_plan = Column(JSONB, nullable=True)
    danger_signs = Column(JSONB, nullable=True)

    patient = relationship("Patient", back_populates="pregnancy_profile")


class Child(Base):
    __tablename__ = "children"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    patient_id = Column(UUID(as_uuid=True), ForeignKey("patients.id", ondelete="CASCADE"), nullable=False, unique=True)
    birth_weight = Column(Float, nullable=True) # kg
    growth_metrics = Column(JSONB, nullable=True) # historical list of weight/height readings
    immunization_status = Column(JSONB, nullable=True) # list of vaccines and their dates
    milestones = Column(JSONB, nullable=True) # development achievements

    patient = relationship("Patient", back_populates="child_profile")


class Appointment(Base):
    __tablename__ = "appointments"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    patient_id = Column(UUID(as_uuid=True), ForeignKey("patients.id", ondelete="CASCADE"), nullable=False)
    provider_id = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=False)
    date = Column(Date, nullable=False)
    time = Column(String(50), nullable=False)
    purpose = Column(String(255), nullable=False)
    status = Column(String(50), default="Scheduled") # Scheduled, Completed, Cancelled
    village = Column(String(255), nullable=False, index=True)

    patient = relationship("Patient", back_populates="appointments")


class Hospital(Base):
    __tablename__ = "hospitals"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    name = Column(String(255), nullable=False, unique=True)
    type = Column(String(100), nullable=False) # PHC, CHC, District Hospital, Private
    distance_km = Column(Float, nullable=False)
    village = Column(String(255), nullable=False)
    contact = Column(String(100), nullable=False)
    beds_available = Column(Integer, default=0)
    has_ambulance = Column(Boolean, default=True)


class Notification(Base):
    __tablename__ = "notifications"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    title = Column(String(255), nullable=False)
    message = Column(Text, nullable=False)
    type = Column(String(100), nullable=False) # Emergency, ANC Reminder, Vaccination Alert, General
    village = Column(String(255), nullable=True, index=True)
    is_read = Column(Boolean, default=False)
    timestamp = Column(DateTime, default=datetime.utcnow)


class EmergencyCase(Base):
    __tablename__ = "emergency_cases"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    patient_name = Column(String(255), nullable=False)
    village = Column(String(255), nullable=False, index=True)
    symptoms = Column(Text, nullable=False)
    severity = Column(String(50), nullable=False) # Critical, Severe
    status = Column(String(50), default="Dispatched") # Dispatched, On Route, Resolved
    ambulance_id = Column(String(100), nullable=True)
    target_hospital = Column(String(255), nullable=True)
    timestamp = Column(DateTime, default=datetime.utcnow)


class HealthAnalytics(Base):
    __tablename__ = "health_analytics"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    village_name = Column(String(255), nullable=False, unique=True)
    health_score = Column(Float, default=100.0)
    vaccinated_percentage = Column(Float, default=0.0)
    high_risk_pregnancies_count = Column(Integer, default=0)
    diabetes_count = Column(Integer, default=0)
    hypertension_count = Column(Integer, default=0)
    last_computed = Column(DateTime, default=datetime.utcnow)


class AuditLog(Base):
    __tablename__ = "audit_logs"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=False)
    action = Column(String(255), nullable=False)
    details = Column(Text, nullable=False)
    ip_address = Column(String(100), nullable=True)
    timestamp = Column(DateTime, default=datetime.utcnow, index=True)

    user = relationship("User", back_populates="audit_logs")


# Database Indexes for query optimization
Index("idx_records_type_patient", MedicalRecord.patient_id, MedicalRecord.record_type)
Index("idx_audit_logs_time_user", AuditLog.user_id, AuditLog.timestamp)
