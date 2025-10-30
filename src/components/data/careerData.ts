export interface DreamJob {
  id: string;
  title: string;
  category: "Science" | "Commerce" | "Humanities";
  requiredSkills: string[];
  certificates: string[];
  requiredEducation: string;
  targetScore: number;
  stream?: string;
  keySubjects: string[];
}

export const DREAM_JOBS: DreamJob[] = [
  // Science Careers
  {
    id: "doctor",
    title: "Doctor",
    category: "Science",
    requiredSkills: ["Critical Thinking", "Problem Solving", "Communication", "Empathy", "Attention to Detail", "Medical Knowledge"],
    certificates: ["NEET Qualification", "MBBS Degree", "Medical License", "Specialization (MD/MS)"],
    requiredEducation: "MBBS from recognized medical college",
    targetScore: 95,
    stream: "Science (PCB)",
    keySubjects: ["Biology", "Chemistry", "Physics"]
  },
  {
    id: "engineer-software",
    title: "Software Engineer",
    category: "Science",
    requiredSkills: ["Programming", "Problem Solving", "Critical Thinking", "Teamwork", "Data Structures", "Algorithms"],
    certificates: ["B.Tech/B.E. in Computer Science", "Certifications in Programming Languages", "Cloud Certifications (AWS/Azure)"],
    requiredEducation: "B.Tech/B.E. in Computer Science or related field",
    targetScore: 85,
    stream: "Science (PCM)",
    keySubjects: ["Mathematics", "Physics", "Computer Science"]
  },
  {
    id: "data-scientist",
    title: "Data Scientist",
    category: "Science",
    requiredSkills: ["Programming", "Statistics", "Machine Learning", "Data Analysis", "Python", "SQL"],
    certificates: ["B.Tech/B.Sc. in relevant field", "Data Science Certifications", "ML/AI Certifications"],
    requiredEducation: "Bachelor's in Computer Science/Statistics/Mathematics",
    targetScore: 85,
    stream: "Science (PCM)",
    keySubjects: ["Mathematics", "Computer Science", "Statistics"]
  },
  {
    id: "aerospace-engineer",
    title: "Aerospace Engineer",
    category: "Science",
    requiredSkills: ["Engineering Design", "Mathematics", "Physics", "Problem Solving", "CAD Software", "Aerodynamics"],
    certificates: ["B.Tech in Aerospace Engineering", "Professional Engineering License", "Specialized Certifications"],
    requiredEducation: "B.Tech in Aerospace Engineering",
    targetScore: 88,
    stream: "Science (PCM)",
    keySubjects: ["Physics", "Mathematics", "Chemistry"]
  },
  {
    id: "biotechnologist",
    title: "Biotechnologist",
    category: "Science",
    requiredSkills: ["Research", "Laboratory Skills", "Genetics", "Microbiology", "Critical Thinking", "Data Analysis"],
    certificates: ["B.Tech/B.Sc. in Biotechnology", "Research Certifications", "Lab Safety Certifications"],
    requiredEducation: "B.Tech/B.Sc. in Biotechnology",
    targetScore: 82,
    stream: "Science (PCB)",
    keySubjects: ["Biology", "Chemistry", "Mathematics"]
  },
  {
    id: "pharmacist",
    title: "Pharmacist",
    category: "Science",
    requiredSkills: ["Pharmaceutical Knowledge", "Attention to Detail", "Communication", "Chemistry", "Patient Care"],
    certificates: ["B.Pharm/D.Pharm", "Pharmacy License", "Drug Safety Certifications"],
    requiredEducation: "Bachelor of Pharmacy (B.Pharm)",
    targetScore: 80,
    stream: "Science (PCB)",
    keySubjects: ["Chemistry", "Biology", "Mathematics"]
  },
  {
    id: "architect",
    title: "Architect",
    category: "Science",
    requiredSkills: ["Design", "Creativity", "CAD Software", "Mathematics", "Communication", "Project Management"],
    certificates: ["B.Arch Degree", "Council of Architecture Registration", "Green Building Certifications"],
    requiredEducation: "Bachelor of Architecture (B.Arch)",
    targetScore: 85,
    stream: "Science (PCM)",
    keySubjects: ["Mathematics", "Physics", "Drawing"]
  },
  {
    id: "marine-biologist",
    title: "Marine Biologist",
    category: "Science",
    requiredSkills: ["Research", "Biology", "Oceanography", "Data Analysis", "Diving", "Conservation"],
    certificates: ["B.Sc. in Marine Biology", "Diving Certifications", "Research Publications"],
    requiredEducation: "B.Sc./M.Sc. in Marine Biology",
    targetScore: 78,
    stream: "Science (PCB)",
    keySubjects: ["Biology", "Chemistry", "Environmental Science"]
  },
  {
    id: "civil-engineer",
    title: "Civil Engineer",
    category: "Science",
    requiredSkills: ["Engineering Design", "Project Management", "AutoCAD", "Structural Analysis", "Mathematics"],
    certificates: ["B.Tech in Civil Engineering", "Professional Engineering License", "Project Management Certifications"],
    requiredEducation: "B.Tech in Civil Engineering",
    targetScore: 82,
    stream: "Science (PCM)",
    keySubjects: ["Physics", "Mathematics", "Chemistry"]
  },
  {
    id: "environmental-scientist",
    title: "Environmental Scientist",
    category: "Science",
    requiredSkills: ["Research", "Environmental Science", "Data Analysis", "Chemistry", "Policy Knowledge"],
    certificates: ["B.Sc. in Environmental Science", "Environmental Certifications", "GIS Certifications"],
    requiredEducation: "B.Sc./M.Sc. in Environmental Science",
    targetScore: 75,
    stream: "Science (PCB/PCM)",
    keySubjects: ["Biology", "Chemistry", "Environmental Science"]
  },

  // Commerce Careers
  {
    id: "chartered-accountant",
    title: "Chartered Accountant (CA)",
    category: "Commerce",
    requiredSkills: ["Accounting", "Taxation", "Financial Analysis", "Auditing", "Attention to Detail", "Communication"],
    certificates: ["CA Foundation", "CA Intermediate", "CA Final", "Articleship Training"],
    requiredEducation: "CA qualification from ICAI",
    targetScore: 85,
    stream: "Commerce",
    keySubjects: ["Accountancy", "Economics", "Business Studies"]
  },
  {
    id: "investment-banker",
    title: "Investment Banker",
    category: "Commerce",
    requiredSkills: ["Financial Analysis", "Mathematics", "Communication", "Negotiation", "Market Knowledge", "Excel"],
    certificates: ["B.Com/BBA", "MBA in Finance", "CFA/FRM Certifications"],
    requiredEducation: "MBA from top B-school",
    targetScore: 88,
    stream: "Commerce",
    keySubjects: ["Economics", "Business Studies", "Mathematics"]
  },
  {
    id: "company-secretary",
    title: "Company Secretary (CS)",
    category: "Commerce",
    requiredSkills: ["Corporate Law", "Compliance", "Communication", "Organizational Skills", "Legal Knowledge"],
    certificates: ["CS Foundation", "CS Executive", "CS Professional"],
    requiredEducation: "CS qualification from ICSI",
    targetScore: 80,
    stream: "Commerce",
    keySubjects: ["Accountancy", "Business Studies", "Economics"]
  },
  {
    id: "financial-analyst",
    title: "Financial Analyst",
    category: "Commerce",
    requiredSkills: ["Financial Modeling", "Data Analysis", "Excel", "Market Research", "Critical Thinking"],
    certificates: ["B.Com/BBA", "CFA Level 1/2/3", "Financial Modeling Certifications"],
    requiredEducation: "B.Com/BBA/MBA in Finance",
    targetScore: 82,
    stream: "Commerce",
    keySubjects: ["Economics", "Mathematics", "Accountancy"]
  },
  {
    id: "entrepreneur",
    title: "Entrepreneur/Business Owner",
    category: "Commerce",
    requiredSkills: ["Leadership", "Business Strategy", "Marketing", "Finance", "Risk Management", "Innovation"],
    certificates: ["BBA/MBA", "Startup Certifications", "Industry-specific Certifications"],
    requiredEducation: "BBA/MBA (preferred but not mandatory)",
    targetScore: 75,
    stream: "Commerce",
    keySubjects: ["Business Studies", "Economics", "Accountancy"]
  },
  {
    id: "marketing-manager",
    title: "Marketing Manager",
    category: "Commerce",
    requiredSkills: ["Marketing", "Communication", "Creativity", "Digital Marketing", "Data Analysis", "Brand Management"],
    certificates: ["BBA/MBA in Marketing", "Digital Marketing Certifications", "Google Analytics"],
    requiredEducation: "BBA/MBA in Marketing",
    targetScore: 78,
    stream: "Commerce",
    keySubjects: ["Business Studies", "Economics", "English"]
  },
  {
    id: "actuary",
    title: "Actuary",
    category: "Commerce",
    requiredSkills: ["Mathematics", "Statistics", "Risk Analysis", "Financial Modeling", "Problem Solving"],
    certificates: ["Actuarial Science Degree", "IAI Exams", "International Actuarial Certifications"],
    requiredEducation: "B.Sc. in Actuarial Science/Statistics",
    targetScore: 90,
    stream: "Commerce",
    keySubjects: ["Mathematics", "Statistics", "Economics"]
  },
  {
    id: "human-resource-manager",
    title: "Human Resource Manager",
    category: "Commerce",
    requiredSkills: ["Communication", "Leadership", "Conflict Resolution", "Recruitment", "Employee Relations"],
    certificates: ["BBA/MBA in HR", "SHRM Certification", "HR Analytics Certifications"],
    requiredEducation: "BBA/MBA in Human Resources",
    targetScore: 75,
    stream: "Commerce",
    keySubjects: ["Business Studies", "Psychology", "Economics"]
  },
  {
    id: "stock-broker",
    title: "Stock Broker",
    category: "Commerce",
    requiredSkills: ["Market Analysis", "Communication", "Quick Decision Making", "Finance", "Client Relations"],
    certificates: ["B.Com/BBA", "SEBI Certification", "NISM Certifications"],
    requiredEducation: "B.Com/BBA in Finance",
    targetScore: 76,
    stream: "Commerce",
    keySubjects: ["Economics", "Business Studies", "Mathematics"]
  },
  {
    id: "tax-consultant",
    title: "Tax Consultant",
    category: "Commerce",
    requiredSkills: ["Taxation", "Accounting", "Law", "Attention to Detail", "Client Advisory"],
    certificates: ["B.Com", "CA/CS (optional)", "Taxation Certifications"],
    requiredEducation: "B.Com with taxation specialization",
    targetScore: 78,
    stream: "Commerce",
    keySubjects: ["Accountancy", "Economics", "Business Studies"]
  },

  // Humanities Careers
  {
    id: "lawyer",
    title: "Lawyer",
    category: "Humanities",
    requiredSkills: ["Legal Knowledge", "Critical Thinking", "Communication", "Research", "Argumentation", "Writing"],
    certificates: ["CLAT Qualification", "LLB Degree", "Bar Council Registration", "LLM (optional)"],
    requiredEducation: "LLB/BA LLB from recognized law college",
    targetScore: 85,
    stream: "Humanities",
    keySubjects: ["Political Science", "History", "English"]
  },
  {
    id: "psychologist",
    title: "Psychologist",
    category: "Humanities",
    requiredSkills: ["Empathy", "Communication", "Active Listening", "Research", "Counseling", "Psychology"],
    certificates: ["B.A. in Psychology", "M.A./M.Phil in Psychology", "RCI License", "Specialized Certifications"],
    requiredEducation: "M.A./M.Phil/PhD in Psychology",
    targetScore: 80,
    stream: "Humanities",
    keySubjects: ["Psychology", "Sociology", "English"]
  },
  {
    id: "journalist",
    title: "Journalist",
    category: "Humanities",
    requiredSkills: ["Writing", "Communication", "Research", "Investigation", "Networking", "Ethics"],
    certificates: ["B.A. in Journalism", "Mass Communication Degree", "Specialized Media Certifications"],
    requiredEducation: "B.A. in Journalism/Mass Communication",
    targetScore: 75,
    stream: "Humanities",
    keySubjects: ["English", "Political Science", "History"]
  },
  {
    id: "social-worker",
    title: "Social Worker",
    category: "Humanities",
    requiredSkills: ["Empathy", "Communication", "Community Development", "Counseling", "Advocacy", "Organization"],
    certificates: ["B.A./M.A. in Social Work", "MSW Degree", "Specialized Certifications"],
    requiredEducation: "B.A./M.A./MSW in Social Work",
    targetScore: 70,
    stream: "Humanities",
    keySubjects: ["Sociology", "Psychology", "Political Science"]
  },
  {
    id: "teacher",
    title: "Teacher/Educator",
    category: "Humanities",
    requiredSkills: ["Subject Knowledge", "Communication", "Patience", "Creativity", "Classroom Management", "Empathy"],
    certificates: ["B.Ed. Degree", "Subject Graduation", "TET/CTET Certification", "Teaching License"],
    requiredEducation: "Graduation + B.Ed.",
    targetScore: 75,
    stream: "Humanities",
    keySubjects: ["Subject-specific", "English", "Psychology"]
  },
  {
    id: "content-writer",
    title: "Content Writer/Author",
    category: "Humanities",
    requiredSkills: ["Writing", "Creativity", "Research", "SEO", "Grammar", "Storytelling"],
    certificates: ["B.A. in English/Literature", "Content Writing Certifications", "Published Works"],
    requiredEducation: "B.A. in English/Literature/Journalism",
    targetScore: 72,
    stream: "Humanities",
    keySubjects: ["English", "Literature", "Language"]
  },
  {
    id: "historian",
    title: "Historian",
    category: "Humanities",
    requiredSkills: ["Research", "Analysis", "Writing", "Critical Thinking", "Historical Knowledge", "Documentation"],
    certificates: ["B.A. in History", "M.A./M.Phil/PhD in History", "Research Publications"],
    requiredEducation: "M.A./PhD in History",
    targetScore: 78,
    stream: "Humanities",
    keySubjects: ["History", "Political Science", "Geography"]
  },
  {
    id: "diplomat",
    title: "Diplomat/Foreign Service Officer",
    category: "Humanities",
    requiredSkills: ["Communication", "Negotiation", "International Relations", "Language", "Cultural Awareness", "Leadership"],
    certificates: ["Bachelor's Degree", "UPSC Civil Services", "Foreign Language Certifications"],
    requiredEducation: "Any Bachelor's Degree + UPSC",
    targetScore: 88,
    stream: "Humanities",
    keySubjects: ["Political Science", "International Relations", "History"]
  },
  {
    id: "linguist",
    title: "Linguist",
    category: "Humanities",
    requiredSkills: ["Language Proficiency", "Research", "Analysis", "Communication", "Cultural Knowledge"],
    certificates: ["B.A. in Linguistics", "M.A. in Linguistics", "Language Certifications"],
    requiredEducation: "M.A./PhD in Linguistics",
    targetScore: 76,
    stream: "Humanities",
    keySubjects: ["English", "Foreign Languages", "Literature"]
  },
  {
    id: "ux-designer",
    title: "UX/UI Designer",
    category: "Humanities",
    requiredSkills: ["Design", "Creativity", "User Research", "Prototyping", "Adobe Tools", "Empathy"],
    certificates: ["B.Des/B.A. in Design", "UX Certifications", "Portfolio"],
    requiredEducation: "B.Des/B.A. in Design/HCI",
    targetScore: 74,
    stream: "Humanities",
    keySubjects: ["Arts", "Psychology", "Computer Science"]
  },
  {
    id: "archaeologist",
    title: "Archaeologist",
    category: "Humanities",
    requiredSkills: ["Research", "Excavation", "Analysis", "Historical Knowledge", "Documentation", "Patience"],
    certificates: ["B.A. in Archaeology", "M.A./PhD in Archaeology", "Fieldwork Certifications"],
    requiredEducation: "M.A./PhD in Archaeology",
    targetScore: 75,
    stream: "Humanities",
    keySubjects: ["History", "Archaeology", "Anthropology"]
  },
  {
    id: "film-director",
    title: "Film Director",
    category: "Humanities",
    requiredSkills: ["Creativity", "Leadership", "Storytelling", "Vision", "Communication", "Technical Knowledge"],
    certificates: ["Film School Degree", "Direction Courses", "Portfolio of Work"],
    requiredEducation: "Film School/Mass Communication",
    targetScore: 70,
    stream: "Humanities",
    keySubjects: ["Arts", "English", "Media Studies"]
  },
  {
    id: "political-analyst",
    title: "Political Analyst",
    category: "Humanities",
    requiredSkills: ["Political Knowledge", "Research", "Analysis", "Communication", "Writing", "Critical Thinking"],
    certificates: ["B.A. in Political Science", "M.A./M.Phil", "Research Publications"],
    requiredEducation: "M.A. in Political Science/International Relations",
    targetScore: 80,
    stream: "Humanities",
    keySubjects: ["Political Science", "History", "Economics"]
  },
  {
    id: "graphic-designer",
    title: "Graphic Designer",
    category: "Humanities",
    requiredSkills: ["Creativity", "Adobe Creative Suite", "Typography", "Color Theory", "Visual Communication"],
    certificates: ["B.Des/B.A. in Graphic Design", "Design Certifications", "Portfolio"],
    requiredEducation: "B.Des/B.A. in Graphic Design",
    targetScore: 72,
    stream: "Humanities",
    keySubjects: ["Arts", "Computer Science", "Design"]
  },
  {
    id: "fashion-designer",
    title: "Fashion Designer",
    category: "Humanities",
    requiredSkills: ["Creativity", "Design", "Sketching", "Textile Knowledge", "Trend Analysis", "Sewing"],
    certificates: ["B.Des in Fashion Design", "NIFT/NID", "Fashion Certifications"],
    requiredEducation: "B.Des in Fashion Design",
    targetScore: 70,
    stream: "Humanities",
    keySubjects: ["Arts", "Design", "Business Studies"]
  },
  // Additional Science Careers
  {
    id: "mechanical-engineer",
    title: "Mechanical Engineer",
    category: "Science",
    requiredSkills: ["Engineering Design", "CAD", "Thermodynamics", "Manufacturing", "Problem Solving"],
    certificates: ["B.Tech in Mechanical Engineering", "Professional Engineering License", "AutoCAD Certification"],
    requiredEducation: "B.Tech in Mechanical Engineering",
    targetScore: 83,
    stream: "Science (PCM)",
    keySubjects: ["Physics", "Mathematics", "Chemistry"]
  },
  {
    id: "electrical-engineer",
    title: "Electrical Engineer",
    category: "Science",
    requiredSkills: ["Circuit Design", "Electronics", "Power Systems", "Problem Solving", "Mathematics"],
    certificates: ["B.Tech in Electrical Engineering", "Professional Engineering License", "Electrical Certifications"],
    requiredEducation: "B.Tech in Electrical Engineering",
    targetScore: 83,
    stream: "Science (PCM)",
    keySubjects: ["Physics", "Mathematics", "Chemistry"]
  },
  {
    id: "robotics-engineer",
    title: "Robotics Engineer",
    category: "Science",
    requiredSkills: ["Programming", "Mechatronics", "AI", "Electronics", "Control Systems"],
    certificates: ["B.Tech in Robotics/Mechatronics", "Robotics Certifications", "AI/ML Certifications"],
    requiredEducation: "B.Tech in Robotics Engineering",
    targetScore: 86,
    stream: "Science (PCM)",
    keySubjects: ["Physics", "Mathematics", "Computer Science"]
  },
  {
    id: "astronomer",
    title: "Astronomer",
    category: "Science",
    requiredSkills: ["Physics", "Mathematics", "Research", "Data Analysis", "Programming", "Astrophysics"],
    certificates: ["B.Sc. in Physics/Astronomy", "M.Sc./PhD in Astronomy", "Research Publications"],
    requiredEducation: "M.Sc./PhD in Astronomy/Astrophysics",
    targetScore: 88,
    stream: "Science (PCM)",
    keySubjects: ["Physics", "Mathematics", "Chemistry"]
  },
  {
    id: "meteorologist",
    title: "Meteorologist",
    category: "Science",
    requiredSkills: ["Atmospheric Science", "Data Analysis", "Mathematics", "Computer Modeling", "Physics"],
    certificates: ["B.Sc. in Meteorology", "M.Sc. in Atmospheric Science", "Weather Forecasting Certifications"],
    requiredEducation: "B.Sc./M.Sc. in Meteorology",
    targetScore: 80,
    stream: "Science (PCM)",
    keySubjects: ["Physics", "Mathematics", "Geography"]
  },
  {
    id: "veterinarian",
    title: "Veterinarian",
    category: "Science",
    requiredSkills: ["Animal Care", "Biology", "Surgery", "Diagnostic Skills", "Empathy", "Communication"],
    certificates: ["BVSc Degree", "Veterinary License", "Specialization Certifications"],
    requiredEducation: "Bachelor of Veterinary Science (BVSc)",
    targetScore: 85,
    stream: "Science (PCB)",
    keySubjects: ["Biology", "Chemistry", "Physics"]
  },
  {
    id: "food-technologist",
    title: "Food Technologist",
    category: "Science",
    requiredSkills: ["Food Science", "Chemistry", "Quality Control", "Research", "Microbiology"],
    certificates: ["B.Tech in Food Technology", "Food Safety Certifications", "Quality Assurance Certifications"],
    requiredEducation: "B.Tech in Food Technology",
    targetScore: 78,
    stream: "Science (PCB)",
    keySubjects: ["Chemistry", "Biology", "Mathematics"]
  },
  {
    id: "dentist",
    title: "Dentist",
    category: "Science",
    requiredSkills: ["Dental Knowledge", "Manual Dexterity", "Patient Care", "Attention to Detail", "Communication"],
    certificates: ["BDS Degree", "Dental License", "MDS (Specialization)"],
    requiredEducation: "Bachelor of Dental Surgery (BDS)",
    targetScore: 92,
    stream: "Science (PCB)",
    keySubjects: ["Biology", "Chemistry", "Physics"]
  },
  {
    id: "physiotherapist",
    title: "Physiotherapist",
    category: "Science",
    requiredSkills: ["Anatomy", "Rehabilitation", "Patient Care", "Manual Therapy", "Communication"],
    certificates: ["BPT Degree", "Physiotherapy License", "Specialized Certifications"],
    requiredEducation: "Bachelor of Physiotherapy (BPT)",
    targetScore: 80,
    stream: "Science (PCB)",
    keySubjects: ["Biology", "Chemistry", "Physics"]
  },
  {
    id: "agricultural-scientist",
    title: "Agricultural Scientist",
    category: "Science",
    requiredSkills: ["Agriculture", "Research", "Crop Science", "Soil Science", "Data Analysis"],
    certificates: ["B.Sc. in Agriculture", "M.Sc. in Agriculture", "Research Certifications"],
    requiredEducation: "B.Sc./M.Sc. in Agriculture",
    targetScore: 76,
    stream: "Science (PCB)",
    keySubjects: ["Biology", "Chemistry", "Agriculture"]
  },
  {
    id: "geologist",
    title: "Geologist",
    category: "Science",
    requiredSkills: ["Geology", "Research", "Fieldwork", "Data Analysis", "Mapping"],
    certificates: ["B.Sc. in Geology", "M.Sc. in Geology", "Professional Geologist License"],
    requiredEducation: "B.Sc./M.Sc. in Geology",
    targetScore: 77,
    stream: "Science (PCM)",
    keySubjects: ["Physics", "Chemistry", "Geography"]
  },
  // Additional Commerce Careers
  {
    id: "economist",
    title: "Economist",
    category: "Commerce",
    requiredSkills: ["Economics", "Data Analysis", "Research", "Statistics", "Policy Analysis"],
    certificates: ["B.A./M.A. in Economics", "PhD (optional)", "Research Publications"],
    requiredEducation: "M.A./PhD in Economics",
    targetScore: 85,
    stream: "Commerce",
    keySubjects: ["Economics", "Mathematics", "Statistics"]
  },
  {
    id: "bank-manager",
    title: "Bank Manager",
    category: "Commerce",
    requiredSkills: ["Finance", "Leadership", "Customer Service", "Risk Management", "Banking Operations"],
    certificates: ["B.Com/BBA", "Banking Certifications", "CAIIB"],
    requiredEducation: "B.Com/BBA + Banking Exams",
    targetScore: 75,
    stream: "Commerce",
    keySubjects: ["Economics", "Business Studies", "Accountancy"]
  },
  {
    id: "insurance-agent",
    title: "Insurance Agent/Advisor",
    category: "Commerce",
    requiredSkills: ["Sales", "Communication", "Insurance Knowledge", "Client Relations", "Financial Planning"],
    certificates: ["IRDA License", "Insurance Certifications", "Any Graduation"],
    requiredEducation: "Any Graduation + IRDA License",
    targetScore: 70,
    stream: "Commerce",
    keySubjects: ["Business Studies", "Economics", "Mathematics"]
  },
  {
    id: "retail-manager",
    title: "Retail Manager",
    category: "Commerce",
    requiredSkills: ["Management", "Customer Service", "Inventory Management", "Sales", "Leadership"],
    certificates: ["BBA/MBA in Retail", "Retail Management Certifications"],
    requiredEducation: "BBA/MBA in Retail Management",
    targetScore: 72,
    stream: "Commerce",
    keySubjects: ["Business Studies", "Economics", "Mathematics"]
  },
  {
    id: "event-manager",
    title: "Event Manager",
    category: "Commerce",
    requiredSkills: ["Organization", "Communication", "Creativity", "Project Management", "Negotiation"],
    certificates: ["BBA/MBA", "Event Management Certifications", "Project Management"],
    requiredEducation: "BBA/Degree in Event Management",
    targetScore: 70,
    stream: "Commerce",
    keySubjects: ["Business Studies", "English", "Arts"]
  },
  {
    id: "real-estate-agent",
    title: "Real Estate Agent",
    category: "Commerce",
    requiredSkills: ["Sales", "Negotiation", "Market Knowledge", "Communication", "Networking"],
    certificates: ["Real Estate License", "RERA Registration", "Sales Certifications"],
    requiredEducation: "Any Graduation + Real Estate License",
    targetScore: 68,
    stream: "Commerce",
    keySubjects: ["Business Studies", "Economics", "Mathematics"]
  },
  {
    id: "supply-chain-manager",
    title: "Supply Chain Manager",
    category: "Commerce",
    requiredSkills: ["Logistics", "Operations Management", "Planning", "Analytics", "Procurement"],
    certificates: ["BBA/MBA in SCM", "Supply Chain Certifications", "Six Sigma"],
    requiredEducation: "BBA/MBA in Supply Chain Management",
    targetScore: 78,
    stream: "Commerce",
    keySubjects: ["Business Studies", "Economics", "Mathematics"]
  },
  // Additional Humanities Careers
  {
    id: "civil-services",
    title: "Civil Services Officer (IAS/IPS/IFS)",
    category: "Humanities",
    requiredSkills: ["Leadership", "Decision Making", "Policy Knowledge", "Communication", "General Knowledge"],
    certificates: ["Any Bachelor's Degree", "UPSC Civil Services", "Training at LBSNAA"],
    requiredEducation: "Any Bachelor's Degree + UPSC",
    targetScore: 90,
    stream: "Humanities",
    keySubjects: ["Political Science", "History", "Geography"]
  },
  {
    id: "anthropologist",
    title: "Anthropologist",
    category: "Humanities",
    requiredSkills: ["Research", "Cultural Analysis", "Fieldwork", "Writing", "Critical Thinking"],
    certificates: ["B.A. in Anthropology", "M.A./PhD in Anthropology", "Research Publications"],
    requiredEducation: "M.A./PhD in Anthropology",
    targetScore: 78,
    stream: "Humanities",
    keySubjects: ["Anthropology", "Sociology", "History"]
  },
  {
    id: "librarian",
    title: "Librarian",
    category: "Humanities",
    requiredSkills: ["Organization", "Information Management", "Research", "Communication", "Technology"],
    certificates: ["B.Lib.Sc.", "M.Lib.Sc.", "Library Management Certifications"],
    requiredEducation: "B.Lib.Sc./M.Lib.Sc.",
    targetScore: 70,
    stream: "Humanities",
    keySubjects: ["English", "Computer Science", "Library Science"]
  },
  {
    id: "museum-curator",
    title: "Museum Curator",
    category: "Humanities",
    requiredSkills: ["Art History", "Research", "Preservation", "Organization", "Communication"],
    certificates: ["B.A. in History/Archaeology", "M.A. in Museology", "Curatorial Certifications"],
    requiredEducation: "M.A. in Museology/Art History",
    targetScore: 76,
    stream: "Humanities",
    keySubjects: ["History", "Arts", "Archaeology"]
  },
  {
    id: "translator",
    title: "Translator/Interpreter",
    category: "Humanities",
    requiredSkills: ["Language Proficiency", "Writing", "Cultural Knowledge", "Accuracy", "Communication"],
    certificates: ["B.A. in Languages", "Translation Certifications", "Language Proficiency Tests"],
    requiredEducation: "B.A. in Languages/Translation",
    targetScore: 74,
    stream: "Humanities",
    keySubjects: ["English", "Foreign Languages", "Literature"]
  },
  {
    id: "counselor",
    title: "Counselor",
    category: "Humanities",
    requiredSkills: ["Empathy", "Active Listening", "Communication", "Problem Solving", "Psychology"],
    certificates: ["B.A. in Psychology", "M.A. in Counseling", "Counseling License"],
    requiredEducation: "M.A. in Counseling Psychology",
    targetScore: 76,
    stream: "Humanities",
    keySubjects: ["Psychology", "Sociology", "English"]
  },
  {
    id: "publicist",
    title: "Public Relations Specialist",
    category: "Humanities",
    requiredSkills: ["Communication", "Media Relations", "Writing", "Crisis Management", "Networking"],
    certificates: ["B.A. in PR/Mass Comm", "PR Certifications", "Media Training"],
    requiredEducation: "B.A. in Public Relations/Mass Communication",
    targetScore: 73,
    stream: "Humanities",
    keySubjects: ["English", "Media Studies", "Communication"]
  },
  {
    id: "photographer",
    title: "Photographer",
    category: "Humanities",
    requiredSkills: ["Photography", "Creativity", "Editing", "Lighting", "Composition", "Adobe Tools"],
    certificates: ["Photography Diploma", "Professional Portfolio", "Adobe Certifications"],
    requiredEducation: "Photography Diploma/Degree",
    targetScore: 68,
    stream: "Humanities",
    keySubjects: ["Arts", "Computer Science", "Design"]
  },
  {
    id: "animator",
    title: "Animator",
    category: "Humanities",
    requiredSkills: ["Animation", "Creativity", "Drawing", "3D Modeling", "Software Skills", "Storytelling"],
    certificates: ["B.Des in Animation", "Animation Software Certifications", "Portfolio"],
    requiredEducation: "B.Des/Diploma in Animation",
    targetScore: 72,
    stream: "Humanities",
    keySubjects: ["Arts", "Computer Science", "Design"]
  },
  {
    id: "music-composer",
    title: "Music Composer/Musician",
    category: "Humanities",
    requiredSkills: ["Music Theory", "Instruments", "Composition", "Creativity", "Audio Production"],
    certificates: ["Music Degree/Diploma", "Music Production Certifications", "Portfolio"],
    requiredEducation: "Music Degree/Professional Training",
    targetScore: 65,
    stream: "Humanities",
    keySubjects: ["Music", "Arts", "Sound Engineering"]
  },
  {
    id: "actor",
    title: "Actor",
    category: "Humanities",
    requiredSkills: ["Acting", "Expression", "Voice Modulation", "Creativity", "Confidence", "Adaptability"],
    certificates: ["Drama School", "Acting Workshops", "Portfolio/Showreel"],
    requiredEducation: "Acting School/Theatre Training",
    targetScore: 65,
    stream: "Humanities",
    keySubjects: ["Drama", "English", "Arts"]
  },
  {
    id: "chef",
    title: "Chef/Culinary Expert",
    category: "Humanities",
    requiredSkills: ["Cooking", "Creativity", "Food Science", "Management", "Hygiene", "Presentation"],
    certificates: ["Culinary Degree/Diploma", "Food Safety Certifications", "Professional Experience"],
    requiredEducation: "Culinary Degree/Hotel Management",
    targetScore: 68,
    stream: "Humanities",
    keySubjects: ["Home Science", "Chemistry", "Business Studies"]
  },
  {
    id: "interior-designer",
    title: "Interior Designer",
    category: "Humanities",
    requiredSkills: ["Design", "Creativity", "Space Planning", "CAD", "Color Theory", "Client Relations"],
    certificates: ["B.Des in Interior Design", "AutoCAD Certifications", "Portfolio"],
    requiredEducation: "B.Des in Interior Design",
    targetScore: 72,
    stream: "Humanities",
    keySubjects: ["Arts", "Design", "Mathematics"]
  },
  {
    id: "sports-coach",
    title: "Sports Coach/Athlete",
    category: "Humanities",
    requiredSkills: ["Sports Knowledge", "Physical Fitness", "Training", "Leadership", "Motivation"],
    certificates: ["Sports Science Degree", "Coaching Certifications", "Athletic Achievements"],
    requiredEducation: "Sports Science/Physical Education",
    targetScore: 70,
    stream: "Humanities",
    keySubjects: ["Physical Education", "Biology", "Psychology"]
  },
  {
    id: "yoga-instructor",
    title: "Yoga Instructor",
    category: "Humanities",
    requiredSkills: ["Yoga Knowledge", "Physical Fitness", "Teaching", "Communication", "Wellness"],
    certificates: ["Yoga Teacher Training", "Yoga Alliance Certification", "Wellness Certifications"],
    requiredEducation: "Yoga Teacher Training (200/500 hours)",
    targetScore: 65,
    stream: "Humanities",
    keySubjects: ["Physical Education", "Philosophy", "Biology"]
  }
];

export const PREDEFINED_SKILLS = [
  "Critical Thinking",
  "Problem Solving",
  "Communication",
  "Leadership",
  "Teamwork",
  "Creativity",
  "Time Management",
  "Programming",
  "Data Analysis",
  "Writing",
  "Public Speaking",
  "Research",
  "Mathematics",
  "Science",
  "Languages",
  "Design",
  "Marketing",
  "Financial Analysis",
  "Empathy",
  "Organization",
  "Attention to Detail",
  "Active Listening",
  "Negotiation",
  "Project Management",
  "Adaptability"
];