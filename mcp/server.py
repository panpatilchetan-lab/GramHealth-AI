# -*- coding: utf-8 -*-
"""
GramHealth FastMCP server implementation
Provides external clinical tools and grounding for Vertex AI models.
"""

import sys
import uuid
from typing import Dict, Any, List, Optional
from mcp.server.fastmcp import FastMCP

# Initialize FastMCP server
mcp = FastMCP("GramHealth Rural Intelligence Tools")

# --- Mock Databases for Clinical Tool Retrieval ---

PATIENT_MOCK = {
    "9a8e2d45-3c1b-4f7d-8e6c-2f3b4a5d6e7f": {
        "name": "Lakshmi Bai",
        "age": 27,
        "village": "Pipri",
        "allergies": ["Penicillin"],
        "medical_history": ["G1P0", "Mild anemia"],
        "pregnancy_status": {
            "is_pregnant": True,
            "weeks": 24,
            "risk_level": "Medium",
            "anc_completed": 2
        }
    },
    "1c2b3a4d-5e6f-7a8b-9c0d-1e2f3a4b5c6d": {
        "name": "Ramesh Kumar",
        "age": 52,
        "village": "Khadri",
        "allergies": ["Sulfa drugs"],
        "medical_history": ["Type 2 Diabetes", "Hypertension"],
        "pregnancy_status": {"is_pregnant": False}
    }
}

MEDICINE_MOCK = {
    "paracetamol": {
        "indications": "Fever, mild-to-moderate pain relief.",
        "dosage": "500mg-650mg three times daily after meals.",
        "interactions": "Avoid other paracetamol-containing formulations. Safe with mild food.",
        "warnings": "Do not exceed 4g per day. Watch for pre-existing liver conditions."
    },
    "metformin": {
        "indications": "Type 2 Diabetes Mellitus management.",
        "dosage": "500mg once or twice daily with breakfast or dinner.",
        "interactions": "Can interact with iodinated contrast media. Monitor alcohol intake.",
        "warnings": "Risk of lactic acidosis. Contraindicated in severe renal impairment."
    },
    "amoxicillin": {
        "indications": "Bacterial infections (strep throat, respiratory tracks, otitis media).",
        "dosage": "250mg-500mg thrice daily for 5-7 days.",
        "interactions": "May decrease oral contraceptive efficacy. Do not take with antacids.",
        "warnings": "Contraindicated in penicillin allergic patients. Complete entire course."
    }
}

SCHEMES_MOCK = [
    {
        "name": "Pradhan Mantri Matru Vandana Yojana (PMMVY)",
        "benefits": "Maternity cash incentive of ₹5,000 in three installments for pregnant women.",
        "eligibility": "Pregnant and lactating mothers for the first living child. Excludes govt employees.",
        "documents": "Mother-Child Protection Card (MCP), Aadhaar Card, Bank Passbook."
    },
    {
        "name": "Janani Suraksha Yojana (JSY)",
        "benefits": "Direct cash assistance of ₹1,400 for institutional delivery in rural PHCs.",
        "eligibility": "All pregnant women delivering in government health facilities in rural areas.",
        "documents": "Delivery registration certificate, ASHA referral slip."
    },
    {
        "name": "Ayushman Bharat PM-JAY",
        "benefits": "Cashless health cover of up to ₹5 Lakhs per family per year for secondary/tertiary care.",
        "eligibility": "Families listed in SECC-2011 database, rural houses with specific deprivation criteria.",
        "documents": "Ayushman Golden Card, Aadhaar Card, Ration Card."
    }
]

HOSPITALS_MOCK = [
    {
        "name": "Pipri Primary Health Centre (PHC)",
        "type": "PHC",
        "distance": 1.2,
        "beds_available": 6,
        "has_ambulance": True,
        "contact": "+91 98230 11002"
    },
    {
        "name": "Ramtek Community Health Centre (CHC)",
        "type": "CHC",
        "distance": 12.5,
        "beds_available": 30,
        "has_ambulance": True,
        "contact": "+91 71142 55061"
    },
    {
        "name": "District General Hospital Nagpur",
        "type": "District Hospital",
        "distance": 45.0,
        "beds_available": 350,
        "has_ambulance": True,
        "contact": "+91 71225 32155"
    }
]

# --- Tool Implementations ---

@mcp.tool()
def patient_record_lookup(patient_id: str) -> Dict[str, Any]:
    """
    Lookup a patient's digital health record and active risk flags by patient_id.
    """
    patient = PATIENT_MOCK.get(patient_id)
    if not patient:
        return {"error": f"Patient with ID {patient_id} not found."}
    return {"patient_id": patient_id, "record": patient}

@mcp.tool()
def medicine_database(name: str) -> Dict[str, Any]:
    """
    Query the local pharmacy database for medicine indications, standard dosage, alerts, and interactions.
    """
    clean_name = name.lower().strip()
    med = MEDICINE_MOCK.get(clean_name)
    if not med:
        return {
            "error": f"Medicine '{name}' is not in the rural formulary. Refer to Medical Officer."
        }
    return {"medicine": name, "details": med}

@mcp.tool()
def government_scheme_lookup(symptoms_or_condition: str) -> List[Dict[str, Any]]:
    """
    Find matching national government healthcare schemes based on pregnancy, maternal condition, or general diagnostics.
    """
    matches = []
    query = symptoms_or_condition.lower()
    for scheme in SCHEMES_MOCK:
        if (any(word in query for word in ["pregnant", "pregnancy", "delivery", "birth", "maternal", "baby", "anc"]) 
            and "Matru" in scheme["name"] or "Suraksha" in scheme["name"]):
            matches.append(scheme)
        elif "poor" in query or "insurance" in query or "cashless" in query or "hospital" in query:
            if "Ayushman" in scheme["name"]:
                matches.append(scheme)
    
    if not matches:
        return SCHEMES_MOCK # Return all if no specific match
    return matches

@mcp.tool()
def hospital_locator(village: str) -> List[Dict[str, Any]]:
    """
    Locate the nearest PHC, CHC, and referral hospital based on the current village location.
    """
    # Simply returns hospitals mapped with calculated/static distances for rural context
    return HOSPITALS_MOCK

@mcp.tool()
def ambulance_dispatch(village: str, emergency_details: str) -> Dict[str, Any]:
    """
    Dispatch a simulated ambulance from the nearest PHC to the specified village.
    """
    case_id = str(uuid.uuid4())[:8]
    return {
        "success": True,
        "case_id": f"EMG-{case_id.upper()}",
        "message": f"Ambulance dispatched from nearest PHC to village '{village}'. ETA: 12-18 minutes.",
        "status": "On Route",
        "gps_lock": "21.1458° N, 79.0882° E",
        "notified_supervisor": True
    }

@mcp.tool()
def health_statistics(village_name: str) -> Dict[str, Any]:
    """
    Fetch consolidated public health statistics, disease thresholds, and high-risk pregnancy counts for a village.
    """
    # Simple static mapping representing localized health indexes
    if village_name.lower() == "pipri":
        return {
            "village": "Pipri",
            "health_index": 78.5,
            "active_patients": 142,
            "immunization_coverage": "92%",
            "high_risk_pregnancy_cases": 3,
            "diabetes_prevalence": "6.2%",
            "hypertension_prevalence": "12.4%",
            "active_outbreaks": ["Mild Waterborne Diarrhea"]
        }
    return {
        "village": village_name,
        "health_index": 82.1,
        "active_patients": 89,
        "immunization_coverage": "95%",
        "high_risk_pregnancy_cases": 1,
        "diabetes_prevalence": "4.8%",
        "hypertension_prevalence": "9.1%",
        "active_outbreaks": []
    }

if __name__ == "__main__":
    # Start FastMCP server CLI
    mcp.run()
