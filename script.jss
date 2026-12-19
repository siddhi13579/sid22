const healthDatabase = [
  {
    name: "Common Cold",
    keywords: ["cold", "common cold", "runny nose", "blocked nose",
      "sneezing", "stuffy nose", "nasal congestion"],
    possibleConditions: [
      "Common cold (viral infection)",
      "Allergic rhinitis",
      "Sinusitis",
      "Influenza"
    ],
    symptoms: [
      "Runny or blocked nose",
      "Sneezing",
      "Sore throat",
      "Mild cough",
      "Watery eyes"
    ],
    tests: [
      "Usually no tests are required",
      "Flu or COVID-19 testing if clinically indicated"
    ],
    care: [
      "Drink plenty of fluids",
      "Rest adequately",
      "Try saline nasal spray",
      "Use a clean humidifier if helpful"
    ],
    treatment: "Treatment is usually supportive. A clinician or pharmacist can advise whether symptom-relief medicines are appropriate. Antibiotics do not treat ordinary viral colds."
  },

  {
    name: "Headache",
    keywords: ["headache", "head pain", "migraine",
      "pain in head", "head feels heavy"],
    possibleConditions: [
      "Tension-type headache",
      "Migraine",
      "Sinus-related headache",
      "Dehydration",
      "Eye strain"
    ],
    symptoms: [
      "Pain or pressure in the head",
      "Sensitivity to light",
      "Nausea",
      "Neck or shoulder tightness",
      "Visual disturbances"
    ],
    tests: [
      "Usually no tests for an uncomplicated headache",
      "Neurological examination",
      "Brain imaging if red flags or examination findings warrant it"
    ],
    care: [
      "Rest in a quiet environment",
      "Drink water",
      "Take breaks from screens",
      "Maintain regular sleep"
    ],
    treatment: "Treatment depends on the headache type and your medical history. Ask a healthcare professional before using pain-relief medicines."
  },

  {
    name: "Neck Knots or Neck Lumps",
    keywords: ["neck knot", "knots on neck", "neck lump",
      "lump in neck", "swelling in neck", "neck muscle knot",
      "tight neck", "neck stiffness"],
    possibleConditions: [
      "Muscle tension or trigger point",
      "Swollen lymph node",
      "Muscle strain",
      "Thyroid enlargement",
      "Other causes of neck swelling"
    ],
    symptoms: [
      "A small lump or tight area",
      "Neck pain or stiffness",
      "Tenderness",
      "Pain when turning the head",
      "Possible fever if an infection is present"
    ],
    tests: [
      "Physical examination",
      "Neck ultrasound if a lump needs evaluation",
      "Blood tests if infection or thyroid disease is suspected"
    ],
    care: [
      "Avoid repeatedly pressing or squeezing the lump",
      "Maintain comfortable neck posture",
      "Use gentle movement if it is muscle tightness",
      "Arrange a medical examination for a new or persistent lump"
    ],
    treatment: "Treatment depends on whether the problem is muscular, an enlarged lymph node, thyroid-related, or another cause. A new, growing, hard, or persistent neck lump should be assessed by a clinician."
  },

  {
    name: "Vomiting",
    keywords: ["vomiting", "vomit", "throwing up",
      "nausea", "feeling sick", "cannot keep food down"],
    possibleConditions: [
      "Gastroenteritis",
      "Food poisoning",
      "Acid reflux or gastritis",
      "Migraine",
      "Medication side effect"
    ],
    symptoms: [
      "Nausea",
      "Stomach cramps",
      "Diarrhea",
      "Loss of appetite",
      "Dehydration"
    ],
    tests: [
      "Usually no tests for mild, short-term vomiting",
      "Blood tests if dehydration or another illness is suspected",
      "Stool tests in selected cases",
      "Pregnancy testing when relevant"
    ],
    care: [
      "Take small, frequent sips of oral rehydration solution",
      "Avoid large meals until nausea settles",
      "Try bland foods when able to eat",
      "Watch for signs of dehydration"
    ],
    treatment: "Treatment depends on the cause. A clinician may consider anti-nausea medication. Do not self-medicate, especially if vomiting is persistent."
  },

  {
    name: "Ear Pain",
    keywords: ["ear pain", "earache", "pain in ear",
      "ear infection", "blocked ear", "ear ringing",
      "ear discharge"],
    possibleConditions: [
      "Middle-ear infection",
      "Outer-ear infection",
      "Earwax blockage",
      "Pressure changes",
      "Dental or jaw-related pain"
    ],
    symptoms: [
      "Pain inside or around the ear",
      "Blocked sensation",
      "Reduced hearing",
      "Ear discharge",
      "Fever in some infections"
    ],
    tests: [
      "Ear examination using an otoscope",
      "Hearing test if hearing is affected",
      "Further examination if symptoms persist"
    ],
    care: [
      "Keep the ear dry",
      "Do not insert cotton buds or other objects",
      "Avoid putting oil or unprescribed drops into the ear",
      "Seek medical advice if pain continues"
    ],
    treatment: "Treatment depends on the cause. Some infections need prescription treatment, while others do not. Sudden hearing loss needs urgent medical assessment."
  },

  {
    name: "Blurred Vision",
    keywords: ["blurred vision", "blurry vision",
      "blurry eyes", "vision blur", "cannot see clearly",
      "unclear vision", "double vision", "vision problem"],
    possibleConditions: [
      "Refractive error",
      "Dry eyes",
      "Eye strain",
      "Migraine-related visual symptoms",
      "Eye disease or neurological conditions"
    ],
    symptoms: [
      "Unclear or hazy vision",
      "Difficulty focusing",
      "Headache",
      "Eye discomfort",
      "Double vision in some cases"
    ],
    tests: [
      "Visual acuity test",
      "Eye examination",
      "Refraction test",
      "Eye pressure measurement when indicated",
      "Additional neurological assessment if needed"
    ],
    care: [
      "Do not drive while vision is blurred",
      "Take a break from screens",
      "Avoid rubbing your eyes",
      "Arrange an eye examination"
    ],
    treatment: "Treatment depends on the cause and may involve glasses, eye drops, or specialist care. Sudden blurred vision, especially in one eye, needs urgent medical assessment."
  },

  {
    name: "Stomach Pain",
    keywords: ["stomach pain", "abdominal pain",
      "stomach ache", "belly pain", "gas pain",
      "stomach cramps"],
    possibleConditions: [
      "Indigestion",
      "Gastritis",
      "Gastroenteritis",
      "Constipation",
      "Other abdominal conditions"
    ],
    symptoms: [
      "Abdominal cramps",
      "Bloating",
      "Nausea",
      "Vomiting",
      "Changes in bowel movements"
    ],
    tests: [
      "Physical examination",
      "Blood tests if indicated",
      "Urine tests",
      "Ultrasound or other imaging if needed"
    ],
    care: [
      "Drink fluids",
      "Eat small meals if tolerated",
      "Avoid foods that worsen symptoms",
      "Seek medical attention for severe or persistent pain"
    ],
    treatment: "Treatment depends on the location and cause of the pain. Severe abdominal pain needs prompt medical assessment."
  }
];
