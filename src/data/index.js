import {
  Code,
  Layout,
  Server,
  PenTool,
  Database,
  Smartphone,
  Globe,
  Layers,
  Monitor,
  Cpu,
  Box,
  TerminalSquare
} from "lucide-react";

export const teamMembers = [
  {
    name: "Abhijeet Karavate",
    role: "Full-Stack Developer",
    bio: "MCA student specializing in building robust, modern web apps and scalable architectures. With a solid foundation in backend services and cloud deployment.",
    image: "/abhijit.png",
    socials: {
      github: "https://github.com/Abhikaravate/Abhikaravate",
      linkedin: "https://www.linkedin.com/in/abhijeet-karavate-505a59311/",
      twitter: "#",
    }
  },
  {
    name: "Adityaraj Patil",
    role: "Frontend Developer & UI/UX",
    bio: "Passionate about crafting pixel-perfect interfaces and seamless user experiences. Experienced with modern frontend frameworks and micro-animations.",
    image: "",
    socials: {
      github: "GitHub/ AdityarajPatil_03",
      linkedin: "https://www.linkedin.com/in/adityaraj-patil-113b8a296/",
      twitter: "#",
    }
  }
];

export const skills = {
  frontend: [
    { name: "React", level: 90 },
    { name: "JavaScript", level: 95 },
    { name: "HTML & CSS", level: 95 },
    { name: "Tailwind CSS", level: 90 },
    { name: "Framer Motion", level: 80 }
  ],
  backend: [
    { name: "Node.js", level: 85 },
    { name: "Express", level: 85 },
    { name: "Python", level: 75 },
    { name: "REST APIs", level: 90 }
  ],
  database: [
    { name: "MongoDB", level: 85 },
    { name: "MySQL", level: 80 },
    { name: "PostgreSQL", level: 75 },
    { name: "Redis", level: 60 }
  ],
  tools: [
    { name: "Git & GitHub", level: 90 },
    { name: "Postman", level: 95 },
    { name: "Docker", level: 70 },
    { name: "Figma", level: 80 }
  ]
};

export const services = [
  {
    title: "Website Development",
    description: "Lightning-fast, highly responsive websites tailored to your brand identity.",
    icon: Globe,
    priceHint: "Starting from ₹15,000"
  },
  {
    title: "Full Stack Web Apps",
    description: "End-to-end web applications with custom user portals and dashboards.",
    icon: Layout,
    priceHint: "Starting from ₹25,000"
  },
  {
    title: "API Development",
    description: "Robust, secure and scalable RESTful APIs suitable for mobile or web clients.",
    icon: Server,
    priceHint: "Starting from ₹20,000"
  },
  {
    title: "UI/UX Design",
    description: "Engaging and modern user interfaces crafted in Figma before we write any code.",
    icon: PenTool,
    priceHint: "Starting from ₹10,000"
  }
];

export const projects = [
  {
    id: 1,
    title: "GoTogether Ride-sharing",
    description: "A comprehensive ride-sharing application connecting commuters. Features real-time location tracking and secure payments.",
    category: "Full Stack",
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=600&auto=format&fit=crop",
    tech: ["React", "Node.js", "MongoDB", "Socket.io"],
    demoLink: "#",
    githubLink: "#",
  },
  {
    id: 2,
    title: "DineSync Dashboard",
    description: "Restaurant management system streamlining orders, staff shifts, and inventory monitoring.",
    category: "React",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=600&auto=format&fit=crop",
    tech: ["React", "Tailwind CSS", "Firebase"],
    demoLink: "#",
    githubLink: "#",
  },
  {
    id: 3,
    title: "ProctorAI Exam SaaS",
    description: "AI-powered exam monitoring system featuring facial recognition and automated cheating detection.",
    category: "AI",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=600&auto=format&fit=crop",
    tech: ["React", "Python", "TensorFlow", "Express"],
    demoLink: "#",
    githubLink: "#",
  },
  {
    id: 4,
    title: "DevChronicles Blog",
    description: "A headless CMS powered blog platform tailored for developers, featuring markdown support and SEO optimization.",
    category: "Full Stack",
    image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=600&auto=format&fit=crop",
    tech: ["Next.js", "GraphQL", "Tailwind CSS"],
    demoLink: "#",
    githubLink: "#",
  }
];

export const testimonials = [
  {
    name: "Sarah Jenkins",
    company: "TechNova Startups",
    feedback: "The team delivered an exceptional MVP for our platform within weeks. Their ability to translate complex logic into smooth UIs is incredible.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop"
  },
  {
    name: "Rajesh Kumar",
    company: "FoodieExpress",
    feedback: "Working with them on our restaurant management system was a breeze. They understood our requirements perfectly and over-delivered.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=150&auto=format&fit=crop"
  },
  {
    name: "Elena Rodriguez",
    company: "EduSphere",
    feedback: "Their technical expertise specifically in React and backend integration helped us scale our educational SaaS rapidly. Highly recommended!",
    rating: 4.5,
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&auto=format&fit=crop"
  }
];
