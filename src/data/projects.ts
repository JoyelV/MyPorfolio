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
  
  // Refactored Case Study Sections
  problemStatement: string;
  businessRequirements: string[];
  architectureOverview: string;
  databaseDesign: string;
  apiDesign: string[];
  authenticationFlow: string;
  challengesFaced: string;
  engineeringDecisions: string[];
  performanceOptimizations: string[];
  securityConsiderations: string[];
  deploymentArchitecture: string;
  futureImprovements: string[];
  lessonsLearned: string;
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
    problemStatement: "Bon Marine Asia relied on manual spreadsheets and scattered emails to handle complex ship chandling operations, leading to delays, inventory mismatch, and lost tracking of maritime logistics.",
    businessRequirements: [
      "Real-time order request and supply chain tracking.",
      "Inventory database with categorization and stock levels.",
      "Client communication channel with status updates.",
      "Custom reporting dashboards for logistics management."
    ],
    architectureOverview: "Client-side dashboard application built with React and styled using TailwindCSS. Communicates with a Node.js/Express backend that manages data flows and integrates with a MongoDB cloud instance.",
    databaseDesign: "Schema structure with indexing on order status and logistics dispatch dates. Collections include `Orders`, `InventoryItems`, `Clients`, and `ActivityLogs`.",
    apiDesign: [
      "GET /api/inventory - Retrieve catalog list with search query",
      "POST /api/orders - Submit ship chandling request details",
      "PATCH /api/orders/:id/status - Logistics dispatcher updates status"
    ],
    authenticationFlow: "Session authentication with JWT token headers stored securely in client state to preserve session across dashboard actions.",
    challengesFaced: "Synchronizing high-volume catalog search queries on slow vessel satellite internet connections.",
    engineeringDecisions: [
      "Utilized debounce functions on the frontend search bar to minimize API request storms.",
      "Implemeted client-side filtering and local state caching for frequently accessed supply categories."
    ],
    performanceOptimizations: [
      "Lazy loading of image assets inside inventory grid pages.",
      "Optimized MongoDB aggregation pipelines to aggregate ship order status instantly."
    ],
    securityConsiderations: [
      "Rigid input validation schemas to prevent malicious payloads from reaching database.",
      "Strict CORS setup restricting API access to the approved client dashboards."
    ],
    deploymentArchitecture: "Vercel serverless platform hosting the React client, Node/Express backend hosted on Render, and MongoDB Atlas database cloud tier.",
    futureImprovements: [
      "Offline database support (PWA) to allow logging logistics on vessels without connection.",
      "Automated PDF quotation generator engine."
    ],
    lessonsLearned: "Designing for slow connection links is critical when building tools for the maritime logistics sector."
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
    problemStatement: "Online learning demands high engagement, smooth media streaming, and real-time support. Traditional LMS platforms are often clunky, slow, and lack interactive communication channels.",
    businessRequirements: [
      "Multi-role user authentication (Student, Instructor, Admin).",
      "Scalable video course upload and optimized streaming playback.",
      "Stripe payment integration for course monetization.",
      "Real-time video/audio calling (WebRTC) and live student chat."
    ],
    architectureOverview: "A MERN stack architecture implementing the Controller-Service-Repository pattern on the backend to enforce strict separation of concerns. Real-time updates utilize Socket.io.",
    databaseDesign: "Flexible MongoDB collections for Users (with roles), Courses (containing modules/lessons), Transactions (Stripe records), and Chats. Indexed by course category and user ID.",
    apiDesign: [
      "POST /api/auth/register - Sign up with role verification",
      "GET /api/courses/:id - Fetch full syllabus and progress state",
      "POST /api/payments/checkout - Initialize Stripe checkout session"
    ],
    authenticationFlow: "JWT access and refresh token authentication combined with OTP (One-Time Password) email checks for critical administrative actions.",
    challengesFaced: "Managing large multimedia video uploads and preventing server timeouts during concurrent student lesson updates.",
    engineeringDecisions: [
      "Offloaded video file ingestion to Cloudinary chunked upload APIs.",
      "Structured codebase using clean Repository Pattern principles to keep business logic isolated."
    ],
    performanceOptimizations: [
      "Video streaming delivery powered by Cloudinary CDN caches.",
      "Paginated loading for real-time chat history databases to minimize initial payload."
    ],
    securityConsiderations: [
      "Role-Based Access Control (RBAC) middleware validating student access rights before content delivery.",
      "Encrypted storage of sensitive transactional records."
    ],
    deploymentArchitecture: "Client is deployed on Vercel, Node/Express server runs on Render Web Services, media stored in Cloudinary, with MongoDB Atlas database cluster.",
    futureImprovements: [
      "Implement adaptive bitrate streaming (HLS/DASH).",
      "Interactive quiz systems with automated certificate generation."
    ],
    lessonsLearned: "Separation of database access using repositories results in highly testable code and smooth database schema migrations."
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
    problemStatement: "E-Commerce websites require highly responsive catalogues and fluid cart-to-checkout flows. Laggy interfaces and unsafe checkout points lead directly to cart abandonment.",
    businessRequirements: [
      "Responsive watch product catalog with search, filter, and pagination.",
      "Persistent cart, wishlists, coupon codes, and checkout mechanisms.",
      "Multi-gateway payment support (Stripe, Razorpay).",
      "Admin panel for product stock tracking, sales reporting, and order status updates."
    ],
    architectureOverview: "MERN Stack structure. Client-side state manages shopping cart and wishlist configurations, while the backend Express server handles invoice creation and secure payment verification.",
    databaseDesign: "Collections include `Users`, `Products`, `Orders`, and `Coupons`. Relational mapping via MongoDB references links transactions back to user profiles.",
    apiDesign: [
      "GET /api/products - Paginated product catalog search",
      "POST /api/orders/create - Initialize transaction request",
      "POST /api/orders/verify - Validate signature from Razorpay/Stripe webhook"
    ],
    authenticationFlow: "JWT login token along with Google OAuth 2.0 authentication via Passport.js, plus Nodemailer OTP verification for security.",
    challengesFaced: "Handling double-spend scenarios and sync issues if a product goes out of stock during active checkout session.",
    engineeringDecisions: [
      "Implemented pre-checkout inventory reserve validation locks in MongoDB.",
      "Designed dynamic sales reporting engine with chart visualisations (Recharts/Chart.js)."
    ],
    performanceOptimizations: [
      "Aggregated sales calculations run with indexing strategies.",
      "Optimized bundle size by lazy loading dashboard statistics charts."
    ],
    securityConsiderations: [
      "Secure webhook verification signatures to prevent payment spoofing.",
      "Sanitizing customer input fields to mitigate XSS scripts."
    ],
    deploymentArchitecture: "Deployed fully on Render (Frontend & Backend), utilizing environment configuration variables to manage Stripe/Razorpay private API keys.",
    futureImprovements: [
      "Incorporate ElasticSearch for millisecond catalog auto-suggest.",
      "Integrate automated shipping logistics trackers (e.g. Shippo)."
    ],
    lessonsLearned: "Implementing dual payment gateways improves checkout conversion rates across international clients."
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
    problemStatement: "Healthcare appointment systems are often plagued by complex schedules, leading to double bookings and patient frustration.",
    businessRequirements: [
      "Clean visualization of doctor lists filtered by medical specialty.",
      "Dynamic availability slots matching doctor working hours.",
      "Patient booking workflows with email validation.",
      "Doctor dashboard to review and manage booked appointments."
    ],
    architectureOverview: "Responsive React client-side application. Consumes RESTful APIs to sync schedule states and handle doctor appointments.",
    databaseDesign: "Collections include `Doctors`, `Patients`, `Appointments`, and `Schedules`.",
    apiDesign: [
      "GET /api/doctors - List doctors with specialties",
      "GET /api/appointments/available - Check available time slots",
      "POST /api/appointments/book - Book patient appointment slot"
    ],
    authenticationFlow: "JWT session tokens for patients and medical staff dashboards.",
    challengesFaced: "Handling time zone shifts dynamically when scheduling appointments between doctors and global patients.",
    engineeringDecisions: [
      "Stored all availability configurations in UTC on database.",
      "Utilized client-side rendering to parse and match slots to local browser timezone."
    ],
    performanceOptimizations: [
      "Optimized rendering lifecycle of time-slot selector grids to prevent React component re-render loops.",
      "Cached static list of medical specialties locally."
    ],
    securityConsiderations: [
      "Restricted medical record queries to authenticated patient profiles.",
      "Input filters blocking injection on scheduling notes."
    ],
    deploymentArchitecture: "Hosted on Vercel with server endpoints routed through serverless infrastructure.",
    futureImprovements: [
      "Integrated virtual telehealth video rooms.",
      "SMS alerts for appointment confirmations."
    ],
    lessonsLearned: "Time zone parsing is a complex challenge; standardization in UTC is the only reliable solution."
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
    problemStatement: "Al Faheem Electromech faced operational challenges in monitoring project status, dispatching site engineers, and logging material logs from remote construction sites.",
    businessRequirements: [
      "Role-based dashboards for site workers, managers, and administrative admins.",
      "Project dispatch logs with photo and progress descriptions.",
      "Material inventory request queue.",
      "Automated notification triggers for project milestone dates."
    ],
    architectureOverview: "MERN Stack application with Bootstrap-based layouts configured for visual clarity on rugged, small-screen devices used on sites.",
    databaseDesign: "Flexible schemas for `Projects`, `StaffAssignments`, `MaterialRequests`, and `ProgressLogs`.",
    apiDesign: [
      "GET /api/projects/:id/progress - Fetch logs and reports",
      "POST /api/material-requests - Submit items needed for dispatch",
      "PATCH /api/projects/:id/assign - Assign supervisor role"
    ],
    authenticationFlow: "JWT verification on REST APIs. Middleware checks role status (Admin vs Supervisor) before updating logistics logs.",
    challengesFaced: "Site workers lost internet connection frequently, leading to data loss when submitting progress reports.",
    engineeringDecisions: [
      "Implemented localStorage draft persistence to prevent page refreshes from clearing active reports.",
      "Configured Bootstrap layout structures for mobile-first accessibility."
    ],
    performanceOptimizations: [
      "Asset payload reduction (compressing site log photos before transit).",
      "Database indexes configured for quick updates."
    ],
    securityConsiderations: [
      "Role-Based Access Control restricting edit privileges to assigned project managers.",
      "SSL transmission enforcement."
    ],
    deploymentArchitecture: "Hosted on custom VPS server configuring Nginx proxy links, database on MongoDB cloud layer.",
    futureImprovements: [
      "Full offline sync capability with IndexedDB.",
      "GPS tracking integrations for site engineer check-ins."
    ],
    lessonsLearned: "Mobile UX optimization is key for enterprise tools designed to be used in field environments."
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
    problemStatement: "The training institute lacked a modern web presence to showcase courses, resulting in low digital enrollments and high bounce rates on mobile search links.",
    businessRequirements: [
      "Clean presentation layout for training syllabus and student reviews.",
      "Responsive visual structures rendering perfectly on all device widths.",
      "Dynamic contact forms to generate marketing leads.",
      "Optimized loading speed to capture search engine optimization (SEO) traffic."
    ],
    architectureOverview: "Static frontend project designed utilizing modern semantic HTML5 structure, styled with Bootstrap grids and custom SASS variables.",
    databaseDesign: "No database. Form entries trigger integration hooks to dispatch leads.",
    apiDesign: [
      "POST /api/leads - Integrates with third-party form handler tools"
    ],
    authenticationFlow: "No authentication needed for public listing pages.",
    challengesFaced: "Ensuring complex SASS nesting compiled into lightweight, non-blocking CSS bundles.",
    engineeringDecisions: [
      "Structured SASS modular folders (mixins, variables, layout components).",
      "Used clean semantic tag elements to support screen readers."
    ],
    performanceOptimizations: [
      "SASS compilation processes optimized to output minified CSS production code.",
      "Images compiled to WebP with width-responsive placeholders."
    ],
    securityConsiderations: [
      "Form validation checks preventing injection payloads.",
      "Content Security Policy configured."
    ],
    deploymentArchitecture: "Deployed on Netlify globally, utilizing automated build hooks linked to the main GitHub repository.",
    futureImprovements: [
      "Interactive course finder search tools.",
      "Automated chat agent to guide students."
    ],
    lessonsLearned: "SASS structure and modular design files drastically simplify long-term UI maintenance."
  },
  {
    slug: "blog-platform",
    title: "Blog Platform",
    category: "Full Stack",
    tagline: "NextJS & MongoDB",
    description:
      "A modern blog platform built with Next.js and MongoDB, featuring server-side rendering, markdown support, and a clean reading experience.",
    techStack: ["Next.js", "MongoDB", "TailwindCSS", "Vercel", "NextAuth.js"],
    liveUrl: "https://blog-application-frontend-black-eta.vercel.app/",
    githubUrl: "https://github.com/JoyelV/Blogger-Full-Stack-Blog-CMS",
    image:
      "https://joyelvarghese.vercel.app/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FblogApp.2465548e.png&w=3840&q=75",
    featured: false,
    problemStatement: "Standard CMS platforms are slow, heavily bloated, and fail to provide the high SEO scores and performance required for content-heavy modern blogs.",
    businessRequirements: [
      "Fast, SEO-optimized blog posts using Server-Side Rendering (SSR).",
      "Secure administrative editor dashboard to write blogs in Markdown format.",
      "Instant loading times, search, and category filters.",
      "Social sharing tags (OpenGraph, Twitter Cards) configured dynamically."
    ],
    architectureOverview: "Next.js application utilizing React Server Components (RSC) and serverless route functions connecting directly to a MongoDB Atlas cluster.",
    databaseDesign: "Collections include `Users` (Authors), `Posts` (Blog posts), `Comments`, and `Categories`.",
    apiDesign: [
      "GET /api/posts - Retrieve posts with paginated categories",
      "POST /api/posts/create - Author uploads Markdown article",
      "POST /api/posts/:id/comments - Post comment verification"
    ],
    authenticationFlow: "NextAuth.js authentication system using secure HTTP-only session cookies.",
    challengesFaced: "Ensuring Markdown syntax was sanitized and parsed into beautiful layouts without introducing XSS vulnerabilities.",
    engineeringDecisions: [
      "Used safe HTML parser packages alongside sanitization libraries.",
      "Implemented Next.js dynamic routing to generate instant static pages."
    ],
    performanceOptimizations: [
      "Image optimizations via `next/image` providing automatic resizing.",
      "Server-side pre-fetching of static data paths."
    ],
    securityConsiderations: [
      "Strict input sanitization of editor markdown logs.",
      "Secure administrative dashboard authorization checks."
    ],
    deploymentArchitecture: "Hosted on Vercel's global CDN network, leveraging serverless computing nodes for dynamic routing queries.",
    futureImprovements: [
      "Add RSS Feed output for auto-indexing.",
      "Implement multi-author access roles."
    ],
    lessonsLearned: "Next.js combined with NextAuth provides a fast, developer-friendly stack for secure web publishing."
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
