export type KnowledgeEntry = {
  question: string;
  answer: string;
  keywords: string[];
};

export const cardiologyKnowledge: KnowledgeEntry[] = [
  {
    question: "What is atrial fibrillation?",
    answer:
      "Atrial fibrillation (AFib) is the most common sustained cardiac arrhythmia. It occurs when the upper chambers of the heart beat irregularly and often rapidly. This can reduce blood flow efficiency and increase the risk of stroke and heart failure.",
    keywords: ["atrial fibrillation", "afib", "irregular heartbeat", "arrhythmia"],
  },
  {
    question: "What are the symptoms of heart failure?",
    answer:
      "Heart failure occurs when the heart cannot pump blood effectively. Symptoms commonly include shortness of breath, fatigue, swelling of the legs or ankles, reduced exercise tolerance, and fluid retention.",
    keywords: ["heart failure", "symptoms of heart failure", "shortness of breath", "fluid retention"],
  },
  {
    question: "How does high blood pressure affect the heart?",
    answer:
      "High blood pressure forces the heart to work harder to circulate blood. Over time this can enlarge the heart muscle, weaken cardiac function, and increase the risk of heart attack, stroke, and heart failure.",
    keywords: ["high blood pressure", "hypertension", "blood pressure", "affect the heart"],
  },
  {
    question: "What is an ECG and what does it measure?",
    answer:
      "An electrocardiogram (ECG) records the electrical activity of the heart. It is used to evaluate heart rhythm, heart rate, conduction abnormalities, and signs of various cardiac conditions.",
    keywords: ["ecg", "electrocardiogram", "heart rhythm", "electrical activity"],
  },
  {
    question: "What causes a heart attack?",
    answer:
      "A heart attack occurs when blood flow through a coronary artery becomes blocked, usually due to plaque buildup and clot formation. This prevents oxygen from reaching part of the heart muscle and can result in tissue damage.",
    keywords: ["heart attack", "myocardial infarction", "coronary artery", "blocked artery"],
  },
];

export const fallbackCardiologyResponse =
  "I am currently a prototype cardiology assistant. My knowledge base is still limited and I cannot answer that question yet.";
