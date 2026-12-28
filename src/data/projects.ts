export interface ProjectTag {
  name: string;
  color: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption?: string;
}

export interface Project {
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  gallery?: ProjectScreenshot[];
  tags: ProjectTag[];
  technologies: string[];
  mainFeatures: string[];
  challenges: string[];
  futurePlans: string[];
  liveLink?: string;
  clientRepo: string;
  serverRepo?: string;
  clientLabel?: string;
  serverLabel?: string;
}

export const projects: Project[] = [
  {
    slug: "pl-tutor",
    title: "PL Academy (PL-Tutor)",
    shortDescription:
      "An open-source evening classroom platform with 20 structured courses, interactive roadmaps, distraction-free workspaces, 90%-gated quizzes, Professor Tou AI mentoring, and verifiable PDF certificates.",
    fullDescription:
      "PL Academy (PL-Tutor) is a full-stack open-source evening classroom built with Next.js App Router, TypeScript, PostgreSQL, and Drizzle ORM. Designed around calm, deliberate skill mastery, it features 20 version-controlled JSON courses across engineering, AI, data, business, languages, and visual arts, animated roadmap.sh-style curriculum spines, a 3-course active focus cap, and 9:00 PM local-time evening class unlocks with two rest days. The platform ships a distraction-free learning workspace with custom YouTube controls, 90%-gated timed module quizzes, focus/copy integrity guards, lazy-loaded course plugins (Monaco, Excalidraw, DSA Visualizer, LeetCode, FDE Roleplay), Professor Tou text and Gemini Live voice mentoring via Vercel AI SDK, a daily RSS news wire, a unified blog, an Admin Control Room, and QR/SHA-256 verifiable PDF certificates.",
    image: "/projects/pl-tutor.jpg",
    gallery: [
      {
        src: "/projects/pl-tutor-catalog.jpg",
        alt: "PL Academy study rhythm overview and open course catalog",
        caption: "4-Step Study Rhythm & Open Course Catalog",
      },
      {
        src: "/projects/pl-tutor-roadmap.jpg",
        alt: "PL Academy interactive curriculum roadmap spine",
        caption: "Interactive Curriculum Roadmap (/roadmap/[slug])",
      },
      {
        src: "/projects/pl-tutor-news.jpg",
        alt: "PL Academy Daily News wire page",
        caption: "Daily RSS News Briefing (/news)",
      },
    ],
    tags: [
      {
        name: "Next.js",
        color: "bg-black text-white border-black",
      },
      {
        name: "TypeScript",
        color: "bg-blue-100 text-blue-700 border-blue-300",
      },
      {
        name: "PostgreSQL",
        color: "bg-indigo-100 text-indigo-700 border-indigo-300",
      },
      {
        name: "AI SDK",
        color: "bg-purple-100 text-purple-700 border-purple-300",
      },
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Drizzle ORM",
      "Neon PostgreSQL",
      "Better Auth",
      "Vercel AI SDK",
      "Gemini Live",
      "Inngest",
      "Resend",
      "@react-pdf/renderer",
      "Tailwind CSS",
    ],
    mainFeatures: [
      "20 structured open-source courses (165 modules, 665 classes, 1,268 video hours) validated against JSON schemas.",
      "Animated roadmap.sh-inspired vertical curriculum spines at /roadmap/[slug] with dual-track branching.",
      "3-course active focus cap, 9:00 PM local evening drip pacing, two weekly rest days, and 20-Gem early unlock vault.",
      "Distraction-free classroom workspace with custom player controls, Obsidian resume overlays, and curated readings.",
      "90%-gated timed 20-question module quizzes with server-stripped answers and GlobalIntegrityGuard copy/focus deterrence.",
      "Professor Tou AI mentor supporting multi-provider text chat and Gemini Multimodal Live voice mock interviews with client-side BYOK.",
      "On-the-fly borderless PDF certificates (@react-pdf/renderer) with QR codes, SHA-256 hashes, Open Badges 3.0, and /verify lookup.",
      "Lazy-loaded CoursePluginDefinition registry enabling opt-in Monaco, Excalidraw, DSA Visualizer, LeetCode, and FDE Roleplay tools.",
      "Attendance heatmap & Gem ledger (/analytics), daily RSS news wire (/news), unified blog (/blog), and Admin Control Room (/admin).",
    ],
    challenges: [
      "Designing idempotent JSON curriculum validation and PostgreSQL seeding across 20 courses, 165 modules, and 3,569 videos.",
      "Implementing timezone-aware 9:00 PM evening drip unlocks, rest-day scheduling, and 3-course active enrollment focus caps.",
      "Enforcing server-stripped quiz answers and focus/copy integrity guards while allowlisting notes, readings, and code sandboxes.",
      "Lazy-loading heavy interactive workspace plugins (Monaco, Excalidraw, DSA Visualizer) via next/dynamic without slowing classroom loads.",
      "Building Professor Tou across Gemini, OpenAI, and Anthropic with Vercel AI SDK plus Gemini Live voice interviews using client-only BYOK headers.",
      "Generating borderless cotton-paper PDF certificates with embedded QR verification, SHA-256 hashing, and Open Badges 3.0 assertions.",
    ],
    futurePlans: [
      "Complete human teacher review across all 165 module quizzes.",
      "Expand open-source community contributions for multilingual lecture sets, curated readings, and new courses.",
      "Add additional opt-in workspace plugins through the typed CoursePluginDefinition registry.",
      "Enhance automated nightly video health checks and curriculum quality workflows.",
    ],
    liveLink: "https://pl-tutor.vercel.app/",
    clientRepo: "https://github.com/raselahmed2023/PL-Tutor",
    clientLabel: "GitHub Code",
  },
  {
    slug: "boilerplate",
    title: "Boilerplate",
    shortDescription:
      "A bilingual (English & Bangla) interactive programming platform with 24 real-world projects, 450+ lessons, 260+ live in-browser code examples, quizzes, and viva preparation.",
    fullDescription:
      "Boilerplate is an interactive programming platform and open-source guide built as plain files with a custom Node.js static builder and deployed on Vercel alongside a GitHub Pages guide. Designed to teach coding by building 24 real projects—from HTML, CSS, JavaScript, and TypeScript to Node.js, Express, GraphQL, PostgreSQL, Drizzle, Prisma, MongoDB, Docker, Python, FastAPI, NumPy, pandas, Power BI, RAG, Go, Rust, and Rattle—every lesson is offered in English and Bangla. Learners can edit and run over 260 examples directly in the browser via Pyodide (Python), PGlite (PostgreSQL), and GraphQL.js (plus official Go and Rust Playgrounds), test their understanding with quizzes and viva questions, watch embedded English videos, and explore math resources and engineering blog articles.",
    image: "/projects/boilerplate.png",
    gallery: [
      {
        src: "/projects/boilerplate-lesson.png",
        alt: "Boilerplate PostgreSQL lesson with embedded videos and live SQL editor",
        caption: "Read a Lesson with Embedded Videos & Live Editor",
      },
      {
        src: "/projects/boilerplate-editor.png",
        alt: "Boilerplate interactive in-browser SQL editor running PGlite queries",
        caption: "Run Code in Browser (PGlite / Pyodide / GraphQL.js)",
      },
      {
        src: "/projects/boilerplate-quiz.png",
        alt: "Boilerplate interactive JavaScript quiz with instant feedback",
        caption: "Interactive Quizzes with Instant Explanations",
      },
      {
        src: "/projects/boilerplate-viva.png",
        alt: "Boilerplate JavaScript viva preparation questions",
        caption: "Viva Interview Preparation Questions",
      },
    ],
    tags: [
      {
        name: "TypeScript",
        color: "bg-blue-100 text-blue-700 border-blue-300",
      },
      {
        name: "Node.js",
        color: "bg-green-100 text-green-700 border-green-300",
      },
      {
        name: "Python & AI",
        color: "bg-purple-100 text-purple-700 border-purple-300",
      },
      {
        name: "PostgreSQL",
        color: "bg-indigo-100 text-indigo-700 border-indigo-300",
      },
    ],
    technologies: [
      "Node.js",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Python",
      "PostgreSQL",
      "Pyodide",
      "PGlite",
      "GraphQL.js",
      "Drizzle ORM",
      "Prisma",
      "MongoDB",
      "FastAPI",
      "Docker",
    ],
    mainFeatures: [
      "24 real-world projects covering web basics, APIs, databases, Docker, Python, Data/AI, Go, and Rust.",
      "450+ bilingual lessons (English & Bangla) organized across beginner, intermediate, and advanced levels.",
      "260+ editable in-browser code examples powered by Pyodide, PGlite, GraphQL.js, and Go/Rust Playgrounds.",
      "Three quiz questions and two viva interview questions per lesson with detailed explanations.",
      "Embedded English tutorial videos and curated math links for data science and AI.",
      "Custom Node.js static site generator paired with a searchable GitHub Pages documentation guide.",
    ],
    challenges: [
      "Running Python, PostgreSQL, and GraphQL directly in the browser without backend state using Pyodide, PGlite, and GraphQL.js.",
      "Building a zero-framework Node.js site builder for 450+ bilingual lessons, interactive examples, quizzes, and viva questions.",
      "Verifying English/Bangla lesson parity, executable editor examples, and video/link health with automated checks.",
      "Connecting browser playgrounds cleanly to official Go and Rust Playgrounds alongside client-side runtimes.",
    ],
    futurePlans: [
      "Expand bilingual tutorials and interactive code examples across advanced backend, data, and AI modules.",
      "Publish additional tool comparison and technical interview articles in the engineering blog.",
      "Continue automating dead-link detection and cross-language documentation synchronization.",
    ],
    liveLink: "https://boilerplate-tutorials.vercel.app/",
    clientRepo: "https://github.com/raselahmed2023/Boilerplate",
    clientLabel: "GitHub Code",
  },
  {
  slug: "agrinova",

  title: "AgriNova",

  shortDescription:
    "A smart agriculture and digital farming platform that helps farmers manage farms, access AI-powered tools, sell agricultural products, connect with experts, explore investment opportunities, and make data-driven farming decisions.",

  fullDescription:
    "AgriNova is a full-stack smart agriculture and digital farming platform designed to bring essential farming services into one centralized system. Farmers can manage farms, access AI-powered disease detection and smart farming recommendations, use an AI farming assistant, participate in the agricultural community, sell products through the marketplace, manage seller orders, monitor finance and weather information, seek agricultural investment, and book consultations with verified experts. The platform also includes dedicated role-based dashboards for Farmers, Experts, and Admins, secure authentication, blog management, notifications, B2B support, investment management, and responsive user interfaces.",

  image: "/projects/agrinova.jpg",

  tags: [
    {
      name: "Next.js",
      color: "bg-black text-white border-black",
    },
    {
      name: "TypeScript",
      color: "bg-blue-100 text-blue-700 border-blue-300",
    },
    {
      name: "AI Integration",
      color: "bg-purple-100 text-purple-700 border-purple-300",
    },
    {
      name: "MongoDB",
      color: "bg-green-100 text-green-700 border-green-300",
    },
  ],

  technologies: [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Mongoose",
    "REST API",
    "Better Auth",
    "JWT Authentication",
    "Gemini AI",
    "ImgBB",
    "Lucide React",
    "React Icons",
  ],

  mainFeatures: [
    "Role-based dashboards for Farmers, Experts, and Admins.",
    "AI-powered crop disease detection and smart farming recommendations.",
    "Interactive AI farming assistant for agricultural guidance.",
    "Farm management with location and farming activity information.",
    "Agricultural marketplace with product listing, selling, and seller order management.",
    "Farmer and expert community with posts, images, videos, likes, comments, and replies.",
    "Expert consultation system with expert profiles, availability schedules, and booking.",
    "Agricultural investment system with investment opportunities, comments, and view tracking.",
    "Expert-managed agricultural blog with articles, author profiles, comments, and views.",
    "Weather, finance, notifications, B2B support, and farmer investment features.",
  ],

  challenges: [
    "Implementing secure role-based access for Farmer, Expert, and Admin dashboards.",
    "Integrating multiple AI-powered farming features into the farmer dashboard.",
    "Building a community system with posts, media uploads, likes, comments, and profile synchronization.",
    "Keeping user and expert profile pictures synchronized across the navbar, dashboard, community, blog, and expert sections.",
    "Handling authentication issues, expired tokens, and 401 API errors.",
    "Managing marketplace flows so sellers see only their own products and seller orders.",
    "Merging frontend and backend changes while resolving TypeScript, API, and Git conflicts.",
    "Building reusable components while maintaining consistent responsive design across a large application.",
  ],

  futurePlans: [
    "Add more advanced AI-based crop diagnosis and recommendation models.",
    "Integrate real-time IoT and smart farming sensor data.",
    "Improve weather forecasting and location-based farming recommendations.",
    "Add advanced analytics for farm productivity, finance, and crop performance.",
    "Expand the expert consultation system with ratings and consultation history.",
    "Introduce real-time notifications and communication between farmers and experts.",
    "Expand B2B agricultural supply-chain and logistics capabilities.",
    "Improve marketplace recommendations using farmer activity and purchase history.",
  ],

  liveLink:
    "https://agrinova-client-theta.vercel.app/",

  clientRepo:
    "https://github.com/raselahmed2023/agrinova-client",

  serverRepo:
    "https://github.com/raselahmed2023/agrinova-server",

  clientLabel: "Client Code",

  serverLabel: "Server Code",
},
  {
    slug: "tripmind",
    title: "TripMind",
    shortDescription:
      "An AI-powered travel planning platform that creates personalized itineraries based on destination, budget, interests, and travel preferences.",
    fullDescription:
      "TripMind is a full-stack agentic AI travel planning application. It allows users to generate personalized travel plans based on their destination, travel dates, budget, interests, and preferences. The application uses Gemini as the primary AI provider and Groq as a fallback provider. It also includes authentication, saved destinations, trip history, administrative features, secure API architecture, and a responsive user interface.",
    image: "/projects/tripmind.jpg",
    tags: [
      {
        name: "Next.js",
        color: "bg-black text-white border-black",
      },
      {
        name: "TypeScript",
        color: "bg-blue-100 text-blue-700 border-blue-300",
      },
      {
        name: "Gemini AI",
        color: "bg-purple-100 text-purple-700 border-purple-300",
      },
      {
        name: "MongoDB",
        color: "bg-green-100 text-green-700 border-green-300",
      },
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "TanStack Query",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT Authentication",
      "Gemini AI",
      "Groq AI",
    ],
    mainFeatures: [
      "AI-generated personalized travel itineraries.",
      "Gemini AI with Groq fallback integration.",
      "Secure email and password authentication.",
      "User and administrator role management.",
      "Saved destinations and trip history.",
      "Responsive dashboard and destination pages.",
    ],
    challenges: [
      "Creating structured travel plans from AI-generated responses.",
      "Implementing automatic fallback between multiple AI providers.",
      "Managing authentication using access and refresh tokens.",
      "Connecting separate frontend and backend applications.",
    ],
    futurePlans: [
      "Add real-time flight and hotel information.",
      "Introduce interactive maps and route visualization.",
      "Add collaborative trip planning.",
      "Improve AI recommendations using user history.",
    ],
    liveLink: "https://tripmind-client.vercel.app/",
    clientRepo:
      "https://github.com/raselahmed2023/Tripmind-Client",
    serverRepo:
      "https://github.com/raselahmed2023/Tripmind",
    clientLabel: "Client Code",
    serverLabel: "Server Code",
  },

  {
    slug: "rentora",
    title: "Rentora",
    shortDescription:
      "A modern property rental and management platform for discovering, listing, and managing rental properties.",
    fullDescription:
      "Rentora is a full-stack property rental application where users can explore available properties and view detailed property information. Property owners can create and manage rental listings through a dedicated interface. The application uses a separate frontend and backend architecture and includes authentication, property management, responsive pages, filtering, and secure API communication.",
    image: "/projects/rentora.jpg",
    tags: [
      {
        name: "Next.js",
        color: "bg-black text-white border-black",
      },
      {
        name: "Express",
        color: "bg-gray-100 text-gray-700 border-gray-300",
      },
      {
        name: "MongoDB",
        color: "bg-green-100 text-green-700 border-green-300",
      },
      {
        name: "TypeScript",
        color: "bg-blue-100 text-blue-700 border-blue-300",
      },
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Better Auth",
      "REST API",
    ],
    mainFeatures: [
      "Browse available rental properties.",
      "View detailed property information.",
      "Create and manage property listings.",
      "Secure user authentication.",
      "Property filtering and searching.",
      "Responsive interface for all devices.",
    ],
    challenges: [
      "Connecting separate frontend and backend deployments.",
      "Managing property information and image data.",
      "Implementing protected property-management routes.",
      "Building responsive property listing cards.",
    ],
    futurePlans: [
      "Add property booking and rent-payment functionality.",
      "Introduce map-based property searching.",
      "Add landlord and tenant messaging.",
      "Add property ratings and reviews.",
    ],
    liveLink: "https://rentora-woad.vercel.app/",
    clientRepo: "https://github.com/raselahmed2023/Rentora",
    serverRepo:
      "https://github.com/raselahmed2023/rentora-backend",
    clientLabel: "Frontend Code",
    serverLabel: "Backend Code",
  },

  {
    slug: "life-link",
    title: "LifeLink",
    shortDescription:
      "A blood donor discovery platform that helps users search for compatible donors and access important donor information.",
    fullDescription:
      "LifeLink is a responsive blood donor discovery application designed to connect people who need blood with available donors. Users can browse donor information, filter donors by blood group, review donor details, and use contact-request features. The project focuses on creating an accessible and easy-to-use interface for an important social purpose.",
    image: "/projects/life-link.jpg",
    tags: [
      {
        name: "Next.js",
        color: "bg-black text-white border-black",
      },
      {
        name: "React",
        color: "bg-cyan-100 text-cyan-700 border-cyan-300",
      },
      {
        name: "Tailwind",
        color: "bg-sky-100 text-sky-700 border-sky-300",
      },
      {
        name: "TypeScript",
        color: "bg-blue-100 text-blue-700 border-blue-300",
      },
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Responsive Design",
    ],
    mainFeatures: [
      "Browse registered blood donors.",
      "Filter donors by blood group.",
      "View individual donor information.",
      "Contact-request interface.",
      "Responsive design for mobile and desktop.",
    ],
    challenges: [
      "Creating a clear donor-searching experience.",
      "Presenting important donor information safely.",
      "Building responsive donor cards.",
      "Designing an accessible interface for urgent use.",
    ],
    futurePlans: [
      "Add secure donor registration and authentication.",
      "Add location-based donor searching.",
      "Introduce emergency blood-request notifications.",
      "Add a backend database and verification process.",
    ],
    liveLink: "https://life-link-cyan-two.vercel.app/",
    clientRepo:
      "https://github.com/raselahmed2023/Life-Link",
    clientLabel: "GitHub Code",
  },

  {
    slug: "resell-hub",
    title: "ReSell Hub",
    shortDescription:
      "A full-stack second-hand marketplace with buyer, seller, and administrator dashboards.",
    fullDescription:
      "ReSell Hub is a complete second-hand marketplace where users can buy and sell pre-owned products. Sellers can publish products, buyers can browse products, add products to a wishlist, and place orders. Administrators can review listings and manage marketplace activities.",
    image: "/projects/resell-hub.jpg",
    tags: [
      {
        name: "Next.js",
        color: "bg-black text-white border-black",
      },
      {
        name: "MongoDB",
        color: "bg-green-100 text-green-700 border-green-300",
      },
      {
        name: "Stripe",
        color: "bg-indigo-100 text-indigo-700 border-indigo-300",
      },
      {
        name: "Better Auth",
        color: "bg-orange-100 text-orange-700 border-orange-300",
      },
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "MongoDB",
      "Better Auth",
      "Stripe",
      "Tailwind CSS",
    ],
    mainFeatures: [
      "Buyer, seller, and administrator dashboards.",
      "Second-hand product listing and browsing.",
      "Wishlist and order management.",
      "Product approval workflow.",
      "Stripe payment integration.",
    ],
    challenges: [
      "Implementing role-based permissions.",
      "Managing product approval and order status.",
      "Integrating Stripe checkout.",
      "Creating multiple responsive dashboards.",
    ],
    futurePlans: [
      "Add buyer and seller messaging.",
      "Introduce product reviews and ratings.",
      "Add advanced product recommendations.",
      "Improve administrator analytics.",
    ],
    liveLink: "https://resell-hub-rho.vercel.app/",
    clientRepo:
      "https://github.com/raselahmed2023/resellHub",
    clientLabel: "Client Code",
  },

  {
    slug: "sportnest",
    title: "SportNest",
    shortDescription:
      "A sports facility booking platform where users can browse and reserve available sports facilities.",
    fullDescription:
      "SportNest is a full-stack sports facility booking platform. Users can explore available venues, review facility information, and place bookings. Facility owners can manage listings and reservations using role-based dashboards.",
    image: "/projects/sportnest.jpg",
    tags: [
      {
        name: "Next.js",
        color: "bg-black text-white border-black",
      },
      {
        name: "MongoDB",
        color: "bg-green-100 text-green-700 border-green-300",
      },
      {
        name: "Express",
        color: "bg-gray-100 text-gray-700 border-gray-300",
      },
      {
        name: "Better Auth",
        color: "bg-orange-100 text-orange-700 border-orange-300",
      },
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Express.js",
      "MongoDB",
      "Better Auth",
      "Tailwind CSS",
    ],
    mainFeatures: [
      "Browse sports facilities.",
      "Facility booking management.",
      "Owner and user dashboards.",
      "Protected application routes.",
      "Responsive booking interface.",
    ],
    challenges: [
      "Preventing booking conflicts.",
      "Managing multiple user roles.",
      "Connecting the frontend with the API.",
      "Handling protected routes.",
    ],
    futurePlans: [
      "Add booking payments.",
      "Introduce booking cancellation.",
      "Add facility ratings and reviews.",
      "Add map-based facility searching.",
    ],
    liveLink: "https://sports-nest-gules.vercel.app/",
    clientRepo:
      "https://github.com/raselahmed2023/sports-nest",
    clientLabel: "Client Code",
  },

  {
    slug: "online-book-borrowing-platform",
    title: "Online Book Borrowing Platform",
    shortDescription:
      "A modern platform where users can discover, explore, and borrow books.",
    fullDescription:
      "The Online Book Borrowing Platform allows users to discover books, browse categories, view book information, and borrow available books. Users can sign in with Google or email and manage borrowed books through a personal dashboard.",
    image: "/projects/book-platform.jpg",
    tags: [
      {
        name: "Next.js",
        color: "bg-black text-white border-black",
      },
      {
        name: "MongoDB",
        color: "bg-green-100 text-green-700 border-green-300",
      },
      {
        name: "Tailwind",
        color: "bg-cyan-100 text-cyan-700 border-cyan-300",
      },
      {
        name: "Better Auth",
        color: "bg-orange-100 text-orange-700 border-orange-300",
      },
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "MongoDB",
      "Better Auth",
      "Google OAuth",
      "Tailwind CSS",
    ],
    mainFeatures: [
      "Email and Google authentication.",
      "Browse books by category.",
      "Borrow available books.",
      "Track borrowed books.",
      "Responsive personal dashboard.",
    ],
    challenges: [
      "Implementing Google authentication.",
      "Managing book availability.",
      "Protecting dashboard routes.",
      "Handling borrowing records.",
    ],
    futurePlans: [
      "Add book-return reminders.",
      "Introduce book reviews.",
      "Add advanced book filtering.",
      "Create an administrator dashboard.",
    ],
    liveLink:
      "https://online-book-borrowing-platform-mocha.vercel.app/",
    clientRepo:
      "https://github.com/raselahmed2023/Online_Book_Borrowing_Platform",
    clientLabel: "Client Code",
  },

  {
    slug: "digitools",
    title: "DigiTools",
    shortDescription:
      "A digital productivity tools marketplace with product browsing and cart management.",
    fullDescription:
      "DigiTools is a responsive digital productivity marketplace. Users can browse available tools, review product information, manage products in a cart, and explore trial options.",
    image: "/projects/digitools.jpg",
    tags: [
      {
        name: "React",
        color: "bg-blue-100 text-blue-700 border-blue-300",
      },
      {
        name: "Tailwind",
        color: "bg-cyan-100 text-cyan-700 border-cyan-300",
      },
      {
        name: "DaisyUI",
        color: "bg-purple-100 text-purple-700 border-purple-300",
      },
      {
        name: "JavaScript",
        color: "bg-yellow-100 text-yellow-700 border-yellow-300",
      },
    ],
    technologies: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "DaisyUI",
      "React Router",
      "Local Storage",
    ],
    mainFeatures: [
      "Browse digital products.",
      "View product information.",
      "Cart management.",
      "Trial-product options.",
      "Responsive interface.",
    ],
    challenges: [
      "Creating reusable product components.",
      "Managing cart state.",
      "Building responsive product cards.",
      "Persisting selected products.",
    ],
    futurePlans: [
      "Add user authentication.",
      "Connect a real database.",
      "Add online payments.",
      "Introduce product reviews.",
    ],
    liveLink: "https://digitools-react.netlify.app/",
    clientRepo:
      "https://github.com/raselahmed2023/digiTools",
    clientLabel: "Client Code",
  },

  {
    slug: "keenkeeper",
    title: "KeenKeeper",
    shortDescription:
      "A friendship-management dashboard with check-ins, timelines, and visual activity tracking.",
    fullDescription:
      "KeenKeeper is a friendship-management dashboard that helps users stay connected with important people. Users can add friends, record communication, create check-ins, and view relationship activities through timelines and charts.",
    image: "/projects/keenkeeper.jpg",
    tags: [
      {
        name: "Next.js",
        color: "bg-black text-white border-black",
      },
      {
        name: "Tailwind",
        color: "bg-cyan-100 text-cyan-700 border-cyan-300",
      },
      {
        name: "Recharts",
        color: "bg-pink-100 text-pink-700 border-pink-300",
      },
      {
        name: "React",
        color: "bg-blue-100 text-blue-700 border-blue-300",
      },
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Recharts",
      "Local Storage",
    ],
    mainFeatures: [
      "Friendship activity tracking.",
      "Quick friend check-ins.",
      "Interactive relationship timeline.",
      "Recharts data visualization.",
      "Responsive dashboard.",
    ],
    challenges: [
      "Designing meaningful dashboard statistics.",
      "Displaying relationship data through charts.",
      "Managing activity records.",
      "Making dashboard widgets responsive.",
    ],
    futurePlans: [
      "Add automatic reminders.",
      "Add cloud data synchronization.",
      "Introduce user authentication.",
      "Add calendar integration.",
    ],
    liveLink:
      "https://kin-keeper-seven-self.vercel.app/",
    clientRepo:
      "https://github.com/raselahmed2023/ken-keeper",
    clientLabel: "Client Code",
  },

  {
    slug: "job-application-tracker",
    title: "Job Application Tracker",
    shortDescription:
      "An interactive dashboard for organizing and tracking job applications.",
    fullDescription:
      "The Job Application Tracker helps job seekers organize applications in one place. Users can add applications, update statuses, filter records, and monitor statistics such as interviews and rejections.",
    image: "/projects/job-tracker.jpg",
    tags: [
      {
        name: "JavaScript",
        color: "bg-yellow-100 text-yellow-700 border-yellow-300",
      },
      {
        name: "HTML5",
        color: "bg-orange-100 text-orange-700 border-orange-300",
      },
      {
        name: "CSS3",
        color: "bg-blue-100 text-blue-700 border-blue-300",
      },
    ],
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "DOM Manipulation",
      "Local Storage",
    ],
    mainFeatures: [
      "Add and manage job applications.",
      "Update application status.",
      "Filter applications.",
      "Dashboard statistics.",
      "Local Storage persistence.",
    ],
    challenges: [
      "Managing application data.",
      "Updating statistics dynamically.",
      "Implementing status filters.",
      "Persisting application information.",
    ],
    futurePlans: [
      "Add user authentication.",
      "Add application reminders.",
      "Add performance charts.",
      "Allow CSV data export.",
    ],
    liveLink:
      "https://statuesque-salmiakki-676652.netlify.app/",
    clientRepo:
      "https://github.com/raselahmed2023/job-tracker",
    clientLabel: "Client Code",
  },

  {
    slug: "cinetrack",
    title: "CineTrack",
    shortDescription:
      "A responsive movie watchlist for managing watched and unwatched movies.",
    fullDescription:
      "CineTrack is a responsive movie watchlist built with React and Vite. Users can add movies, search and filter their collection, update watched status, remove movies, and preserve data using Local Storage.",
    image: "/projects/cinetrack.jpg",
    tags: [
      {
        name: "React",
        color: "bg-blue-100 text-blue-700 border-blue-300",
      },
      {
        name: "Vite",
        color: "bg-purple-100 text-purple-700 border-purple-300",
      },
      {
        name: "Tailwind",
        color: "bg-cyan-100 text-cyan-700 border-cyan-300",
      },
      {
        name: "LocalStorage",
        color: "bg-green-100 text-green-700 border-green-300",
      },
    ],
    technologies: [
      "React",
      "Vite",
      "JavaScript",
      "Tailwind CSS",
      "Local Storage",
    ],
    mainFeatures: [
      "Add movies to a personal watchlist.",
      "Search and filter movies.",
      "Toggle watched status.",
      "Delete and reset movies.",
      "Local Storage persistence.",
    ],
    challenges: [
      "Managing multiple movie states.",
      "Synchronizing Local Storage.",
      "Implementing search and filters.",
      "Building a responsive interface.",
    ],
    futurePlans: [
      "Connect to a movie API.",
      "Add movie ratings and trailers.",
      "Add cloud synchronization.",
      "Create custom collections.",
    ],
    liveLink: "https://cine-track-nine.vercel.app/",
    clientRepo:
      "https://github.com/raselahmed2023/cineTrack",
    clientLabel: "Client Code",
  },

  {
    slug: "github-issue-tracker",
    title: "GitHub Issue Tracker",
    shortDescription:
      "A clean interface for viewing and organizing repository issues.",
    fullDescription:
      "The GitHub Issue Tracker uses the GitHub API to retrieve and display repository issues. It demonstrates REST API integration, asynchronous data fetching, error handling, and dynamic interface rendering.",
    image: "/projects/github-issue.jpg",
    tags: [
      {
        name: "React",
        color: "bg-blue-100 text-blue-700 border-blue-300",
      },
      {
        name: "GitHub API",
        color: "bg-gray-100 text-gray-700 border-gray-300",
      },
      {
        name: "JavaScript",
        color: "bg-yellow-100 text-yellow-700 border-yellow-300",
      },
    ],
    technologies: [
      "React",
      "JavaScript",
      "GitHub API",
      "REST API",
      "CSS3",
    ],
    mainFeatures: [
      "Fetch repository issues.",
      "Display issue information.",
      "Handle loading and API errors.",
      "Responsive issue cards.",
      "GitHub API integration.",
    ],
    challenges: [
      "Fetching GitHub API data.",
      "Handling loading and error states.",
      "Rendering dynamic issue information.",
      "Creating a clear issue interface.",
    ],
    futurePlans: [
      "Add repository search.",
      "Filter open and closed issues.",
      "Add pagination.",
      "Add labels and assignee filters.",
    ],
    liveLink:
      "https://resilient-panda-f132a7.netlify.app/",
    clientRepo:
      "https://github.com/raselahmed2023/github-issue",
    clientLabel: "Client Code",
  },
];

export const getProjectBySlug = (
  slug: string
): Project | undefined => {
  return projects.find((project) => project.slug === slug);
};