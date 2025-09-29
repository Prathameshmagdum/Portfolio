// import illustrations
import web_developer_illustration from "../assets/images/illustrations/web_developer.svg";

// Import SVG Icons (Removed ?react suffix)
import ReactLogo from '../assets/icons/reactjs.svg';
import NodeLogo from '../assets/icons/nodejs.svg';
import GraphqlLogo from '../assets/icons/graphql.svg';
import MaterialUILogo from '../assets/icons/materialui.svg';
import TypeScriptLogo from '../assets/icons/typescript.svg';
import NextjsLogo from '../assets/icons/nextjs.svg';
import SolidityLogo from '../assets/icons/solidity.svg';
import MongoDbLogo from '../assets/icons/mongodb.svg';
import WebpackLogo from '../assets/icons/webpack.svg';
import GitLogo from '../assets/icons/git.svg';
import SwiftLogo from '../assets/icons/swift.svg'; // Added for services


// Career start date - used to calculate years of experience
// Updated start date based on Prathamesh's experience (April 2023)
const careerStartDate = new Date('2023-04-01'); 

// Calculate years of experience
const calculateYearsOfExperience = () => {
  const now = new Date();
  let years = now.getFullYear() - careerStartDate.getFullYear();

  // Adjust if we haven't reached the anniversary month/day yet
  if (
    now.getMonth() < careerStartDate.getMonth() ||
    (now.getMonth() === careerStartDate.getMonth() &&
     now.getDate() < careerStartDate.getDate())
  ) {
    years--;
  }

  return years;
};

// import icons from react-icons
import { GrMail } from "react-icons/gr";
import { MdArrowForward, MdCall } from "react-icons/md";

import { FaLinkedin, FaGithub } from "react-icons/fa";

// Import company logos 
import elliotLogo from "../assets/images/Projects/Elliot-system-logo_Final_CTC-1.webp"; // Re-apply relative path
import viralnationLogo from "../assets/images/Projects/VN_Logo_White.svg"; // Re-apply relative path
import oodlesLogo from "../assets/images/Projects/Oodles-Technologies-2.svg"; // Re-apply relative path

// Import paths for skills with official logos (assuming they exist)
// import typescriptLogo from "./assets/images/Skills/typescript.svg"; // Assume this file exists
// import nextjsLogo from "./assets/images/Skills/nextjs.svg"; // Assume this file exists

export const content = {
  nav:  [
    {
      link: "#home",
    },
    {
      link: "#services",
    },
    { // Add this block
      link: "#experience", 
    },
    {
      link: "#contact",
    },
  ],
  hero: {
    title: "Software Engineer",
    firstName: "Prathamesh",
    LastName: "Magdum",
    btnText: "Hire Me",
    image: "/assets/illustrations/hero-1.svg",
    careerStartYear: careerStartDate.getFullYear(),
    hero_content: [
      {
        count: `${calculateYearsOfExperience()}+`,
        text: "Years of Experience in Full Stack Development",
      },
      {
        count: "3+",
        text: "Projects Worked in my career",
      },
    ],
  },
  skills: {
    title: "Skills",
    subtitle: "MY TOP SKILLS",
    skills_content: [
      {
        name: "C# / .NET Core",
        para: "Expert in Core C# application development and ASP.NET Core MVC framework for building robust backend systems.",
        logo: ReactLogo, // Using ReactLogo as placeholder - you can replace with C# logo
        level: 5,
      },
      {
        name: "React.js",
        para: "Experienced in building interactive UIs and SPAs using React.js with modern hooks and state management.",
        logo: ReactLogo,
        level: 5,
      },
      {
        name: "JavaScript",
        para: "Strong command over JavaScript ES6+ features, DOM manipulation, and asynchronous programming.",
        logo: TypeScriptLogo, // Using TypeScriptLogo as placeholder
        level: 4,
      },
      {
        name: "MSSQL",
        para: "Proficient in database design, query optimization, and data management using Microsoft SQL Server.",
        logo: MongoDbLogo, // Using MongoDbLogo as placeholder - you can replace with MSSQL logo
        level: 4,
      },
      {
        name: "Apache Kafka",
        para: "Experience with Apache Kafka for real-time data streaming and event-driven architecture implementation.",
        logo: NodeLogo, // Using NodeLogo as placeholder
        level: 3,
      },
      {
        name: "React Native",
        para: "Building cross-platform mobile applications for both iOS and Android using React Native.",
        logo: SwiftLogo,
        level: 4,
      },
      {
        name: "MUI / Tailwind CSS",
        para: "Proficient in modern CSS frameworks for creating responsive and visually appealing user interfaces.",
        logo: MaterialUILogo,
        level: 4,
      },
      {
        name: "HTML/CSS",
        para: "Strong foundation in web development fundamentals with HTML5 and CSS3 for creating modern web interfaces.",
        logo: GitLogo, // Using GitLogo as placeholder
        level: 4,
      },
    ],
    icon: MdArrowForward,
  },
  // Uncomment services section
  services: {
    title: "Services",
    subtitle: "WHAT I OFFER",
    service_content: [
      {
        title: "Frontend Development",
        para: "Building responsive and interactive user interfaces using React.js, JavaScript, HTML/CSS, and modern frameworks like MUI and Tailwind CSS.",
        logo: ReactLogo,
      },
      {
        title: "Backend Development",
        para: "Developing robust backend systems using Core C#, ASP.NET Core MVC, and RESTful APIs. Experienced in building scalable server-side applications.",
        logo: NodeLogo, // Using NodeLogo as placeholder
      },
      {
        title: "Mobile App Development",
        para: "Creating cross-platform mobile applications with React Native for both iOS and Android platforms, ensuring native performance and user experience.",
        logo: SwiftLogo,
      },
      {
        title: "Database & Real-time Systems",
        para: "Database design and optimization using MSSQL, and implementing real-time data streaming solutions using Apache Kafka and Socket.IO.",
        logo: MongoDbLogo,
      },
    ],
  },

  // Removed Hireme section
  /*
  Hireme: {
    title: "Hire Me",
    subtitle: "FOR YOUR PROJECTS",
    image1: hire_me_illustration,
    image2: hire_me_illustration,
    para: `As an experienced web developer with over ${calculateYearsOfExperience()} years of hands-on experience, I offer expertise in building dynamic and responsive websites and applications tailored to your specific needs. Whether you're looking to create a stunning portfolio website, a robust e-commerce platform, or a cutting-edge web application, I have the skills and dedication to bring your vision to life. Let's collaborate on your next project and turn your ideas into reality.`,
    btnText: "Hire Me",
  },
  */

  Contact: {
    title: "Contact Me",
    subtitle: "GET IN TOUCH",
    social_media: [
      {
        text: "prathameshmagdum2611@gmail.com",
        icon: GrMail,
        link: "mailto:prathameshmagdum2611@gmail.com",
      },
      {
        text: "+91 9158619736",
        icon: MdCall,
        link: "tel:+919158619736",
      },
      {
        text: "linkedin.com/in/prathamesh-magdum-2654951ba",
        icon: FaLinkedin,
        link: "https://www.linkedin.com/in/prathamesh-magdum-2654951ba/",
      },
      {
        text: "github.com/Prathameshmagdum",
        icon: FaGithub,
        link: "https://github.com/Prathameshmagdum",
      },
    ],
  },
  resume: {
    title: "My Resume",
    subtitle: "MY PROFESSIONAL JOURNEY",
    pdf_file: "/assets/Prathamesh-Magdum-Resume.pdf",
    image: web_developer_illustration,
    summary_title: "Professional Summary",
    summary: `Software Engineer with ${calculateYearsOfExperience()}+ years of experience as a Full Stack Developer, skilled in Core C# application development. Experienced in working with relational and non-relational databases. Proficient in data structure and algorithms, with a strong interest in solving complex problems. Dedicated to continuous learning, driving innovation, and delivering results that support organizational success.`,
    key_skills_title: "Key Skills",
    key_skills: [
      "Core C# / .NET Core",
      "React.js / React Native",
      "JavaScript / ES6+",
      "MSSQL / Database Design",
      "Apache Kafka / Socket.IO",
      "RESTful APIs",
      "MUI / Tailwind CSS",
      "Mobile App Development",
      "Full Stack Development",
      "Data Structures & Algorithms",
    ],
    download_text: "Download Resume",
  },
  Experience: {
    title: "Work Experience",
    subtitle: "MY PROFESSIONAL JOURNEY",
    experience_content: [
      {
        company: "Elliot Systems",
        website: "https://www.elliotsystems.com/",
        logo: elliotLogo,
        title: "Software Engineer - Core C#/ ReactJs/ MSSQL",
        date: "April 2023 – Present",
        location: "Pune, India",
        tech_stack: "Core C#, ASP.NET Core MVC, React.js, React Native, JavaScript, MSSQL, Apache Kafka, Socket.IO, MUI, Tailwind CSS",
        description: [
          "Developed and maintained a Transport Management System for a US-based client, improving logistics tracking and operational efficiency.",
          "Designed and implemented RESTful APIs using core ASP.NET Core, enabling seamless integration with frontend applications.",
          "Built and optimized React.js components for a responsive and user-friendly interface.",
          "Reduced manual intervention by 50% through automation and real-time data synchronization.",
          "Enhanced MSSQL database performance by optimizing queries and ensuring data integrity.",
          "Developed Energy Monitoring IoT applications using Core C# and ReactJS with Kafka and Socket.IO for real-time data streaming.",
          "Implemented Role-based access control system, securing sensitive energy data for enterprises.",
          "Created Android/iOS mobile app using React Native with real-time data synchronization for industrial machine metrics.",
          "Deployed applications on App Store, optimizing for performance and platform compliance.",
          "Performed manual and automated testing using HelixALM to identify and resolve software defects.",
        ]
      }
    ]
  },
  Footer: {
    text: `All © Copy Right Reserved ${new Date().getFullYear()}`,
  },
  Projects: {
    title: "Projects",
    subtitle: "MY CREATIONS",
    project_content: [
      {
        title: "Transport Management System",
        image: "path/to/tms-image.jpg",
        description: "Developed and maintained a comprehensive Transport Management System for a US-based client, improving logistics tracking and operational efficiency. Built with Core C# and React.js with real-time data synchronization.",
        tags: ["Core C#", "ASP.NET Core", "React.js", "MSSQL", "REST APIs"],
        link_live: null,
        link_repo: null,
      },
      {
        title: "Energy Monitoring IoT System",
        image: "path/to/energy-monitoring-image.jpg",
        description: "Developed web applications using Core C# and ReactJS for energy monitoring with real-time data streaming using Kafka and Socket.IO. Implemented Role-based access control for enterprise security.",
        tags: ["Core C#", "React.js", "Apache Kafka", "Socket.IO", "IoT"],
        link_live: null,
        link_repo: null,
      },
      {
        title: "Android/iOS IoT Mobile App",
        image: "path/to/mobile-app-image.jpg",
        description: "Innovated Real-Time data synced mobile app using React Native with Socket technology for instant updates on industrial machine metrics. Deployed on App Store with optimized performance.",
        tags: ["React Native", "Socket.IO", "iOS", "Android", "Real-time Data"],
        link_live: null,
        link_repo: null,
      },
      {
        title: "Northwind Project",
        image: "path/to/northwind-image.jpg",
        description: "A comprehensive web application built with JavaScript, featuring modern UI/UX design and interactive functionality.",
        tags: ["JavaScript", "HTML", "CSS", "Web Development"],
        link_live: null,
        link_repo: "https://github.com/Prathameshmagdum/northwind",
      },
    ],
  },
  Education: {
    title: "Education",
    subtitle: "ACADEMIC BACKGROUND",
    education_content: [
      {
        degree: "PG-DAC",
        institution: "Center for Development of Advanced Computing (CDAC)",
        location: "Pune, India",
        date: "2022 - 2023",
        description: "Post Graduate Diploma in Advanced Computing - Institute of Emerging Technology, Pune",
        // Optional: Add an icon or image path if desired
      },
    ]
  },
  // Awards section commented out - no awards yet
  /*
  Awards: {
    title: "Awards & Recognition",
    subtitle: "ACKNOWLEDGEMENTS",
    awards_content: [
      {
        name: "GitHub Recognition",
        organization: "GitHub",
        date: "2024",
        description: "Active contributor on GitHub with 9+ repositories showcasing diverse projects in Java, JavaScript, and MERN stack development.",
        // Optional: Add an icon or image path if desired
        // icon: LuAward // Example using Lucide icon 
      },
      // Add more awards if needed
    ]
  },
  */
};
