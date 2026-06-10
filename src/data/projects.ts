export interface Project {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  features: string[];
  image: string;
  github: string;
  live?: string;
  category: "backend" | "ml" | "fullstack";
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Shop App",
    description:
      "Full-stack backend e-commerce system featuring secure authentication and cloud deployment.",
    longDescription:
      "Full-stack backend e-commerce system featuring secure authentication, PostgreSQL database integration, Docker containerization, and AWS deployment.",
    technologies: [
      "FastAPI",
      "PostgreSQL",
      "Docker",
      "AWS EC2",
      "JWT",
      "SQLAdmin",
    ],
    features: [
      "User Authentication",
      "Secure JWT Login",
      "Database Management",
      "Cloud Deployment",
      "RESTful APIs",
    ],
    image: "https://via.placeholder.com/400x300?text=Shop+App",
    github: "https://github.com/nuray010/shop-app",
    live: "https://shop-app.example.com",
    category: "backend",
  },
  {
    id: 2,
    title: "Fashion Classification AI",
    description:
      "Deep learning application capable of classifying 10 clothing categories using CNN.",
    longDescription:
      "Deep learning application capable of classifying 10 clothing categories using a Convolutional Neural Network trained with Fashion MNIST.",
    technologies: ["PyTorch", "CNN", "Streamlit", "Python"],
    features: [
      "Image Classification",
      "Deep Learning",
      "Interactive UI",
      "Real-time Predictions",
    ],
    image: "https://via.placeholder.com/400x300?text=Fashion+Classification",
    github: "https://github.com/nuray010/fashion-classification",
    category: "ml",
  },
  {
    id: 3,
    title: "Lalafo Clone",
    description:
      "Classified advertisements platform allowing users to create, browse, and manage listings.",
    longDescription:
      "Classified advertisements platform allowing users to create, browse, and manage listings with modern web technologies.",
    technologies: ["Python", "HTML", "FastAPI", "PostgreSQL"],
    features: [
      "Create Listings",
      "Browse Products",
      "User Interaction",
      "Search Functionality",
    ],
    image: "https://via.placeholder.com/400x300?text=Lalafo+Clone",
    github: "https://github.com/nuray010/lalafo-clone",
    category: "fullstack",
  },
];
