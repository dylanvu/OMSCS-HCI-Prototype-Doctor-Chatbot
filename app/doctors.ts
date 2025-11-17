export interface DoctorInformation {
  picture: string;
  name: string;
  bio: string;
  specialties: string[];
  degree: string;
  gender: "male" | "female";
  age: number;
  ethnicity: "Caucasian" | "African American" | "Hispanic" | "Asian";
  yearsOfExperience: number;
  doctor_id: number;
}

const doctors: DoctorInformation[] = [
  {
    name: "Dr. David Joyner",
    picture: "/doctors/joyner.png",
    bio: "Dr. Joyner is a cardiologist and medical researcher at Emory University School of Medicine. He is the founder and CEO of the Emory Cardiovascular Research Center, which is dedicated to improving the health of cardiovascular patients through innovative research and clinical care. Dr. Joyner has over 20 years of experience in the field of cardiology and is recognized for his contributions to the field of cardiovascular research and clinical care.",
    specialties: ["Cardiology", "Interventional Cardiology"],
    degree:
      "BS in Computer Science from Georgia Tech, 2005-2008, MS in Human Computer Interaction, Georgia Tech, 2008-2009, PhD in Human-Centered Computing, Georgia Tech, 2009-2015, MD from Emory University School of Medicine, 2009-2015",
    gender: "male",
    age: 38,
    ethnicity: "Caucasian",
    yearsOfExperience: 10,
    doctor_id: 1,
  },
  {
    name: "Dr. Simu Liu",
    picture: "/doctors/liu.png",
    bio: "Dr. Simu Liu is a compassionate and tech-forward internal medicine physician known for blending evidence-based care with a patient-centered approach. With a background in digital health research, he is committed to improving accessibility and preventive care outcomes.",
    specialties: ["Internal Medicine", "Preventive Care", "Digital Health"],
    degree: "MD - University of Toronto Faculty of Medicine",
    gender: "male",
    age: 36,
    ethnicity: "Asian",
    yearsOfExperience: 2,
    doctor_id: 2,
  },
  {
    picture: "/doctors/grey.jpg",
    name: "Dr. Meredith Grey",
    bio: "Dr. Meredith Grey is a highly skilled general surgeon known for her calm under pressure, precise technique, and strong commitment to patient advocacy. She brings a balance of clinical excellence and deep empathy to every case.",
    specialties: ["General Surgery", "Trauma Surgery"],
    degree: "MD - Dartmouth Medical School",
    gender: "female",
    age: 38,
    ethnicity: "Caucasian",
    yearsOfExperience: 13,
    doctor_id: 3,
  },
  {
    picture: "/doctors/yang.jpg",
    name: "Dr. Cristina Yang",
    bio: "Dr. Cristina Yang is an elite cardiothoracic surgeon known for her unmatched precision, fierce dedication, and groundbreaking research in cardiac innovation. Highly driven and intensely focused, she consistently pushes the boundaries of surgical excellence.",
    specialties: ["Cardiothoracic Surgery", "Cardiac Research"],
    degree: "MD - Stanford University School of Medicine",
    gender: "female",
    age: 37,
    ethnicity: "Asian",
    yearsOfExperience: 12,
    doctor_id: 4,
  },
  {
    picture: "/doctors/rihanna.png",
    name: "Dr. Robyn Rihanna Fenty",
    bio: "Dr. Robyn Rihanna Fenty is a forward-thinking dermatologist who blends clinical expertise with innovative skin-health research. Known for her warm bedside manner and creative problem-solving, she works to make advanced skincare accessible to all.",
    specialties: ["Dermatology", "Cosmetic Dermatology", "Skin Regeneration"],
    degree: "MD - Johns Hopkins School of Medicine",
    gender: "female",
    age: 37,
    ethnicity: "African American",
    yearsOfExperience: 7,
    doctor_id: 5,
  },
  {
    picture: "/doctors/rodrigo.png",
    name: "Dr. Olivia Rodrigo",
    bio: "A 22-year-old medical prodigy, Dr. Olivia Rodrigo fast-tracked her education to become one of the youngest primary care physicians in the country. Despite her accelerated path, she's known for her kindness, down-to-earth communication style, and data-driven approach to preventive medicine.",
    specialties: ["Primary Care", "Preventive Medicine", "Family Medicine"],
    degree: "MD - Stanford University School of Medicine (Accelerated Track)",
    gender: "female",
    age: 22,
    ethnicity: "Hispanic",
    yearsOfExperience: 1,
    doctor_id: 6,
  },
  {
    picture: "/doctors/harold.jpg",
    name: "Dr. Harold Paine",
    bio: "Dr. Harold Paine is an experienced family medicine physician with a comprehensive approach rooted in the belief that effective healthcare is built on patient education and preventative strategy. With 30 years of practice, Dr. Paine emphasizes long-term wellness. He is known for his calm, unwavering demeanor in complex situations, recognizing that every patient carries unseen burdens and prioritizing clear communication to bring comfort and confidence, even when facing challenging diagnoses. He works closely with families and individuals—from pediatrics to end-of-life care—to foster healthy habits and ensure all medical decisions are informed and shared.",
    specialties: ["Family Medicine", "Pediatrics"],
    degree: "MD - University of California, San Francisco",
    gender: "male",
    age: 65,
    ethnicity: "Caucasian",
    yearsOfExperience: 30,
    doctor_id: 7,
  },
];

export function getFilterableCharacteristics() {
  return ["gender", "age", "ethnicity"];
}

function convertDoctorToText(doctor: DoctorInformation) {
  return JSON.stringify(doctor);
}

export function getAllDoctorsText() {
  return doctors.map(convertDoctorToText).join("\n");
}

export function getDoctorById(doctor_id: number) {
  return doctors.find((doctor) => doctor.doctor_id === doctor_id);
}
