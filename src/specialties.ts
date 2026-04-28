export interface Specialty {
  id: string;
  title: string;
  description: string;
  category: 'kidney' | 'other';
  symptoms: string[];
  causes: string[];
  approach: string;
  lifestyle: string[];
  iconName: string;
}

export const specialties: Specialty[] = [
  {
    id: 'kidney-failure',
    title: 'Kidney Failure (Renal Failure)',
    description: 'Comprehensive support and management for kidney failure through homeopathic treatment.',
    category: 'kidney',
    symptoms: ['Reduced urine output', 'Fluid retention', 'Shortness of breath', 'Fatigue', 'Confusion'],
    causes: ['Diabetes', 'High Blood Pressure', 'Chronic infections', 'Autoimmune diseases'],
    approach: 'Our homeopathic protocol focuses on improving renal circulation, reducing inflammation, and supporting the natural filtration capacity of the kidneys.',
    lifestyle: ['Low salt diet', 'Controlled fluid intake', 'Regular monitoring of BUN and Creatinine'],
    iconName: 'Activity'
  },
  {
    id: 'ckd',
    title: 'Chronic Kidney Disease (CKD)',
    description: 'Long-term management to slow down the progression of chronic kidney disease.',
    category: 'kidney',
    symptoms: ['Nausea', 'Loss of appetite', 'Sleep problems', 'Persistent itching'],
    causes: ['Polycystic kidney disease', 'Glomerulonephritis', 'Long-term medication use'],
    approach: 'Stabilizing the CKD stage and preventing further decline in GFR using constitutional homeopathic remedies.',
    lifestyle: ['Avoiding processed foods', 'Light exercise', 'Stress management'],
    iconName: 'Droplets'
  },
  {
    id: 'esrd',
    title: 'End-Stage Renal Disease (ESRD)',
    description: 'Supportive care for patients at the most advanced stage of kidney disease.',
    category: 'kidney',
    symptoms: ['Severe fatigue', 'Weight loss', 'Nausea and vomiting', 'Chest pain'],
    causes: ['Advanced Stage CKD', 'Complications from systemic diseases'],
    approach: 'Focusing on quality of life, alleviating symptoms, and managing secondary complications effectively.',
    lifestyle: ['Strict dietary adherence', 'Monitoring phosphorus and potassium levels'],
    iconName: 'ShieldAlert'
  },
  {
    id: 'dialysis-support',
    title: 'Dialysis Support',
    description: 'Adjunctive treatment to manage dialysis-related complications and improve well-being.',
    category: 'kidney',
    symptoms: ['Muscle cramps', 'Low blood pressure during dialysis', 'Pruritus (itching)'],
    causes: ['Side effects of long-term dialysis treatment'],
    approach: 'Managing complications like anemia, bone disease, and fatigue associated with dialysis cycles.',
    lifestyle: ['Adequate protein intake (as advised)', 'Gentle activity', 'Positive mindset'],
    iconName: 'HeartPulse'
  },
  {
    id: 'skin-diseases',
    title: 'Skin Diseases',
    description: 'Natural healing for chronic skin conditions like eczema, psoriasis, and acne.',
    category: 'other',
    symptoms: ['Rashes', 'Itching', 'Skin plaques', 'Inflammation'],
    causes: ['Allergies', 'Autoimmune reactions', 'Toxicity'],
    approach: 'Detoxification and addressing the root cause of skin eruptions without harsh chemicals.',
    lifestyle: ['Hydration', 'Sun protection', 'Clean diet'],
    iconName: 'Zap'
  },
  {
    id: 'psychological-issues',
    title: 'Psychological Issues',
    description: 'Gentle support for anxiety, depression, and stress-related disorders.',
    category: 'other',
    symptoms: ['Anxiety', 'Panic attacks', 'Low mood', 'Insomnia'],
    causes: ['Stress', 'Unbalanced neurotransmitters', 'Emotional trauma'],
    approach: 'Harmonizing mind and body through individualised homeopathic constitutional treatment.',
    lifestyle: ['Meditation', 'Digital detox', 'Adequate sleep'],
    iconName: 'Brain'
  },
  {
    id: 'female-hormonal-problems',
    title: 'Female Hormonal Problems',
    description: 'Expert care for PCODs, irregular cycles, and menopausal concerns.',
    category: 'other',
    symptoms: ['Irregular periods', 'Infertility', 'Mood swings', 'Weight gain'],
    causes: ['Hormonal imbalance', 'Stress', 'Dietary factors'],
    approach: 'Normalizing hormonal cycles and supporting reproductive health naturally.',
    lifestyle: ['Balanced nutrition', 'Yoga', 'Regular checkups'],
    iconName: 'Users'
  },
  {
    id: 'male-health',
    title: 'Male health',
    description: 'Confidential and effective treatment for specific male health concerns.',
    category: 'other',
    symptoms: ['Low vitality', 'Stress', 'Physical weakness'],
    causes: ['Performance pressure', 'Nutritional deficiency', 'Sedentary lifestyle'],
    approach: 'Revitalizing the system and restoring confidence through holistic remedies.',
    lifestyle: ['Regular exercise', 'Protective diet', 'Avoiding stimulants'],
    iconName: 'User'
  },
  {
    id: 'hair-problems',
    title: 'Hair Problems',
    description: 'Treating hair fall and scalp issues from the roots.',
    category: 'other',
    symptoms: ['Excessive hair fall', 'Dandruff', 'Alopecia patches'],
    causes: ['Nutrition', 'Stress', 'Genetics'],
    approach: 'Stimulating hair follicles and managing hormonal triggers for hair loss.',
    lifestyle: ['Scalp hygiene', 'Protein-rich diet', 'Stress reduction'],
    iconName: 'Wind'
  },
  {
    id: 'liver-disorders',
    title: 'Liver Disorders',
    description: 'Support for fatty liver, hepatitis, and digestive health.',
    category: 'other',
    symptoms: ['Jaundice', 'Abdominal pain', 'Swelling', 'Poor digestion'],
    causes: ['Poor diet', 'Medication load', 'Viral infections'],
    approach: 'Regenerating liver cells and improving bile production and filtration.',
    lifestyle: ['Avoiding alcohol and fried food', 'Liver-friendly foods', 'Frequent small meals'],
    iconName: 'Activity'
  }
];
