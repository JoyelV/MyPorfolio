export interface Project {
  slug: string;
  title: string;
  category: "Full Stack" | "React" | "Frontend";
  tagline: string;
  description: string;
  fullDescription: {
    challenge: string;
    solution: string;
    result: string;
  };
  techStack: string[];
  liveUrl: string;
  githubUrl: string;
  image: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    slug: "ship-chandling",
    title: "Ship Chandling Management",
    category: "React",
    tagline: "React Application",
    description:
      "A comprehensive ship chandling management system built for Bon Marine Asia, streamlining operations and improving efficiency in maritime supply chain management.",
    fullDescription: {
      challenge:
        "Bon Marine Asia needed a modern digital platform to manage their ship chandling operations. Their existing workflow relied on manual processes, leading to inefficiencies in order tracking, inventory management, and customer communication.",
      solution:
        "I built a responsive React application with an intuitive dashboard that allows the team to manage orders, track inventory, and communicate with clients in real-time. The interface was designed for speed and clarity, with a focus on reducing clicks for common tasks.",
      result:
        "The platform streamlined Bon Marine Asia's operations significantly, providing them with a professional digital presence and efficient management tools. The client reported improved order accuracy and faster response times.",
    },
    techStack: ["React", "Node.js", "MongoDB", "Express", "TailwindCSS"],
    liveUrl: "https://bon-marine-asia.vercel.app/",
    githubUrl: "https://github.com/JoyelV/bon-marine-asia",
    image:
      "https://joyelvarghese.vercel.app/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FbonMarineAsia.c2977f90.png&w=3840&q=75",
    featured: true,
  },
  {
    slug: "tutorg",
    title: "TutorG — Full-Stack eLearning Platform",
    category: "Full Stack",
    tagline: "Full Stack Application",
    description:
      "A full-featured e-learning platform enabling course management, student enrollment, video lessons, and progress tracking with a modern, responsive interface.",
    fullDescription: {
      challenge:
        "The education sector needs accessible online learning platforms. The goal was to build a complete e-learning solution that handles course creation, student management, video content delivery, and progress tracking — all in one cohesive platform.",
      solution:
        "I developed a full-stack MERN application with separate dashstructors and students. Instructors can create and manage courses with video content, while students can enroll, track progress, and complete assessments. The platform includes authentication, authorization, and real-time updates.",
      result:
        "The platform successfully serves as a complete learning management system with a clean, intuitive interface. It demonstrates full-stack capabilities including authentication, file uploads, database design, and responsive UI.",
    },
    techStack: [
      "React",
      "Node.js",
      "MongoDB",
      "Express",
      "JWT",
      "Cloudinary",
    ],
    liveUrl: "https://tutorg.vercel.app/",
    githubUrl: "https://github.com/JoyelV/tutorG.git",
    image:
      "https://joyelvarghese.vercel.app/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Felearning.d1301a04.png&w=3840&q=75",
    featured: true,
  },
  {
    slug: "moment",
    title: "Moment — E-Commerce Platform (Watch Store)",
    category: "Full Stack",
    tagline: "Full Stack Application",
    description:
      "A complete e-commerce solution with product management, shopping cart, secure checkout, and order management — built from the ground up.",
    fullDescription: {
      challenge:
        "Building a production-grade e-commerce platform requires handling multiple complex features: product catalog management, shopping cart state, secure payment processing, order tracking, and user authentication — all while maintaining performance and usability.",
      solution:
        "I built a full-stack e-commerce application with a clean product catalog, persistent shopping cart, user authentication with JWT, and an admin dashboard for product and order management. The frontend is responsive and fast, with smooth animations and intuitive navigation.",
      result:
        "The platform demonstrates end-to-end e-commerce capabilities, from browsing products to completing checkout. It showcases skills in state management, API design, database modeling, and responsive UI development.",
    },
    techStack: [
      "React",
      "Node.js",
      "MongoDB",
      "Express",
      "JWT",
      "Stripe",
    ],
    liveUrl: "https://e-commerce-zzzk.onrender.com/",
    githubUrl: "https://github.com/JoyelV/E-commerce.git",
    image:
      "https://joyelvarghese.vercel.app/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fecommerce.73c239bb.png&w=3840&q=75",
    featured: true,
  },
  {
    slug: "doctors-appointment",
    title: "Doctors Appointment",
    category: "React",
    tagline: "React Application",
    description:
      "A clean, user-friendly doctors appointment booking system with real-time availability, appointment scheduling, and patient management.",
    fullDescription: {
      challenge:
        "Healthcare appointment booking often involves long phone calls and uncertain availability. The goal was to create a streamlined digital solution that lets patients easily find doctors, check availability, and book appointments.",
      solution:
        "I developed a React-based appointment booking system with a clean interface for browsing doctors by specialty, viewing available time slots, and booking appointments. The system includes patient registration and appointment management.",
      result:
        "The application provides a smooth booking experience with an intuitive UI. It demonstrates skills in form handling, state management, API integration, and responsive design for healthcare use cases.",
    },
    techStack: ["React", "CSS", "JavaScript", "REST API"],
    liveUrl: "https://doctor-s-appointment-three.vercel.app/",
    githubUrl: "https://github.com/JoyelV/doctors-appointment",
    image:
      "https://joyelvarghese.vercel.app/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FdoctorsApp.28712c21.png&w=3840&q=75",
    featured: false,
  },
  {
    slug: "site-management",
    title: "Site Management Application",
    category: "Full Stack",
    tagline: "Full Stack Application",
    description:
      "A comprehensive site management tool for Al Faheem Electromech, handling project tracking, team coordination, and operational workflows.",
    fullDescription: {
      challenge:
        "Al Faheem Electromech needed a centralized platform to manage their site operations, track project progress, coordinate team activities, and handle documentation — replacing scattered spreadsheets and communication channels.",
      solution:
        "I built a full-stack management application with role-based access, project dashboards, task assignment, and progress tracking. The interface is designed for field use with clear status indicators and quick-action workflows.",
      result:
        "The application centralizes Al Faheem's site management operations, providing real-time visibility into project status and team activities. It demonstrates ability to build business-critical applications for real clients.",
    },
    techStack: ["React", "Node.js", "MongoDB", "Express", "Bootstrap"],
    liveUrl: "https://www.alfaheemelectromech.com/login",
    githubUrl: "https://github.com/JoyelV/site-management",
    image:
      "https://joyelvarghese.vercel.app/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FsiteManagement.c395ced3.png&w=3840&q=75",
    featured: false,
  },
  {
    slug: "corso-training",
    title: "Corso Training Website",
    category: "Frontend",
    tagline: "Bootstrap & SASS",
    description:
      "A responsive training and course website built with Bootstrap and SASS, featuring a modern design and smooth user experience.",
    fullDescription: {
      challenge:
        "The training institute needed a professional, modern website to showcase their courses, attract students, and provide information about their programs — all while being fully responsive and fast.",
      solution:
        "I designed and built a responsive website using Bootstrap for layout and SASS for maintainable styling. The site features a hero section, course listings, testimonials, and a contact form, all with smooth scroll animations and a cohesive design system.",
      result:
        "The website provides a polished, professional presence for the training institute. It demonstrates strong frontend skills including responsive design, CSS architecture with SASS, and attention to visual detail.",
    },
    techStack: ["HTML", "CSS", "Bootstrap", "SASS", "JavaScript"],
    liveUrl: "https://corsotrainingwebsite.netlify.app/",
    githubUrl: "https://github.com/JoyelV/corso-training",
    image:
      "https://joyelvarghese.vercel.app/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fcorsotraining.7c89fbfb.png&w=3840&q=75",
    featured: false,
  },
  {
    slug: "blog-platform",
    title: "Blog Platform",
    category: "Full Stack",
    tagline: "NextJS & MongoDB",
    description:
      "A modern blog platform built with Next.js and MongoDB, featuring server-side rendering, markdown support, and a clean reading experience.",
    fullDescription: {
      challenge:
        "Building a blog platform that is fast, SEO-friendly, and easy to update requires careful technology choices. The goal was to create a blog with server-side rendering for performance and SEO, while maintaining a clean writing and reading experience.",
      solution:
        "I built the blog using Next.js for server-side rendering and static generation, with MongoDB for content storage. The platform supports markdown writing, category filtering, and responsive layouts optimized for reading. Pages are pre-rendered for instant load times.",
      result:
        "The blog delivers excellent performance with server-side rendering, clean typography, and a distraction-free reading experience. It demonstrates skills in Next.js, SSR/SSG patterns, and content management.",
    },
    techStack: ["Next.js", "MongoDB", "TailwindCSS", "Vercel"],
    liveUrl: "https://blog-application-frontend-black-eta.vercel.app/",
    githubUrl: "https://github.com/JoyelV/Blogger-Full-Stack-Blog-CMS",
    image:
      "https://joyelvarghese.vercel.app/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FblogApp.2465548e.png&w=3840&q=75",
    featured: false,
  },
];

export const categories = ["All", "Full Stack", "React", "Frontend"] as const;

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getProjectsByCategory(category: string): Project[] {
  if (category === "All") return projects;
  return projects.filter((p) => p.category === category);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

export function getAdjacentProjects(slug: string) {
  const index = projects.findIndex((p) => p.slug === slug);
  const prev = index > 0 ? projects[index - 1] : projects[projects.length - 1];
  const next =
    index < projects.length - 1 ? projects[index + 1] : projects[0];
  return { prev, next };
}
