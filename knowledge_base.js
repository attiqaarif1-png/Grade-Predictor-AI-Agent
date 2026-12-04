const ALL_SYMPTOMS = [
  "Fever",
  "Headache",
  "Cough",
  "Sore Throat",
  "Fatigue",
  "Nausea",
  "Vomiting",
  "Diarrhea",
  "Body Aches",
  "Chills",
  "Runny Nose",
  "Shortness of Breath",
  "Chest Pain",
  "Skin Rash",
  "Dizziness",
  "Loss of Appetite",
  "Frequent Urination",
  "Blurred Vision"
];

const DISEASE_RULES = {
  "Common Cold": {
    symptoms: ["Runny Nose", "Sore Throat", "Cough", "Headache", "Fatigue"],
    required: 3, weight: 1.0
  },
  "Influenza (Flu)": {
    symptoms: ["Fever", "Body Aches", "Fatigue", "Headache", "Cough", "Chills", "Sore Throat", "Loss of Appetite"],
    required: 4, weight: 1.2
  },
  "COVID-19": {
    symptoms: ["Fever", "Cough", "Fatigue", "Body Aches", "Sore Throat", "Headache", "Shortness of Breath", "Chills", "Diarrhea"],
    required: 3, weight: 1.5
  },
  "Typhoid Fever": {
    symptoms: ["Fever", "Headache", "Loss of Appetite", "Nausea", "Diarrhea", "Fatigue", "Body Aches", "Chills"],
    required: 4, weight: 1.3
  },
  "Dengue Fever": {
    symptoms: ["Fever", "Headache", "Body Aches", "Skin Rash", "Nausea", "Vomiting", "Fatigue", "Chills"],
    required: 4, weight: 1.4
  },
  "Malaria": {
    symptoms: ["Fever", "Chills", "Headache", "Nausea", "Vomiting", "Fatigue", "Body Aches", "Diarrhea"],
    required: 4, weight: 1.4
  },
  "Diabetes (Type 2)": {
    symptoms: ["Frequent Urination", "Fatigue", "Blurred Vision", "Dizziness", "Loss of Appetite"],
    required: 2, weight: 1.2
  },
  "Hypertension": {
    symptoms: ["Headache", "Dizziness", "Chest Pain", "Shortness of Breath", "Blurred Vision", "Nausea"],
    required: 3, weight: 1.1
  },
  "Pneumonia": {
    symptoms: ["Fever", "Cough", "Shortness of Breath", "Chest Pain", "Chills", "Fatigue", "Nausea"],
    required: 4, weight: 1.5
  }
};

const MEDICINE_DB = {
  "Common Cold": [
    { name: "Paracetamol (Panadol)", dosage: "500mg every 6 hrs", note: "For fever & pain relief" },
    { name: "Cetirizine", dosage: "10mg once daily", note: "For runny nose & sneezing" },
    { name: "Vitamin C", dosage: "1000mg daily", note: "Boosts immunity" }
  ],
  "Influenza (Flu)": [
    { name: "Oseltamivir (Tamiflu)", dosage: "75mg twice daily for 5 days", note: "Antiviral — start early" },
    { name: "Paracetamol", dosage: "500–1000mg every 6 hrs", note: "Fever & body ache relief" },
    { name: "Oral Rehydration Salts", dosage: "As needed", note: "Prevent dehydration" }
  ],
  "COVID-19": [
    { name: "Paracetamol", dosage: "500mg every 6 hrs", note: "Fever management" },
    { name: "Vitamin D3", dosage: "2000 IU daily", note: "Immune support" },
    { name: "Zinc Supplement", dosage: "50mg daily", note: "Immune function" }
  ],
  "Typhoid Fever": [
    { name: "Ciprofloxacin", dosage: "500mg twice daily for 10–14 days", note: "First-line antibiotic" },
    { name: "Paracetamol", dosage: "500mg every 6 hrs", note: "Fever control" },
    { name: "ORS", dosage: "2–3 liters daily", note: "Hydration essential" }
  ],
  "Dengue Fever": [
    { name: "Paracetamol", dosage: "500mg every 6 hrs", note: "Fever & pain — Avoid NSAIDs!" },
    { name: "ORS / IV Fluids", dosage: "Adequate hydration", note: "Most critical treatment" },
    { name: "Papaya Leaf Extract", dosage: "30ml twice daily", note: "May raise platelet count" }
  ],
  "Malaria": [
    { name: "Artemether + Lumefantrine (Coartem)", dosage: "Per weight chart, 3-day course", note: "First-line antimalarial" },
    { name: "Paracetamol", dosage: "500mg every 6 hrs", note: "Fever management" }
  ],
  "Diabetes (Type 2)": [
    { name: "Metformin", dosage: "500mg twice daily with meals", note: "First-line oral medication" },
    { name: "Glibenclamide", dosage: "5mg once daily", note: "If Metformin insufficient" }
  ],
  "Hypertension": [
    { name: "Amlodipine", dosage: "5–10mg once daily", note: "Calcium channel blocker" },
    { name: "Losartan", dosage: "50mg once daily", note: "ACE inhibitor" },
    { name: "Hydrochlorothiazide", dosage: "25mg once daily", note: "Diuretic" }
  ],
  "Pneumonia": [
    { name: "Amoxicillin-Clavulanate", dosage: "625mg twice daily for 7 days", note: "First-line antibiotic" },
    { name: "Paracetamol", dosage: "1000mg every 6 hrs", note: "Fever reduction" },
    { name: "Azithromycin", dosage: "500mg once daily for 5 days", note: "Atypical pneumonia" }
  ]
};

const PRECAUTIONS_DB = {
  "Common Cold": ["Rest and stay warm", "Drink 8–10 glasses of water daily", "Avoid close contact with others", "Wash hands frequently with soap", "Steam inhalation helps nasal congestion"],
  "Influenza (Flu)": ["Stay home and rest until fever-free for 24 hours", "Drink plenty of fluids — water, juices, soups", "Get vaccinated yearly to prevent future infections", "Wear a mask around others"],
  "COVID-19": ["Isolate immediately in a separate room", "Wear an N95 or surgical mask at all times", "Monitor oxygen levels with a pulse oximeter", "Seek emergency care if breathing worsens", "Stay hydrated and eat nutritious food"],
  "Typhoid Fever": ["Drink only boiled or purified water", "Eat freshly cooked hot food; avoid street food", "Wash hands before eating and after toilet use", "Complete the full antibiotic course"],
  "Dengue Fever": ["Avoid Aspirin and Ibuprofen — increases bleeding risk!", "Eliminate stagnant water around home", "Use mosquito repellents and wear full-sleeved clothing", "Monitor platelet count regularly"],
  "Malaria": ["Sleep under insecticide-treated mosquito nets", "Use mosquito repellents containing DEET", "Wear long-sleeved clothes at dusk and dawn", "Drain water containers near home"],
  "Diabetes (Type 2)": ["Monitor blood sugar levels regularly", "Follow a low-sugar, high-fiber diet", "Exercise at least 30 minutes daily", "Avoid processed foods and sugary drinks", "Never skip prescribed medication"],
  "Hypertension": ["Reduce salt intake to less than 1 tsp per day", "Avoid smoking and alcohol", "Exercise regularly — 30 min brisk walking daily", "Monitor blood pressure daily"],
  "Pneumonia": ["Rest completely and avoid strenuous activity", "Drink warm fluids to loosen mucus", "Complete the full antibiotic course", "Seek immediate care if breathing worsens"]
};
