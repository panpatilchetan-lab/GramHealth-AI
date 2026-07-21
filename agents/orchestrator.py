# -*- coding: utf-8 -*-
"""
GramHealth Multi-Agent Orchestrator (Google ADK Style)
Simulates Google Agent Development Kit patterns for multi-agent systems.
"""

import os
import json
from typing import Dict, Any, List, Optional
from @google.genai import GoogleGenAI
from @google.genai.types import GenerateContentConfig, Type

class ClinicalOrchestrator:
    """
    Orchestrator that routes patient query inputs to specialized clinical sub-agents.
    """
    def __init__(self, api_key: Optional[str] = None):
        # Fallback to env variable
        key = api_key or os.getenv("GEMINI_API_KEY")
        self.ai = GoogleGenAI(
            apiKey=key,
            httpOptions={"headers": {"User-Agent": "aistudio-build"}}
        )
        self.model = "gemini-3.5-flash"

    async def route_and_execute(self, patient_id: Optional[str], text_input: str, context: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
        """
        1. Classifies patient query to identify the active sub-agent.
        2. Executes selected sub-agent with proper clinical constraints and tools.
        3. Formulates structured diagnostic output.
        """
        # Step 1: Sub-agent selection routing
        agent_id = await self._classify_intent(text_input)
        
        # Step 2: Set prompt context based on agent identity
        system_instruction = self._get_agent_prompt(agent_id, context)
        
        # Step 3: Call model with specialized clinical persona
        response = await self.ai.models.generateContent(
            model=self.model,
            contents=text_input,
            config=GenerateContentConfig(
                systemInstruction=system_instruction,
                temperature=0.2,
                responseMimeType="application/json" if agent_id in ["health-screening", "medical-record"] else "text/plain"
            )
        )
        
        # Format unified response package
        try:
            content_text = response.text
            parsed_json = None
            if agent_id in ["health-screening", "medical-record"]:
                parsed_json = json.loads(content_text)
        except Exception:
            parsed_json = {"error": "Failed parsing clinical structured payload."}
            content_text = response.text

        return {
            "routed_agent_id": agent_id,
            "response_text": content_text,
            "structured_payload": parsed_json,
            "clinical_safety_flag": "Green" if "EMERGENCY" not in text_input.upper() else "Orange_Urgent"
        }

    async def _classify_intent(self, text: str) -> str:
        """
        Utilizes Gemini to classify user intent into one of the 8 sub-agent IDs.
        """
        prompt = f"""
        Classify the following rural patient health request into exactly one of these agent IDs:
        - 'health-screening' (symptoms, pain, fever, diagnosis)
        - 'medical-knowledge' (vaccine questions, general medicine, WHO guidelines, schemes)
        - 'maternal-care' (pregnancy, LMP, ANC, gestational weight, baby development in womb)
        - 'child-health' (infant immunizations, birth weight, growth charts, milestones)
        - 'chronic-disease' (diabetes, high blood pressure, logging vitals, diet control)
        - 'medicine-recommendation' (OTC tablets, dosing schedule, interactions, pharmacy)
        - 'emergency-response' (chest pain, accidents, bleeding, poison, call ambulance)
        - 'medical-record' (uploading report, clinical summaries, database lookup)

        User Request: "{text}"
        
        Output only the string of the matching agent ID. Do not include any punctuation.
        """
        response = await self.ai.models.generateContent(
            model=self.model,
            contents=prompt
        )
        classification = response.text.strip().lower()
        
        # Safe fallback check
        valid_agents = [
            "health-screening", "medical-knowledge", "maternal-care", "child-health",
            "chronic-disease", "medicine-recommendation", "emergency-response", "medical-record"
        ]
        for agent in valid_agents:
            if agent in classification:
                return agent
        return "health-screening"

    def _get_agent_prompt(self, agent_id: str, context: Optional[Dict[str, Any]] = None) -> str:
        """
        Returns structured clinical personas for the selected sub-agent.
        """
        patient_context = f"Active patient details: {json.dumps(context)}" if context else "No historical records linked."
        
        prompts = {
            "health-screening": f"""
            You are the GramHealth Health Screening Agent. Analyze patient symptoms, assess severity, and output a structured JSON response.
            {patient_context}
            JSON Schema:
            {{
              "suspectedConditions": [{{"condition": "...", "probability": 0.85, "reason": "..."}}],
              "severity": "Mild|Moderate|Severe|Critical",
              "recommendedNextSteps": ["..."],
              "dangerFlags": ["..."]
            }}
            """,
            "medical-knowledge": f"""
            You are the GramHealth Medical Knowledge Agent. Answer healthcare questions, explain conditions, medicines, schedules, and government welfare eligibility using WHO/National Health Mission clinical standards.
            {patient_context}
            Provide comforting, jargon-free explanations suitable for rural families.
            """,
            "maternal-care": f"""
            You are the GramHealth Maternal Care Agent. Advise on pregnancy timelines, scheduling Antenatal Care (ANC) checkups, high-risk flags, custom diet structures, and labor preparedness indicators.
            {patient_context}
            Always flag heavy bleeding, blurred vision, or severe headaches as absolute obstetric emergencies.
            """,
            "child-health": f"""
            You are the GramHealth Child Health Agent. Advise on child immunization schedules (BCG, Polio, Rotavirus, DPT, Measles), growth metrics tracking, malnutrition identifiers (SAM/MAM), and milestone schedules.
            {patient_context}
            """,
            "chronic-disease": f"""
            You are the GramHealth Chronic Disease Agent. Monitor blood pressure (hypertension) and blood glucose (diabetes) logs. 
            {patient_context}
            Interpret vitals and recommend physical activity, salt/sugar reduction, and consistent dosing.
            """,
            "medicine-recommendation": f"""
            You are the GramHealth Medicine Recommendation Agent. Provide standard rural formulary OTC options (Paracetamol, ORS, Cetirizine), dose parameters, drug-interaction warnings, and allergy flags.
            {patient_context}
            Always advise consulting the PHC medical officer before taking prescription medication.
            """,
            "emergency-response": f"""
            You are the GramHealth Emergency Response Agent. Identify clinical emergencies (stroke, massive hemorrhage, severe burns, heart attack).
            Provide immediate step-by-step first-aid and advice for nearby hospital relocation.
            {patient_context}
            """,
            "medical-record": f"""
            You are the GramHealth Medical Record Agent. Parse clinical text, prescriptions, or laboratory logs and structure the clinical parameters.
            {patient_context}
            Output JSON:
            {{
              "recordType": "Prescription|Lab Report|Vaccination Card",
              "vitals": {{"bp": "...", "hb": "...", "sugar": "..."}},
              "medicines": [{{"name": "...", "dose": "..."}}],
              "summary": "..."
            }}
            """
        }
        return prompts.get(agent_id, prompts["health-screening"])
