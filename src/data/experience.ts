export interface Experience {
  id: number;
  title: string;
  description: string;
  date: string;
  type: "education" | "work" | "project";
}

export const experienceData: Experience[] = [
  {
    id: 1,
    title: "IT Student",
    description:
      "Pursuing Software Engineering with focus on Backend Development and AI",
    date: "2022 - Present",
    type: "education",
  },
  {
    id: 2,
    title: "Backend Development Projects",
    description:
      "Developed scalable REST APIs with FastAPI and PostgreSQL, deployed on AWS",
    date: "2023 - Present",
    type: "project",
  },
  {
    id: 3,
    title: "Machine Learning Projects",
    description:
      "Built CNN models for image classification, created interactive Streamlit applications",
    date: "2023 - 2024",
    type: "project",
  },
  {
    id: 4,
    title: "Cloud Deployment Experience",
    description:
      "Containerized applications with Docker, deployed to AWS EC2 instances",
    date: "2024 - Present",
    type: "project",
  },
];
