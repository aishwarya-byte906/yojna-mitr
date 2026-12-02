// Sample scheme data for frontend development.
// Later this will be replaced by data from the MongoDB backend.
// officialLink values are PLACEHOLDERS — replace with verified official URLs.

export type Scheme = {
  id: string;
  name: string;
  description: string;
  category: string;
  state: string;
  benefits: string[];
  eligibility: string[];
  documents: string[];
  applicationSteps: string[];
  officialLink: string;
};

const steps = [
  "Visit the official portal.",
  "Register or log in.",
  "Fill the application form.",
  "Upload required documents.",
  "Submit the application.",
];

export const CATEGORIES = [
  "Education",
  "Healthcare",
  "Housing",
  "Financial Assistance",
  "Women & Child Welfare",
  "Employment",
  "Agriculture",
];

export const schemes: Scheme[] = [
  {
    id: "post-matric-scholarship",
    name: "Post-Matric Scholarship (Sample)",
    description: "Financial support for students studying after Class 10 from eligible categories.",
    category: "Education",
    state: "All India",
    benefits: ["Tuition fee reimbursement", "Monthly maintenance allowance", "Book and study material grant"],
    eligibility: ["Student enrolled in Class 11 or above", "Annual family income below ₹2,50,000", "Belongs to eligible category"],
    documents: ["Aadhaar Card", "Income Certificate", "Caste Certificate", "Previous Marksheet", "Bank Account Details"],
    applicationSteps: steps,
    officialLink: "#placeholder-official-link",
  },
  {
    id: "health-insurance-cover",
    name: "Family Health Insurance Cover (Sample)",
    description: "Cashless hospital treatment for low-income families at empanelled hospitals.",
    category: "Healthcare",
    state: "All India",
    benefits: ["Health cover up to ₹5 lakh per family per year", "Cashless treatment", "Covers pre-existing conditions"],
    eligibility: ["Low-income household", "Listed in eligible beneficiary database"],
    documents: ["Aadhaar Card", "Ration Card", "Residence Proof"],
    applicationSteps: steps,
    officialLink: "#placeholder-official-link",
  },
  {
    id: "rural-housing",
    name: "Affordable Housing Assistance (Sample)",
    description: "Financial help to build or improve a permanent house for eligible families.",
    category: "Housing",
    state: "All India",
    benefits: ["Financial assistance for house construction", "Support for toilet construction"],
    eligibility: ["Does not own a permanent house", "Annual family income below the set limit"],
    documents: ["Aadhaar Card", "Income Certificate", "Land Documents", "Bank Account Details"],
    applicationSteps: steps,
    officialLink: "#placeholder-official-link",
  },
  {
    id: "girl-child-savings",
    name: "Girl Child Savings Scheme (Sample)",
    description: "A savings account for the education and future of a girl child with higher interest.",
    category: "Women & Child Welfare",
    state: "All India",
    benefits: ["Higher interest rate on savings", "Tax benefits", "Partial withdrawal for education"],
    eligibility: ["Girl child below 10 years of age", "Account opened by parent or guardian"],
    documents: ["Birth Certificate of Girl Child", "Parent's Aadhaar Card", "Address Proof"],
    applicationSteps: steps,
    officialLink: "#placeholder-official-link",
  },
  {
    id: "farmer-income-support",
    name: "Farmer Income Support (Sample)",
    description: "Direct income support transferred to eligible farmer families in instalments.",
    category: "Agriculture",
    state: "All India",
    benefits: ["₹6,000 per year in three instalments", "Direct transfer to bank account"],
    eligibility: ["Farmer family owning cultivable land", "Not an income-tax payer"],
    documents: ["Aadhaar Card", "Land Ownership Records", "Bank Account Details"],
    applicationSteps: steps,
    officialLink: "#placeholder-official-link",
  },
  {
    id: "skill-training",
    name: "Youth Skill Training Programme (Sample)",
    description: "Free short-term skill training and certification to improve job opportunities.",
    category: "Employment",
    state: "All India",
    benefits: ["Free training in job-ready skills", "Government-recognised certificate", "Placement support"],
    eligibility: ["Age between 15 and 45 years", "Unemployed or school/college dropout"],
    documents: ["Aadhaar Card", "Educational Certificates", "Bank Account Details"],
    applicationSteps: steps,
    officialLink: "#placeholder-official-link",
  },
  {
    id: "mp-student-laptop",
    name: "State Merit Laptop Assistance (Sample)",
    description: "Financial assistance to meritorious Class 12 students to purchase a laptop.",
    category: "Education",
    state: "Madhya Pradesh",
    benefits: ["One-time assistance for buying a laptop"],
    eligibility: ["Resident of Madhya Pradesh", "Scored above the merit cut-off in Class 12"],
    documents: ["Aadhaar Card", "Class 12 Marksheet", "Domicile Certificate", "Bank Account Details"],
    applicationSteps: steps,
    officialLink: "#placeholder-official-link",
  },
  {
    id: "micro-loan",
    name: "Small Business Micro Loan (Sample)",
    description: "Collateral-free loans for small businesses and self-employed individuals.",
    category: "Financial Assistance",
    state: "All India",
    benefits: ["Loans up to ₹10 lakh without collateral", "Low interest rates"],
    eligibility: ["Indian citizen with a business plan", "Non-farm income-generating activity"],
    documents: ["Aadhaar Card", "PAN Card", "Business Plan", "Bank Account Details"],
    applicationSteps: steps,
    officialLink: "#placeholder-official-link",
  },
];
export const STATES = ["Andhra Pradesh", "Bihar", "Delhi", "Gujarat", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Punjab", "Rajasthan", "Tamil Nadu", "Uttar Pradesh", "West Bengal"];
