import { FaLightbulb, FaPaintBrush, FaCode, FaReact, FaServer, FaMobileAlt, FaTools, FaNodeJs, FaStripe, FaVuejs, FaFire, FaDatabase, FaCloud, FaRobot } from 'react-icons/fa';

import profileImg from '../assets/profile.avif';
import projectImg1 from '../assets/project1.avif';
import projectImg2 from '../assets/project2.avif';
import projectImg3 from '../assets/project3.avif';
import projectImg4 from '../assets/project4.avif';
import projectImg5 from '../assets/project5.avif';
import projectImg6 from '../assets/project6.avif';
import certificateImg1 from '../assets/certificate1.avif';
import certificateImg2 from '../assets/certificate2.avif';
import certificateImg3 from '../assets/certificate3.avif';
import proImg1 from '../assets/pro1.png'
import proImg2 from '../assets/pro2.png'

export const assets = {
    profileImg,
}


export const aboutInfo = [
    {
      icon: FaLightbulb,
      title: 'Innovative',
      description: 'I love creating unique solutions to complex problems with cutting-edge technologies.',
      color: 'text-purple'
    },
    {
      icon: FaPaintBrush,
      title: 'Design Oriented',
      description: 'Beautiful design and user experience are at the heart of everything I create.',
      color: 'text-pink'
    },
    {
      icon: FaCode,
      title: 'Clean Code',
      description: 'I write maintainable, efficient code following best practices and modern patterns.',
      color: 'text-blue'
    }
  ];



export const skills = [
  {
    title: 'Frontend Development',
    icon: FaReact,
    description: 'Building responsive and interactive user interfaces with modern frameworks.',
    tags: ['React', 'HTML', 'CSS', 'JavaScript']
  },
  {
    title: 'Backend Development',
    icon: FaServer,
    description: 'Creating robust server-side applications and RESTful APIs.',
    tags: ['Springboot', 'Servlets & JSP', 'Spring Core, MVC', 'Spring Security']
  },
  {
    title: 'Database Management',
    icon: FaDatabase,
    description: 'Designing and optimizing databases for performance and scalability.',
    tags: ['MongoDB', 'MySQL', 'SQL', 'Hibernate']
  },
  {
    title: 'Cs Core Fundamentals',
    icon: FaServer,
    description: 'Strong understanding of core computer science fundamentals, including Data Structures, Algorithms, Object-Oriented Programming, DBMS, Operating Systems, and Computer Networks.',
    tags: ['Data Structure & Algorithms', 'OOPs', 'DBMS', 'OS' , 'CN']
  },
  {
    title: 'Cloud & DevOps',
    icon: FaCloud,
    description: 'Deploying and managing applications in cloud environments.',
    tags: ['AWS', 'Docker', 'Kubernetes', 'Vercel']
  },
  {
    title: 'Tools & Technologies',
    icon: FaTools,
    description: 'Essential tools and technologies I use in my development workflow.',
    tags: ['Git & GitHub', 'VS Code', 'IntelliJ IDEA']
  }
];



export const projects = [
  {
    title: "E-Commerce Platform",
    description: "A full-featured online store with shopping cart, user authentication, and payment processing.",
    image: projectImg1,
    tech: ["React", "Node.js", "MongoDB", "Stripe"],
    icons: [FaReact, FaNodeJs, FaDatabase , FaStripe],
    demo: "#",
    code: "#",
  },
  {
    title: "Employee Management System Web Application",
    description: "Built a responsive Employee Management System web app to manage employee records with features like add, edit, update, delete, and secure login using React and Tailwind CSS.",
    image: proImg2,
    tech: ["React.js", "JavaScript", "Tailwind CSS", "JSON Data"],
    icons: [FaReact],
    demo: "employee-management-system-dashboar.vercel.app",
    code: "https://github.com/rupesh-dev04/Employee-Management-System-Dashboard.git",
  },
  {
    title: "Fitness Tracker",
    description: "A mobile app for tracking workouts, nutrition, and health metrics.",
    image: projectImg3,
    tech: ["React Native", "GraphQL", "MySQL", "Chart.js"],
    icons: [FaReact, FaDatabase],
    demo: "#",
    code: "#",
  },
  {
    title: "Portfolio Website",
    description: "A personal portfolio to showcase projects, skills, and blogs with dark/light mode support.",
    image: projectImg4,
    tech: ["Next.js", "Tailwind CSS", "Framer Motion", "Markdown"],
    icons: [FaReact, FaCloud],
    demo: "#",
    code: "#",
  },
  {
    title: "DailyDraft – Smart Notes & Task Manager",
    description: "A responsive note-taking app built with React, JavaScript, and Tailwind CSS that allows users to create, edit, update, view, and delete notes with date and time tracking.",
    image: proImg1,
    tech: ["React.js", "JavaScript", "Tailwind CSS","React Router DOM", "Local Storage"],
    icons: [FaReact, FaCode, FaDatabase ],
    demo: "paste-app-sand-two.vercel.app",
    code: "https://github.com/rupesh-dev04/PasteApp.git",
  },
  {
    title: "AI Image Generator",
    description: "Generate images using AI prompts powered by OpenAI's DALL·E model and Cloudinary.",
    image: projectImg6,
    tech: ["React", "OpenAI API", "Cloudinary", "Tailwind CSS"],
    icons: [FaRobot, FaReact, FaCloud],
    demo: "#",
    code: "#",
  }
];

export const certificate = [
  {
    title: "Programming using Java",
    description: "This certificate validates fundamental knowledge of the Java programming language. It typically covers core concepts such as syntax, data types, control structures, and the principles of Object-Oriented Programming (OOP) used in enterprise-level software development.",
    image: certificateImg1,
    tech: ["Core Java", "OOPS", "Java", "Data Structure & Algorithms"],
  },
  {
    title: "Introduction to Generative AI Studio",
    description: "This course focuses on utilizing Google Cloud’s Generative AI Studio. It covers how to explore and customize GenAI models, prototype prompts, and integrate AI capabilities into applications using Google's cloud infrastructure.",
    image: certificateImg2,
    tech: ["Generative AI", "Vertex AI", "Large Language Models (LLMs)"],
  },
  {
    title: "Artificial Intelligence for All",
    description: "A foundational certification designed to provide a broad overview of AI. It explores the impact of AI on various industries, basic terminology, ethical considerations, and how AI technologies are shaping the future of the digital workforce.",
    image: certificateImg3,
    tech: ["General Artificial Intelligence", "Machine Learning Concepts"],
  },
]


export const workData = [
  {
    role: "Junior Frontend Developer",
    company: "TechCorp Inc.",
    duration: "Dec 2025 – Jan 2026",
    description:
      "Leading frontend development for enterprise clients, implementing modern frameworks, and mentoring junior developers.",
    color: "purple"
  },
  {
    role: "Web Developer",
    company: "Digital Solutions LLC",
    duration: "June 2025 – Sep 2025",
    description:
      "Developed and maintained web applications for various clients, focusing on responsive design and performance optimization.",
    color: "pink"
  },
  {
    role: "Junior Developer",
    company: "StartUp Ventures",
    duration: "Feb 2025 – May 2025",
    description:
      "Started my career building basic websites and gradually took on more complex projects as I expanded my skill set.",
    color: "blue"
  }
];
