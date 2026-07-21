/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Agent } from "./types";

export const AGENTS: Agent[] = [
  {
    id: "health-screening",
    name: "Health Screening Agent",
    description: "Analyzes symptoms, calculates severity indexes, flags red alerts, and generates preliminary diagnostic routing.",
    avatar: "🏥",
    color: "from-blue-500 to-indigo-600",
    responsibilities: [
      "Process patient symptom inputs",
      "Calculate clinical urgency (Mild, Moderate, Severe, Critical)",
      "Flag acute emergency indicators",
      "Recommend immediate diagnostic steps"
    ]
  },
  {
    id: "medical-knowledge",
    name: "Medical Knowledge Agent",
    description: "Answers general medical questions, explains conditions/medications, and provides government welfare details.",
    avatar: "📚",
    color: "from-teal-500 to-emerald-600",
    responsibilities: [
      "Explain common diseases & formulations",
      "Provide standard vaccination timelines",
      "Map national NHM guidelines",
      "Explain eligibility for government schemes (PMMVY, JSY)"
    ]
  },
  {
    id: "maternal-care",
    name: "Maternal Care Agent",
    description: "Pregnancy milestone tracker scheduling ANC checkups, monitoring gestational risks, and compiling prenatal nutrition plans.",
    avatar: "🤰",
    color: "from-pink-500 to-rose-600",
    responsibilities: [
      "Track gestational weeks and EDD",
      "Draft customized maternal dietary recommendations",
      "Flag obstetric emergency signs (convulsions, bleeding)",
      "Log required Antenatal Care (ANC) benchmarks"
    ]
  },
  {
    id: "child-health",
    name: "Child Health Agent",
    description: "Monitors child growth tracks, maps milestone progress, flags nutrition deficits, and structures immunization schedules.",
    avatar: "👶",
    color: "from-amber-500 to-orange-600",
    responsibilities: [
      "Track pediatric immunization compliance",
      "Analyze weight/height charts for MAM/SAM indicators",
      "Map development milestones (social, motor, language)",
      "Flag pediatric illness indicators"
    ]
  },
  {
    id: "chronic-disease",
    name: "Chronic Disease Agent",
    description: "Manages diabetes and hypertension logs, monitors metabolic trends, and prescribes dietary/lifestyle interventions.",
    avatar: "❤️",
    color: "from-violet-500 to-purple-600",
    responsibilities: [
      "Track daily Blood Pressure and Blood Sugar trends",
      "Flag chronic medication non-compliance risks",
      "Advise salt, sugar, and lifestyle modifications",
      "Correlate systemic indicators with organ health"
    ]
  },
  {
    id: "medicine-recommendation",
    name: "Medicine Recommendation Agent",
    description: "Provides safety profiling, contraindications, allergies alerts, and dosage guidelines for rural OTC formulations.",
    avatar: "💊",
    color: "from-cyan-500 to-sky-600",
    responsibilities: [
      "Detail primary OTC indications",
      "Cross-check drug-drug interactions",
      "Audit penicillin, sulfa, and NSAID allergy risks",
      "Identify the nearest sub-centre drug inventory"
    ]
  },
  {
    id: "emergency-response",
    name: "Emergency Response Agent",
    description: "Instantly recognizes life-threatening events, initiates ambulance dispatchers, and advises emergency first-aid.",
    avatar: "🚨",
    color: "from-red-500 to-rose-700",
    responsibilities: [
      "Identify clinical emergency signals",
      "Orchestrate automatic ambulance dispatches",
      "Guide step-by-step first-aid protocols",
      "Alert PHC supervisor and district officing teams"
    ]
  },
  {
    id: "medical-record",
    name: "Medical Record Agent",
    description: "Parses documents, prescriptions, and lab profiles using Gemini Vision to synthesize structured record fields.",
    avatar: "📋",
    color: "from-emerald-500 to-teal-600",
    responsibilities: [
      "Perform secure vision character extraction (OCR)",
      "Map values for Hemoglobin, Blood Sugar, and HbA1c",
      "Format digital summary records of lab logs",
      "Translate paper records into structured health parameters"
    ]
  }
];

export const LANGUAGES = [
  { code: "English", label: "English (General)" },
  { code: "Hindi", label: "हिन्दी (Hindi)" },
  { code: "Marathi", label: "मราठी (Marathi)" },
  { code: "Gujarati", label: "ગુજરાતી (Gujarati)" },
  { code: "Tamil", label: "தமிழ் (Tamil)" },
  { code: "Kannada", label: "ಕನ್ನಡ (Kannada)" }
];

export const VILLAGES = ["Pipri", "Khadri", "Mansar", "Bhandara"];

export const HEALTH_SCHEMES = [
  {
    name: "Pradhan Mantri Matru Vandana Yojana (PMMVY)",
    type: "Maternal Cash Incentive",
    benefits: "Direct Benefit Transfer (DBT) of ₹5,000 in three installments to the mother's bank account for the first living child.",
    eligibility: "Pregnant and lactating mothers registered under the MCP (Mother-Child Protection) Card system. Excludes government employees.",
    documents: "MCP Card records, Aadhaar-linked Bank Passbook, Husband's Aadhaar Card."
  },
  {
    name: "Janani Suraksha Yojana (JSY)",
    type: "Safe Motherhood Intervention",
    benefits: "Cash assistance of ₹1,400 for institutional delivery in rural government clinics, and an incentive of ₹600 for the accompanying ASHA worker.",
    eligibility: "All rural pregnant women delivering in public health institutions (PHCs, CHCs, or Sub-District hospitals).",
    documents: "Birth registration certificate, JSY referral slip from active local ASHA supervisor."
  },
  {
    name: "Ayushman Bharat (PM-JAY)",
    type: "National Health Protection Scheme",
    benefits: "Provides free cashless secondary and tertiary healthcare coverage of up to ₹5,000,000 per family per year.",
    eligibility: "Families listed in the rural deprivation categories of the SECC-2011 index (e.g., landless households, kuccha houses).",
    documents: "Ayushman Golden card, Aadhaar card, family Ration Card copy."
  },
  {
    name: "Kilkari SMS Scheme",
    type: "Mobile Health Information Delivery",
    benefits: "Sends 72 free weekly audio messages regarding maternal health, post-natal care, and infant immunization straight to mobile phones.",
    eligibility: "All pregnant women registered in the Mother and Child Tracking System (MCTS).",
    documents: "Standard mobile number registration."
  }
];
