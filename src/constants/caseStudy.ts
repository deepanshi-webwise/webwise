import { FaLaravel, FaNodeJs, FaReact } from "react-icons/fa";
import { IoLogoFirebase } from "react-icons/io5";
import { RiNextjsFill, RiTailwindCssFill } from "react-icons/ri";
import {
  SiAmazonaws,
  SiAntdesign,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiPhp,
  SiPostgresql,
  SiRedux,
  SiShopify,
} from "react-icons/si";

export const caseStudy = [
  {
    id: 1,
    title: "Real-Estate Auctions Website",
    tag: "Real Estate",
    publishedDate: "August 2023",
    intro:
      "We worked extensively on a real estate website, utilizing Ant Design for a seamless user interface, Next.js for enhanced performance and scalability, and SCSS for structured, responsive design.",
    titleImage: "/case/wasalt.png",
    titleImageDark: "/case/wasalt.png",
    features: [
      "User Registration and Authentication:- Different roles such as buyer,seller, admin, and auctioneer with role-based access control.",
      "Property Listings:- Create Property Listings, Property Search & Filter, and Property Details Page with images and property specs.",
      "Auction System:- Auction Listing, Bid Placement ,Auction Timer and Buy- Out System",
    ],
    tech: [
      {
        title: "React JS",
        logo: FaReact,
      },
      {
        title: "Next JS",
        logo: RiNextjsFill,
      },
      {
        title: "PostgreSQL",
        logo: SiPostgresql,
      },
      {
        title: "Express",
        logo: SiExpress,
      },
      {
        title: "NodeJS",
        logo: FaNodeJs,
      },
      {
        title: "Ant Design",
        logo: SiAntdesign,
      },
    ],
    link: "/case/one",
  },
  // {
  //   id: 2,
  //   title: "Insurance Website",
  //   tag: "Insurance",
  //   publishedDate: "June 2023",
  //   intro:
  //     "We developed a web application for our insurance term project using React for a dynamic interface and Redux for state management. Material UI was employed for a sleek design, while REST APIs facilitated backend communication. We used Git for version control, ensuring smooth collaboration and efficient code management.",
  //   titleImage: "/case/insurance.png",
  //   titleImageDark: "/case/insurance.png",
  //   features: [
  //     "The platform allows users to compare investment plans from different companies, helping them make informed decisions by evaluating options side by side.",
  //     "It offers tools such as retirement calculators, savings goal planners, and investment projection tools to assist users in understanding the potential long-term outcomes of their investment strategies.",
  //     "Users can also compare guaranteed investment plans with recurring deposits (RD) and fixed deposits (FD) to assess the best financial choices for their needs.",
  //   ],
  //   tech: [
  //     {
  //       title: "React JS",
  //       logo: FaReact,
  //     },
  //     {
  //       title: "Tailwind CSS",
  //       logo: RiTailwindCssFill,
  //     },
  //     {
  //       title: "C#",
  //       logo: SiCsharp,
  //     },
  //   ],
  //   link: "/case/two",
  // },
  {
    id: 3,
    title: "ClotherZZ Application",
    tag: "Ecommerce",
    publishedDate: "July 2024",
    intro:
      "Clotherzz is a React Native mobile application designed to offer a seamless and engaging shopping  xperience. Core functionalities include user authentication (sign up/sign in and password recovery), profile  anagement with order history, a comprehensive product catalog with search and filter options, detailed product views, and a shopping cart where users can add and manage items.",
    titleImage: "/case/clothes.png",
    titleImageDark: "/case/clothesDark.png",
    features: [
      "Easy to Use, Anywhere , Anytime .",
      "Streamline User Interference and personalized experience",
      "24 Hours Support Available",
    ],
    tech: [
      {
        title: "PHP",
        logo: SiPhp,
      },
      {
        title: "Firebase",
        logo: IoLogoFirebase,
      },
      {
        title: "Redux",
        logo: SiRedux,
      },
      {
        title: "My SQL",
        logo: SiMysql,
      },
    ],
    link: "/case/three",
  },
  {
    id: 4,
    title: "Astrological Application",
    tag: "Commercial",
    publishedDate: "April 2023",
    intro:
      "An astrological application developed in React Native allows users to connect with astrologers through video and audio calls, as well as a chat feature. The app also includes a built-in store where users can purchase products recommended by astrologers. For managing the app's state effectively, the Redux Toolkit has been implemented, ensuring a smooth and responsive user experience.",
    titleImage: "/case/lekhaApp.png",
    titleImageDark: "/case/lekhaAppDark.png",
    features: [
      "Astrologer Interaction:- Video Calls, Audio Calls, and Chat with Astrologers in real-time.",
      "Product Store: Astrologer-Recommended Products, and Shopping Cart.",
      "User Profile Management: Profile Setup , History and Transactions and Appointment Scheduling.",
    ],
    tech: [
      {
        title: "PHP",
        logo: SiPhp,
      },
      {
        title: "Firebase",
        logo: IoLogoFirebase,
      },
      {
        title: "Redux",
        logo: SiRedux,
      },
      {
        title: "My SQL",
        logo: SiMysql,
      },
    ],
    link: "/case/four",
  },
  {
    id: 5,
    title: "Real-time Power Management System Dashboard",
    tag: "Dashboard",
    publishedDate: "August 2024",
    intro:
      "Developed a real-time dashboard using the MERN stack (MongoDB, Express, React, Node.js) and Redux for monitoring and controlling physical devices. The dashboard provides a seamless interface to display live data and allows users to send commands to devices in real-time.",
    titleImage: "/case/pms.png",
    titleImageDark: "/case/pms.png",
    features: [
      "Real-Time Monitoring: Displays live data from physical devices, updated every second.",
      "Command Control: Users can send various commands to the devices directly from the dashboard.",
      "Sockets & NATS Integration: Ensures real-time data transmission and updates across the interface.",
      "State Management: Implemented Redux for efficient and scalable state handling.",
    ],
    tech: [
      {
        title: "Mongo DB",
        logo: SiMongodb,
      },
      {
        title: "Express",
        logo: SiExpress,
      },
      {
        title: "NodeJS",
        logo: FaNodeJs,
      },
      {
        title: "React JS",
        logo: FaReact,
      },
    ],
    link: "/case/five",
  },
  {
    id: 6,
    title: "Astrological Website",
    tag: "Commercial",
    publishedDate: "April 2023",
    intro:
      "It's an Astrologer's website where users can place video and audio calls and chat with astrologers. The website also includes a shop where users can purchase products recommended by astrologers. I have also integrated a payment gateway of PhonePe. I have been using the Redux toolkit for state management purposes.",
    titleImage: "/case/lekha.webp",
    titleImageDark: "/case/lekha.webp",
    features: [
      "Astrologer Interaction:- Video Calls, Audio Calls, and Chat with Astrologers in real-time.",
      "Product Store: Astrologer-Recommended Products, and Shopping Cart.",
      "User Profile Management: Profile Setup , History and Transactions and Appointment Scheduling.",
    ],
    tech: [
      {
        title: "Laravel",
        logo: FaLaravel,
      },
      {
        title: "PHP",
        logo: SiPhp,
      },
      {
        title: "React JS",
        logo: FaReact,
      },
    ],
    link: "/case/six",
  },
  // {
  //   id: 7,
  //   title: "Money Mobile World",
  //   tag: "Fintech",
  //   publishedDate: "June 2021",
  //   intro:
  //     "A Fintech mobile application developed using Java in Android Studio to promote financial inclusivity across India. The app is designed based on client specifications, aiming to provide financial facilities to everyone, everywhere.",
  //   titleImage: "/case/moneyWeb.png",
  //   titleImageDark: "/case/moneyDark.png",
  //   features: [
  //     "Financial Inclusion: Enables access to essential financial services for users across different regions.",
  //     "User-friendly Interface: A clean and intuitive UI, designed for easy navigation and usage by a broad audience.",
  //     "Transaction Management: Users can perform secure financial transactions, view histories, and manage their accounts.",
  //     "Multi-language Support: Accessible to users in various regional languages to cater to a diverse population.",
  //   ],
  //   tech: [
  //     {
  //       title: "Android Studio",
  //       logo: SiAndroidstudio,
  //     },
  //     {
  //       title: "Redux",
  //       logo: SiRedux,
  //     },
  //     {
  //       title: "Java",
  //       logo: FaJava,
  //     },
  //   ],
  //   link: "/case/seven",
  // },
  {
    id: 8,
    title: "Finance With Arnav with Dashboard",
    tag: "Fintech",
    publishedDate: "August 2024",
    intro:
      "A Fintech website developed to promote financial literacy across India. The platform allows users to learn about finance-related topics, ensuring financial inclusivity for everyone, everywhere. The website features an admin dashboard where administrators can easily add, remove, and update content, ensuring that the information remains relevant and up-to-date.",
    titleImage: "/case/varsity.png",
    titleImageDark: "/case/varsity.png",
    features: [
      "Comprehensive Financial Resources: Offers a wide range of finance-related articles, guides, and tutorials to help users expand their financial knowledge.",
      "Admin Dashboard Control: Administrators can efficiently manage content by adding, removing, and updating finance-related information in real-time.",
      "Interactive Learning Tools: Engages users with quizzes, calculators, and interactive modules to make financial learning more dynamic and enjoyable.",
      "Personalized Recommendations: Provides tailored financial advice and content suggestions based on user preferences and behavior.",
    ],

    tech: [
      {
        title: "Next JS",
        logo: RiNextjsFill,
      },
      {
        title: "Tailwind CSS",
        logo: RiTailwindCssFill,
      },
    ],
    link: "/case/eight",
  },
  {
  id: 9,
  title: "HZY Clothing – Streetwear E-Commerce Platform",
  tag: "E-Commerce",
  publishedDate: "September 2025",
  intro:
    "Built a modern e-commerce platform for HZY Clothing, a youth-focused streetwear brand. The website highlights bold collections, oversized fits, and strong visual storytelling to connect with fashion-forward audiences. Designed to deliver seamless browsing, secure checkout, and engaging product discovery.",
  titleImage: "/case/hzy.png",
  titleImageDark: "/case/hzyclo.png",
  features: [
    "Collection-Based Navigation: Organized products into thematic drops like 'Fear Kills Dreams' and 'Evolve' for storytelling.",
    "Seamless Shopping: Smooth browsing with clear categories (T-Shirts, Hoodies, Crop Tops, Bottoms) and visible pricing.",
    "Visual Branding: Strong graphics, oversized fits, and thematic content create an emotional brand identity.",
    "Trust & Social Proof: Showcases customer love metrics, ratings for fabrics/design/shipping/support, and promotional badges.",
    "Promotions & Discounts: Integrated 'Heat Sale' and discount banners to encourage conversions.",
  ],
  tech: [
    {
      title: "Shopify / Custom CMS",
      logo: SiShopify,
    },
    {
      title: "React JS",
      logo: FaReact,
    },
    {
      title: "NodeJS",
      logo: FaNodeJs,
    },
    {
      title: "Mongo DB",
      logo: SiMongodb,
    },
  ],
  link: "/case/nine",
},
{
  id: 10,
  title: "AuditWise – Internal Audit Management & Compliance Platform",
  tag: "SaaS / RegTech",
  publishedDate: "September 2025",
  intro:
    "Developed a specialized audit & compliance management platform for financial services and regulated industries. AuditWise streamlines planning, execution, monitoring, and reporting of audits—ensuring alignment with major regulations like RBI, SEBI, SOC2, HIPAA, etc., while eliminating manual, spreadsheet-based workflows.",
  titleImage: "/case/AuditWise.png",
  titleImageDark: "/case/AuditDark.png",
  features: [
    "Audit Lifecycle Management: Plan audits, assign teams, manage timelines, and track progress end-to-end in one place.",
    "Real-Time Dashboards & Reporting: Visual dashboards to monitor current audit status, risk exposure, open issues, and compliance readiness.",
    "Regulatory Framework Built-In: Supports standards such as RBI, SEBI, IRDAI, GDPR, SOX, etc., tailored for BFSI & regulated sectors.",
    "Collaboration & Evidence Capture: Enable teams to attach evidence, resolve findings, assign responsibilities, and maintain an auditable trail.",
    "Automated Notifications & Workflow: Task assignment, reminders, and follow-ups to reduce delays and drive audits faster.",
  ],
  tech: [
    {
      title: "React JS",
      logo: FaReact,
    },
    {
      title: "Node JS",
      logo: FaNodeJs,
    },
    {
      title: "MongoDB",
      logo: SiMongodb,
    },
    {
      title: "Cloud (SaaS) Deployment",
      logo: SiAmazonaws,
    },
  ],
  link: "/case/ten",
},



];
