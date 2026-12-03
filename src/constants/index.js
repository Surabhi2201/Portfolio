import {
  web,
  backend,
  mobile,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  tailwind,
  nodejs,
  mongodb,
  git,
  threejs,
  postman,
  Citi,
  homeDark,
  homePatient,
  profile,
} from "../assets/assets";

export const navLinks = [
  { id: "about", index: "01", title: "About" },
  { id: "experience", index: "02", title: "Experience" },
  { id: "stack", index: "03", title: "Stack" },
  { id: "work", index: "04", title: "Projects" },
  { id: "contact", index: "05", title: "Contact" },
];

export const profileMeta = {
  name: "Surabhi",
  campus: "ECE @ NIT Trichy",
  role: "Full Stack & Data Engineer",
  email: "surabhisci2201@gmail.com",
  github: "https://github.com/Surabhi2201",
  linkedin: "https://www.linkedin.com/in/surabhi-waghmare-a4444a29b",
  leetcode: "https://leetcode.com/u/Surabhi-2219/",
  profileImage: profile,
};

const services = [
  {
    title: "Full Stack Web Apps",
    file: "frontend.tsx",
    icon: web,
    summary:
      "Responsive React & TypeScript interfaces backed by modular REST APIs and clean state flows.",
  },
  {
    title: "Backend & Auth Systems",
    file: "server.api.ts",
    icon: backend,
    summary:
      "Role-based access control, JWT authentication, pagination, and MongoDB schema design.",
  },
  {
    title: "Data Pipelines & 3D UI",
    file: "pipeline.scala",
    icon: mobile,
    summary:
      "Scala & Apache Hive validation utilities paired with interactive Three.js experiences.",
  },
];

const technologies = [
  {
    name: "React JS",
    icon: reactjs,
    category: "Frontend",
    snippet: "const [state, setState] = useState(init);",
  },
  {
    name: "TypeScript",
    icon: typescript,
    category: "Frontend",
    snippet: "interface Project { id: string; stack: string[]; }",
  },
  {
    name: "JavaScript",
    icon: javascript,
    category: "Frontend",
    snippet: "const res = await fetch('/api/v1/data');",
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
    category: "Frontend",
    snippet: 'className="grid gap-6 border border-emerald-400/20"',
  },
  {
    name: "Three JS",
    icon: threejs,
    category: "Frontend",
    snippet: "useFrame((_, dt) => (mesh.current.rotation.y += dt));",
  },
  {
    name: "HTML 5",
    icon: html,
    category: "Frontend",
    snippet: "<main aria-label='Portfolio HUD'>...</main>",
  },
  {
    name: "CSS 3",
    icon: css,
    category: "Frontend",
    snippet: "backdrop-filter: blur(12px);",
  },
  {
    name: "Node JS",
    icon: nodejs,
    category: "Backend",
    snippet: "app.use('/api/jobs', verifyJWT, jobsRouter);",
  },
  {
    name: "MongoDB",
    icon: mongodb,
    category: "Backend",
    snippet: "db.appointments.find({ status: 'confirmed' });",
  },
  {
    name: "Git",
    icon: git,
    category: "Data & Tools",
    snippet: "git commit -m 'feat: partition validator'",
  },
  {
    name: "Postman",
    icon: postman,
    category: "Data & Tools",
    snippet: "pm.test('Status 200', () => pm.response.to.be.ok);",
  },
];

const experiences = [
  {
    title: "Summer Analyst",
    company_name: "Citi India",
    icon: Citi,
    iconBg: "#ffffff",
    date: "June 2026 - July 2026",
    commitHash: "c7a9f2d",
    branch: "feat/hive-data-quality",
    certificateUrl: "/citi-certificate.pdf",
    stack: ["Scala", "Apache Hive", "AutoSys", "Data Validation"],
    codePreview: [
      "val report = hiveTable",
      "  .detectDuplicates(primaryKeys)",
      "  .flagMissingPartitions(expectedDates)",
      "AutoSys.dispatch(report.summary)",
    ],
    points: [
      "Developed Scala-based utilities for data quality and validation across Apache Hive tables.",
      "Built a report generation utility to identify missing records, duplicate records and table-level data issues.",
      "Developed a partition correction utility to identify and rectify partition-level inconsistencies in Hive tables.",
      "Designed utilities with automation in mind for integration with AutoSys and reporting workflows.",
    ],
  },
];

const projects = [
  {
    name: "Doctor Appointment App",
    slug: "doctor-appointment-app",
    endpoint: "POST /api/appointments/book",
    previewType: "clinic",
    image: homePatient,
    description:
      "A full-stack doctor appointment platform with role-based access for patients, doctors and administrators. Includes authentication, appointment booking and status management.",
    tags: [
      { name: "react", color: "blue-text-gradient" },
      { name: "node.js", color: "green-text-gradient" },
      { name: "mongodb", color: "green-text-gradient" },
      { name: "jwt", color: "pink-text-gradient" },
    ],
    highlights: ["3-Role RBAC", "Slot Scheduling", "JWT Auth"],
    source_code_link: "https://github.com/Surabhi2201/DoctorsAppointment",
    live_link: "https://medicare-frontend-phi.vercel.app",
    secondary_link: {
      label: "admin ↗",
      url: "https://mediacre-dashboard.vercel.app",
    },
  },
  {
    name: "Job Portal",
    slug: "job-portal-platform",
    endpoint: "GET /api/jobs?role=swe&page=1",
    previewType: "jobs",
    image: homeDark,
    description:
      "A full-stack job portal with authentication and role-based access. Supports job posting, searching, filtering, applications and pagination.",
    tags: [
      { name: "react", color: "blue-text-gradient" },
      { name: "node.js", color: "green-text-gradient" },
      { name: "mongodb", color: "green-text-gradient" },
      { name: "jwt", color: "pink-text-gradient" },
    ],
    highlights: ["Search & Filters", "Pagination", "Recruiter Flow"],
    source_code_link: "https://github.com/Surabhi2201/JobPortal",
    live_link: "https://job-portal-lac-theta.vercel.app",
    secondary_link: {
      label: "api ↗",
      url: "https://jobportal-g7kc.onrender.com/api/v1/health",
    },
  },
  {
    name: "SOLOS",
    slug: "solos-market-intel",
    endpoint: "axios.get('/analytics/competitors')",
    previewType: "analytics",
    image: null,
    description:
      "A React-based data-driven application for competitor analysis, providing insights into stock performance, product launches and market trends through backend APIs.",
    tags: [
      { name: "react", color: "blue-text-gradient" },
      { name: "axios", color: "green-text-gradient" },
      { name: "javascript", color: "orange-text-gradient" },
    ],
    highlights: ["Stock Signals", "Launch Tracker", "API Driven"],
    source_code_link: "https://github.com/Surabhi2201/Solos",
    live_link: "",
  },
];

export { services, technologies, experiences, projects };
