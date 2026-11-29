
import type {
  Credential,
  CredentialTypeOption,
} from "@/src/types/credential";

export const credentialTypes: CredentialTypeOption[] = [
  { id: "certificate", label: "Certificates" },
  { id: "badge", label: "Badges" },
  { id: "license", label: "Licenses" },
  { id: "course", label: "Course Completions" },
  { id: "award", label: "Awards & Recognitions" },
];

export const credentials: Credential[] = [
  // CERTIFICATES
  {
    id: "aws-cloud-practitioner",
    type: "certificate",
    featured: true,
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    issueDate: "2026-03-15",
    expirationDate: "2029-03-15",
    credentialId: "AWS-CCP-2026-001",
    credentialUrl: "https://aws.amazon.com/certification/",
    description:
      "Demonstrates foundational knowledge of AWS Cloud concepts, services, security, architecture, and pricing.",
    skills: [
      "AWS",
      "Cloud Computing",
      "Cloud Security",
      "Cloud Architecture",
    ],
    media: ["https://media.licdn.com/dms/image/v2/D5603AQFohJN7mpt0cA/profile-displayphoto-scale_400_400/B56Z4gxy9GGUAg-/0/1778666388984?e=1797465600&v=beta&t=s3ZcL_704LrLApz-7YQMLZGyoIqRTU959x3XmSI54vQ"],
  },
  {
    id: "meta-frontend-developer",
    type: "certificate",
    featured: true,
    title: "Meta Front-End Developer Professional Certificate",
    issuer: "Meta",
    issueDate: "2026-02-10",
    expirationDate: null,
    credentialId: "META-FE-2026-002",
    credentialUrl:
      "https://www.coursera.org/professional-certificates/meta-front-end-developer",
    description:
      "Professional certificate covering modern frontend development, responsive interfaces, JavaScript, and React applications.",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "UI Development",
    ],
    media: [],
  },
  {
    id: "google-data-analytics",
    type: "certificate",
    featured: false,
    title: "Google Data Analytics Professional Certificate",
    issuer: "Google",
    issueDate: "2026-01-20",
    expirationDate: null,
    credentialId: "GOOGLE-DA-2026-003",
    credentialUrl:
      "https://www.coursera.org/professional-certificates/google-data-analytics",
    description:
      "Covers data preparation, processing, analysis, visualization, and presenting data-driven insights.",
    skills: [
      "SQL",
      "Data Analytics",
      "Spreadsheets",
      "Data Visualization",
      "R Programming",
    ],
    media: [],
  },

  // BADGES
  {
    id: "javascript-foundations",
    type: "badge",
    featured: true,
    title: "JavaScript Foundations",
    issuer: "HackerRank",
    issueDate: "2026-04-05",
    expirationDate: null,
    credentialId: "HR-JS-2026-004",
    credentialUrl: "https://www.hackerrank.com/",
    description:
      "Recognition of foundational JavaScript programming knowledge and problem-solving skills.",
    skills: [
      "JavaScript",
      "Programming",
      "Problem Solving",
    ],
    media: [],
  },
  {
    id: "react-developer",
    type: "badge",
    featured: false,
    title: "React Developer",
    issuer: "Credly",
    issueDate: "2026-05-12",
    expirationDate: null,
    credentialId: "CR-REACT-2026-005",
    credentialUrl: "https://www.credly.com/",
    description:
      "Recognition of knowledge in building modern applications using React.",
    skills: [
      "React",
      "Components",
      "Hooks",
      "Frontend Development",
    ],
    media: [],
  },
  {
    id: "python-programming",
    type: "badge",
    featured: false,
    title: "Python Programming",
    issuer: "HackerRank",
    issueDate: "2026-06-18",
    expirationDate: null,
    credentialId: "HR-PY-2026-006",
    credentialUrl: "https://www.hackerrank.com/",
    description:
      "Recognition of Python programming and problem-solving abilities.",
    skills: [
      "Python",
      "Algorithms",
      "Problem Solving",
    ],
    media: [],
  },

  // LICENSES
  {
    id: "professional-engineer",
    type: "license",
    featured: false,
    title: "Professional Software Engineering License",
    issuer: "Sample Licensing Authority",
    issueDate: "2026-07-01",
    expirationDate: "2028-07-01",
    credentialId: "LIC-SE-2026-007",
    credentialUrl: "https://example.com",
    description:
      "Dummy professional licensing record for demonstration purposes.",
    skills: [
      "Software Engineering",
      "Professional Practice",
    ],
    media: [],
  },

  // COURSE COMPLETIONS
  {
    id: "typescript-course",
    type: "course",
    featured: true,
    title: "Understanding TypeScript",
    issuer: "Udemy",
    issueDate: "2026-03-22",
    expirationDate: null,
    credentialId: "UD-TYPESCRIPT-008",
    credentialUrl: "https://www.udemy.com/",
    description:
      "Completed training covering TypeScript fundamentals, advanced types, and application development.",
    skills: [
      "TypeScript",
      "JavaScript",
      "Type Safety",
    ],
    media: [],
  },
  {
    id: "nodejs-course",
    type: "course",
    featured: false,
    title: "Node.js Backend Development",
    issuer: "Coursera",
    issueDate: "2026-04-16",
    expirationDate: null,
    credentialId: "CO-NODE-009",
    credentialUrl: "https://www.coursera.org/",
    description:
      "Course covering server-side development, REST APIs, and backend architecture.",
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "Backend Development",
    ],
    media: [],
  },

  // AWARDS & RECOGNITIONS
  {
    id: "academic-excellence",
    type: "award",
    featured: true,
    title: "Academic Excellence Award",
    issuer: "University",
    issueDate: "2025-06-30",
    expirationDate: null,
    credentialId: "UNI-AWARD-010",
    credentialUrl: "https://example.com",
    description:
      "Recognition for outstanding academic performance and achievement.",
    skills: [
      "Academic Excellence",
      "Research",
      "Discipline",
    ],
    media: [],
  },
  {
    id: "hackathon-finalist",
    type: "award",
    featured: false,
    title: "Hackathon Finalist",
    issuer: "Technology Innovation Event",
    issueDate: "2025-11-15",
    expirationDate: null,
    credentialId: "HACK-2025-011",
    credentialUrl: "https://example.com",
    description:
      "Recognized as a finalist for developing an innovative software solution.",
    skills: [
      "Innovation",
      "Teamwork",
      "Problem Solving",
    ],
    media: [],
  },
];
