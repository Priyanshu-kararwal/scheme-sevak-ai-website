export interface Scheme {
  id: string
  name: string
  nameHi: string
  description: string
  descriptionHi: string
  category: string
  state: string
  benefitAmount: string
  eligibility: string
  documents: string[]
  applicationType: "online" | "offline" | "both"
  officialLink: string
}

export const sampleSchemes: Scheme[] = [
  {
    id: "1",
    name: "PM Kisan Samman Nidhi",
    nameHi: "पीएम किसान सम्मान निधि",
    description: "Financial support of Rs. 6,000 per year to small and marginal farmers in three installments.",
    descriptionHi: "छोटे और सीमांत किसानों को तीन किस्तों में प्रति वर्ष ₹6,000 की वित्तीय सहायता।",
    category: "agriculture",
    state: "Central",
    benefitAmount: "₹6,000/year",
    eligibility: "All farmers",
    documents: ["Aadhaar Card", "Land Records", "Bank Account"],
    applicationType: "online",
    officialLink: "https://pmkisan.gov.in",
  },
  {
    id: "2",
    name: "National Scholarship Portal",
    nameHi: "राष्ट्रीय छात्रवृत्ति पोर्टल",
    description: "Single-window portal for various scholarship schemes for students from economically weaker sections.",
    descriptionHi: "आर्थिक रूप से कमजोर वर्गों के छात्रों के लिए विभिन्न छात्रवृत्ति योजनाओं का एकल-खिड़की पोर्टल।",
    category: "education",
    state: "Central",
    benefitAmount: "Up to ₹50,000",
    eligibility: "Students",
    documents: ["Income Certificate", "Caste Certificate", "Marksheets", "Bank Account"],
    applicationType: "online",
    officialLink: "https://scholarships.gov.in",
  },
  {
    id: "3",
    name: "Ayushman Bharat Yojana",
    nameHi: "आयुष्मान भारत योजना",
    description:
      "Health insurance scheme providing coverage of Rs. 5 lakh per family per year for secondary and tertiary care.",
    descriptionHi: "द्वितीयक और तृतीयक देखभाल के लिए प्रति परिवार प्रति वर्ष ₹5 लाख का कवरेज प्रदान करने वाली स्वास्थ्य बीमा योजना।",
    category: "health",
    state: "Central",
    benefitAmount: "₹5 Lakh/year",
    eligibility: "BPL families",
    documents: ["Aadhaar Card", "Ration Card", "Income Certificate"],
    applicationType: "both",
    officialLink: "https://pmjay.gov.in",
  },
  {
    id: "4",
    name: "Pradhan Mantri Awas Yojana",
    nameHi: "प्रधानमंत्री आवास योजना",
    description: "Housing for all by 2024 with interest subsidy on home loans for economically weaker sections.",
    descriptionHi: "आर्थिक रूप से कमजोर वर्गों के लिए गृह ऋण पर ब्याज सब्सिडी के साथ 2024 तक सभी के लिए आवास।",
    category: "housing",
    state: "Central",
    benefitAmount: "Up to ₹2.67 Lakh",
    eligibility: "EWS/LIG",
    documents: ["Aadhaar Card", "Income Proof", "Property Documents"],
    applicationType: "online",
    officialLink: "https://pmaymis.gov.in",
  },
  {
    id: "5",
    name: "Sukanya Samriddhi Yojana",
    nameHi: "सुकन्या समृद्धि योजना",
    description: "Savings scheme for girl child with attractive interest rate and tax benefits for parents.",
    descriptionHi: "माता-पिता के लिए आकर्षक ब्याज दर और कर लाभ के साथ बालिकाओं के लिए बचत योजना।",
    category: "women",
    state: "Central",
    benefitAmount: "8.2% Interest",
    eligibility: "Girl child < 10 yrs",
    documents: ["Birth Certificate", "Parent Aadhaar", "Address Proof"],
    applicationType: "offline",
    officialLink: "https://www.india.gov.in/sukanya-samriddhi-yojna",
  },
  {
    id: "6",
    name: "PM Employment Generation Programme",
    nameHi: "पीएम रोजगार सृजन कार्यक्रम",
    description: "Credit-linked subsidy scheme for setting up micro enterprises in rural and urban areas.",
    descriptionHi: "ग्रामीण और शहरी क्षेत्रों में सूक्ष्म उद्यम स्थापित करने के लिए क्रेडिट-लिंक्ड सब्सिडी योजना।",
    category: "employment",
    state: "Central",
    benefitAmount: "Up to 35% subsidy",
    eligibility: "Age 18+",
    documents: ["Aadhaar Card", "Project Report", "Qualification Proof"],
    applicationType: "online",
    officialLink: "https://www.kviconline.gov.in/pmegp",
  },
  {
    id: "7",
    name: "Maharashtra Majhi Kanya Bhagyashree",
    nameHi: "महाराष्ट्र माझी कन्या भाग्यश्री",
    description: "Financial assistance for girl child education and marriage in Maharashtra.",
    descriptionHi: "महाराष्ट्र में बालिका शिक्षा और विवाह के लिए वित्तीय सहायता।",
    category: "women",
    state: "Maharashtra",
    benefitAmount: "₹50,000",
    eligibility: "Girl child",
    documents: ["Birth Certificate", "BPL Card", "Bank Account"],
    applicationType: "offline",
    officialLink: "https://womenchild.maharashtra.gov.in",
  },
  {
    id: "8",
    name: "Mukhyamantri Kanya Sumangala Yojana",
    nameHi: "मुख्यमंत्री कन्या सुमंगला योजना",
    description: "Six-stage financial support for girl child from birth to graduation in Uttar Pradesh.",
    descriptionHi: "उत्तर प्रदेश में जन्म से स्नातक तक बालिकाओं के लिए छह-चरणीय वित्तीय सहायता।",
    category: "women",
    state: "Uttar Pradesh",
    benefitAmount: "₹15,000 total",
    eligibility: "UP residents",
    documents: ["Aadhaar Card", "Family Income Proof", "Bank Account"],
    applicationType: "online",
    officialLink: "https://mksy.up.gov.in",
  },
]
