export interface CaseStudySection {
  title: string;
  content: string;
  type: "text" | "list" | "api" | "diagram" | "db-diagram";
  items?: string[];
}

export interface Project {
  slug: string;
  title: string;
  category: "Full Stack" | "React" | "Frontend";
  tagline: string;
  description: string;
  techStack: string[];
  liveUrl: string;
  githubUrl: string;
  image: string;
  featured: boolean;
  highlights: string[];
  caseStudy: CaseStudySection[];
}

export const projects: Project[] = [
  {
    slug: "ship-chandling",
    title: "Ship Chandling Management",
    category: "React",
    tagline: "React Application",
    description:
      "A comprehensive ship chandling management system built for Bon Marine Asia, streamlining operations and improving efficiency in maritime supply chain management.",
    techStack: ["React", "Node.js", "MongoDB", "Express", "TailwindCSS"],
    liveUrl: "https://bon-marine-asia.vercel.app/",
    githubUrl: "https://github.com/JoyelV/bon-marine-asia",
    image:
      "https://joyelvarghese.vercel.app/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FbonMarineAsia.c2977f90.png&w=3840&q=75",
    featured: true,
    highlights: [
      "Real-time supply chain tracking",
      "Inventory categorization & stock levels",
      "Client communication logs",
      "Custom analytics dashboard"
    ],
    caseStudy: [
      {
        title: "Problem Statement",
        content: "Bon Marine Asia relied on manual spreadsheets to handle complex ship chandling operations, leading to delays, inventory mismatch, and lost tracking of maritime logistics.",
        type: "text"
      },
      {
        title: "Business Requirements",
        content: "To build a cohesive ship logistics system, we defined the following core targets:",
        type: "list",
        items: [
          "Real-time order request and supply chain tracking.",
          "Inventory database with categorization and stock levels.",
          "Client communication channel with status updates."
        ]
      },
      {
        title: "Logistics Search Optimization",
        content: "Synchronizing high-volume catalog search queries on slow vessel satellite internet connections was a key hurdle.",
        type: "list",
        items: [
          "Utilized debounce functions on the frontend search bar to minimize API request storms.",
          "Implemented client-side filtering and local state caching for frequently accessed supply categories."
        ]
      }
    ]
  },
  {
    slug: "tutorg",
    title: "TutorG — Full-Stack eLearning Platform",
    category: "Full Stack",
    tagline: "Full Stack Application",
    description:
      "A full-featured e-learning platform enabling course management, student enrollment, video lessons, and progress tracking with a modern, responsive interface.",
    techStack: [
      "React",
      "Node.js",
      "MongoDB",
      "Express",
      "JWT",
      "Cloudinary",
      "Socket.io"
    ],
    liveUrl: "https://tutorg.vercel.app/",
    githubUrl: "https://github.com/JoyelV/tutorG.git",
    image:
      "https://joyelvarghese.vercel.app/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Felearning.d1301a04.png&w=3840&q=75",
    featured: true,
    highlights: [
      "3 user roles (Admin, Instructor, Student)",
      "JWT authentication + OTP verification",
      "Stripe payment integration",
      "Real-time chat using Socket.io",
      "Video calling and conferencing capabilities",
      "Cloudinary media uploads",
      "MERN Stack architecture"
    ],
    caseStudy: [
      {
        title: "Course Architecture & Controller-Service-Repository Pattern",
        content: "To support high maintainability, the backend is architected using the Controller-Service-Repository pattern. Express controllers handle request parsing, services contain business logic, and repositories access MongoDB collections directly.",
        type: "diagram"
      },
      {
        title: "Role-Based Access Control (RBAC)",
        content: "The application enforces strict access controls. Access tokens are parsed on middleware checks to confirm user permissions before performing administrative operations:",
        type: "list",
        items: [
          "Admin: Overall dashboard monitoring and system configurations.",
          "Instructor: Create courses, view student logs, and upload modules.",
          "Student: Enroll in courses, join video rooms, and edit profiles."
        ]
      },
      {
        title: "Real-Time Video Calling & WebRTC",
        content: "Real-time interactive features are built with Socket.io for notifications and text logs, alongside WebRTC pathways to establish peer-to-peer video streaming connections.",
        type: "text"
      },
      {
        title: "Stripe Payment System API Design",
        content: "Securing course monetization requires validation checks during Stripe webhook triggers:",
        type: "api",
        items: [
          "POST /api/payments/checkout - Initialize Stripe checkout session",
          "POST /api/payments/webhook - Stripe payment completion signature verification"
        ]
      }
    ]
  },
  {
    slug: "moment",
    title: "Moment — E-Commerce Platform (Watch Store)",
    category: "Full Stack",
    tagline: "Full Stack Application",
    description:
      "A complete e-commerce solution with product management, shopping cart, secure checkout, and order management — built from the ground up.",
    techStack: [
      "React",
      "Node.js",
      "MongoDB",
      "Express",
      "JWT",
      "Stripe",
      "Razorpay"
    ],
    liveUrl: "https://e-commerce-zzzk.onrender.com/",
    githubUrl: "https://github.com/JoyelV/E-commerce.git",
    image:
      "https://joyelvarghese.vercel.app/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fecommerce.73c239bb.png&w=3840&q=75",
    featured: true,
    highlights: [
      "Razorpay & Stripe payment gateways",
      "Dynamic coupons & discount codes",
      "Stock inventory tracking",
      "Sales reports & charts (Recharts)",
      "Google OAuth (Passport.js) & Nodemailer OTP logins"
    ],
    caseStudy: [
      {
        title: "Razorpay Checkout & Webhook Validation",
        content: "Razorpay checkout operations require signature verification using Node's crypto library to prevent payment signature spoofing.",
        type: "api",
        items: [
          "POST /api/orders/create - Initialize Razorpay checkout order parameters",
          "POST /api/orders/verify - Validate crypto SHA256 webhook signatures"
        ]
      },
      {
        title: "Coupons, Stock, & Order Inventory Checkpoints",
        content: "To prevent double-spend issues and coupon abuse, checkout-phase stock validation is run before updating databases:",
        type: "list",
        items: [
          "Checks if product quantity exceeds order request items.",
          "Applies coupon constraints and validates expiration dates.",
          "Generates PDF invoices using easyinvoice on transaction completion."
        ]
      },
      {
        title: "Database Design Schema",
        content: "Collections are linked via Mongoose references connecting orders to client logs:",
        type: "db-diagram"
      },
      {
        title: "Sales Reporting & Metrics",
        content: "An admin console generates detailed watch sales charts using Recharts aggregates, lazy loading stats to optimize loading times.",
        type: "text"
      }
    ]
  },
  {
    slug: "doctors-appointment",
    title: "Doctors Appointment",
    category: "React",
    tagline: "React Application",
    description:
      "A clean, user-friendly doctors appointment booking system with real-time availability, appointment scheduling, and patient management.",
    techStack: ["React", "CSS", "JavaScript", "REST API"],
    liveUrl: "https://doctor-s-appointment-three.vercel.app/",
    githubUrl: "https://github.com/JoyelV/doctors-appointment",
    image:
      "https://joyelvarghese.vercel.app/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FdoctorsApp.28712c21.png&w=3840&q=75",
    featured: false,
    highlights: [
      "Dynamic doctor list specialty search",
      "Real-time calendar availability slots",
      "Patient booking profiles",
      "JWT authorization session logins"
    ],
    caseStudy: [
      {
        title: "Problem Statement",
        content: "Healthcare appointment systems are often plagued by complex schedules, leading to double bookings and patient frustration.",
        type: "text"
      },
      {
        title: "Scheduling Engine & Availability Mapping",
        content: "The calendar slots are stored in UTC format on MongoDB, parsed locally by React client engines using UTC offsets to prevent timezone scheduling errors.",
        type: "list",
        items: [
          "Doctor sets available slots.",
          "Patient selects local timezone match.",
          "Scheduler validates against double booking conflicts."
        ]
      }
    ]
  },
  {
    slug: "site-management",
    title: "Site Management Application",
    category: "Full Stack",
    tagline: "Full Stack Application",
    description:
      "A comprehensive site management tool for Al Faheem Electromech, handling project tracking, team coordination, and operational workflows.",
    techStack: ["React", "Node.js", "MongoDB", "Express", "Bootstrap"],
    liveUrl: "https://www.alfaheemelectromech.com/login",
    githubUrl: "https://github.com/JoyelV/site-management",
    image:
      "https://joyelvarghese.vercel.app/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FsiteManagement.c395ced3.png&w=3840&q=75",
    featured: false,
    highlights: [
      "Role-based dashboards (Admin, Supervisor)",
      "Project progress logs",
      "Material request queue tracking",
      "LocalStorage draft recovery"
    ],
    caseStudy: [
      {
        title: "Problem Statement",
        content: "Al Faheem Electromech faced operational challenges in monitoring project status, dispatching site engineers, and logging material logs from remote construction sites.",
        type: "text"
      },
      {
        title: "Material Request Queue & Operational Dashboards",
        content: "The dashboard splits administrative functions between logistics management and remote site progress uploads, incorporating offline localStorage caching.",
        type: "list",
        items: [
          "Supervisors log material requests on site.",
          "Admin approves or rejects dispatches.",
          "Activity reports synchronize automatically."
        ]
      }
    ]
  },
  {
    slug: "corso-training",
    title: "Corso Training Website",
    category: "Frontend",
    tagline: "Bootstrap & SASS",
    description:
      "A responsive training and course website built with Bootstrap and SASS, featuring a modern design and smooth user experience.",
    techStack: ["HTML", "CSS", "Bootstrap", "SASS", "JavaScript"],
    liveUrl: "https://corsotrainingwebsite.netlify.app/",
    githubUrl: "https://github.com/JoyelV/corso-training",
    image:
      "https://joyelvarghese.vercel.app/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fcorsotraining.7c89fbfb.png&w=3840&q=75",
    featured: false,
    highlights: [
      "Bootstrap & SASS modular files",
      "Responsive training listing grid",
      "Dynamic lead generation forms",
      "Netlify hosting integrations"
    ],
    caseStudy: [
      {
        title: "Problem Statement",
        content: "The training institute lacked a modern web presence to showcase courses, resulting in low digital enrollments and high bounce rates on mobile search links.",
        type: "text"
      },
      {
        title: "Responsive Front-End Structure",
        content: "Built modularly using custom SASS styles compiled into responsive structures matching Bootstrap grid breakpoints.",
        type: "text"
      }
    ]
  },
  {
    slug: "blog-platform",
    title: "Blog Platform",
    category: "Full Stack",
    tagline: "React & Express",
    description:
      "A modern blog platform built with React and MongoDB, featuring a custom Express API, markdown support, and a clean reading experience.",
    techStack: ["React", "Node.js", "MongoDB", "Express", "JWT", "TailwindCSS"],
    liveUrl: "https://blog-application-frontend-black-eta.vercel.app/",
    githubUrl: "https://github.com/JoyelV/Blogger-Full-Stack-Blog-CMS",
    image:
      "https://joyelvarghese.vercel.app/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FblogApp.2465548e.png&w=3840&q=75",
    featured: false,
    highlights: [
      "MERN Stack (React, Node, Express, MongoDB)",
      "Admin article publishing dashboard",
      "JWT cookie-based authentication",
      "Category filters & keyword search",
      "Safe Markdown parser integration"
    ],
    caseStudy: [
      {
        title: "CMS Architecture & Content Management",
        content: "A custom MERN admin CMS lets authors write blog posts in Markdown. The Express API serves paginated search results with keyword filters.",
        type: "text"
      },
      {
        title: "JWT Cookie Authentication Flows",
        content: "Security is maintained using JSON Web Token (JWT) credentials stored in HTTP-only browser cookies for admin routes.",
        type: "list",
        items: [
          "Secure login endpoints output cookies.",
          "Backend checks authentication on post edits.",
          "Invalid/expired cookies redirect out automatically."
        ]
      },
      {
        title: "Markdown Render & DOM Sanitization",
        content: "Incoming articles compile markdown tags into safe HTML code, validating syntax configurations before DB insertion to mitigate script injections.",
        type: "api",
        items: [
          "GET /api/posts - Fetch articles with category filters",
          "POST /api/posts/create - Author uploads blog post"
        ]
      }
    ]
  }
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
