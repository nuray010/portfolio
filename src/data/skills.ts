export interface Skill {
  name: string;
  proficiency: number; // 0-100
  icon?: string;
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}

export const skillsData: SkillCategory[] = [
  {
    category: "Backend",
    skills: [
      { name: "Python", proficiency: 95 },
      { name: "FastAPI", proficiency: 90 },
      { name: "REST API", proficiency: 92 },
      { name: "JWT Authentication", proficiency: 88 },
    ],
  },
  {
    category: "Databases",
    skills: [
      { name: "PostgreSQL", proficiency: 90 },
      { name: "SQL", proficiency: 92 },
      { name: "Database Design", proficiency: 85 },
    ],
  },
  {
    category: "Machine Learning",
    skills: [
      { name: "PyTorch", proficiency: 85 },
      { name: "CNN", proficiency: 82 },
      { name: "Image Classification", proficiency: 85 },
      { name: "TensorFlow", proficiency: 78 },
    ],
  },
  {
    category: "Cloud & DevOps",
    skills: [
      { name: "Docker", proficiency: 88 },
      { name: "AWS EC2", proficiency: 85 },
      { name: "Cloud Deployment", proficiency: 87 },
    ],
  },
  {
    category: "Tools & Technologies",
    skills: [
      { name: "Git", proficiency: 92 },
      { name: "GitHub", proficiency: 92 },
      { name: "Streamlit", proficiency: 85 },
      { name: "SQLAdmin", proficiency: 80 },
    ],
  },
  {
    category: "Soft Skills",
    skills: [
      { name: "Problem Solving", proficiency: 95 },
      { name: "Team Collaboration", proficiency: 90 },
      { name: "Communication", proficiency: 85 },
    ],
  },
];
