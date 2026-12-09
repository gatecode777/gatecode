/** Content for the /expertise/* pages ("hire" pages). Copy carried over from the original pages. */
export type ExpertiseDoc = {
  slug: string;
  name: string;
  shape: 'browser' | 'phone' | 'code' | 'pen' | 'cube' | 'growth' | 'grid';
  hero: { title: string; lead: string };
  intro: string;
  offer: { title: string; desc: string }[];
  why: { sub: string; items: { title: string; image: string }[] };
  process: {
    steps: string[];
    video: string;
    poster: string;
    ld: { name: string; description: string; uploadDate: string; contentUrl: string; thumbnailUrl: string[] };
  };
  tech: { title: string; items: string[] }[];
  service: { type: string; name: string; description: string };
  faqs: { question: string; answer: string }[];
  related: { label: string; href: string; note: string }[];
};

export const EXPERTISE: ExpertiseDoc[] = [
  {
    "slug": "web-developers",
    "name": "Web Developers",
    "shape": "browser",
    "hero": {
      "title": "Build powerful, scalable & high-performing websites",
      "lead": "We create modern, fast, and conversion-focused websites that help your business grow, attract customers, and stand out online."
    },
    "intro": "At Gatecode Technologies Pvt. Ltd., we develop high-quality websites tailored to your business goals. Our focus is not just design, but performance, user experience, and conversions. Whether you need a business website, e-commerce platform, or custom web application, we deliver secure, scalable, and result-driven solutions that help you succeed in the digital world.",
    "offer": [
      {
        "title": "Custom Website Development",
        "desc": "Fully customized websites designed according to your brand and business needs."
      },
      {
        "title": "Responsive Web Design",
        "desc": "Mobile-friendly and device-optimized websites for better user experience."
      },
      {
        "title": "E-Commerce Development",
        "desc": "Complete online store solutions with secure payments and smooth user journey."
      },
      {
        "title": "CMS Development",
        "desc": "Easy-to-manage websites using platforms like WordPress."
      },
      {
        "title": "Website Redesign",
        "desc": "Upgrade your existing website with a modern and professional look."
      },
      {
        "title": "Web Application Development",
        "desc": "Custom web apps built for performance, scalability, and efficiency."
      },
      {
        "title": "SEO Friendly Development",
        "desc": "Optimized website structure to rank better on search engines."
      },
      {
        "title": "Speed Optimization",
        "desc": "Fast-loading websites to reduce bounce rate and improve user experience."
      }
    ],
    "why": {
      "sub": "Your business goals, our innovative web solutions.",
      "items": [
        {
          "title": "Technical Expertise & Innovation",
          "image": "/images/img1.webp"
        },
        {
          "title": "Client-Centric Solutions",
          "image": "/images/img2.webp"
        },
        {
          "title": "Agile Development Process",
          "image": "/images/img3.webp"
        },
        {
          "title": "Quality Assurance & Testing",
          "image": "/images/img4.webp"
        },
        {
          "title": "On-Time Delivery",
          "image": "/images/img5.webp"
        },
        {
          "title": "Support & Maintenance",
          "image": "/images/img6.webp"
        }
      ]
    },
    "process": {
      "steps": [
        "Research & Strategy",
        "UI/UX Design",
        "Development",
        "Testing",
        "Launch",
        "Support"
      ],
      "video": "/videos/expertise_video.mp4",
      "poster": "/images/2.webp",
      "ld": {
        "name": "Gatecode Technologies Web Development Process",
        "description": "Watch our 6-step agile web development process covering Research & Strategy, UI/UX Design, Development, Testing, Launch, and Support at Gatecode Technologies.",
        "uploadDate": "2026-01-15T08:00:00+05:30",
        "contentUrl": "https://www.gatecode.in/videos/expertise_video.mp4",
        "thumbnailUrl": [
          "https://www.gatecode.in/images/2.webp",
          "https://www.gatecode.in/images/digitalbg1.webp"
        ]
      }
    },
    "tech": [
      {
        "title": "Frontend",
        "items": [
          "HTML5",
          "CSS3",
          "JavaScript",
          "Bootstrap",
          "Tailwind CSS"
        ]
      },
      {
        "title": "Backend",
        "items": [
          "Node.js",
          "PHP",
          "Python"
        ]
      },
      {
        "title": "CMS & Platforms",
        "items": [
          "WordPress",
          "Shopify"
        ]
      },
      {
        "title": "Database",
        "items": [
          "MySQL",
          "MongoDB",
          "Postgresql"
        ]
      },
      {
        "title": "Tools",
        "items": [
          "Git",
          "GitHub",
          "Figma",
          "APIs Integration"
        ]
      }
    ],
    "service": {
      "type": "Hire Web Developers",
      "name": "Hire Dedicated Web Developers in India",
      "description": "Top web development company in India allowing businesses to hire dedicated web developers, full stack web developers, front end, back end, and custom web app developers."
    },
    "faqs": [
      {
        "question": "Why should I hire dedicated web developers from Gatecode Technologies?",
        "answer": "Gatecode Technologies is a premier web development company in India allowing you to hire dedicated web developers, full stack web developer leads, and custom web app developers with flexible hiring models."
      },
      {
        "question": "What technologies do your full stack web developers specialize in?",
        "answer": "Our full stack web developers specialize in React, Next.js, Vue, Node.js, Python, PHP, Laravel, WordPress, Shopify, and modern cloud databases."
      },
      {
        "question": "Can I hire front end and back end web developers individually?",
        "answer": "Yes! You can hire front end web developer UI specialists or hire back end web developers for microservices and API development based on your project requirements."
      }
    ],
    "related": [
      {
        "label": "Web development",
        "href": "/services/web-development",
        "note": "Websites and web apps"
      },
      {
        "label": "Custom website development",
        "href": "/services/web-development/custom-website-development",
        "note": "Built from scratch"
      },
      {
        "label": "CMS website development",
        "href": "/services/web-development/cms-website-development",
        "note": "Sites you can edit yourself"
      }
    ]
  },
  {
    "slug": "app-developers",
    "name": "App Developers",
    "shape": "phone",
    "hero": {
      "title": "Build smart, scalable & high-performance mobile apps",
      "lead": "We develop powerful mobile applications that deliver seamless user experience, boost engagement, and drive business growth."
    },
    "intro": "At Gatecode Technologies Pvt. Ltd., we create innovative and user-friendly mobile applications tailored to your business needs. Our focus is on performance, usability, and scalability to ensure your app stands out in the competitive market. Whether you need an Android app, iOS app, or cross-platform solution, we deliver secure and high-quality applications that help you connect with your audience effectively.",
    "offer": [
      {
        "title": "Android App Development",
        "desc": "Custom Android applications designed for performance, scalability, and user engagement."
      },
      {
        "title": "iOS App Development",
        "desc": "High-quality iOS apps with smooth performance and premium user experience."
      },
      {
        "title": "Cross-Platform App Development",
        "desc": "Apps that work seamlessly on both Android and iOS using modern frameworks."
      },
      {
        "title": "UI/UX Design for Apps",
        "desc": "Intuitive and visually appealing app designs that enhance user interaction."
      },
      {
        "title": "App Testing & Quality Assurance",
        "desc": "Thorough testing to ensure bug-free and high-performance applications."
      },
      {
        "title": "App Maintenance & Support",
        "desc": "Ongoing updates, improvements, and technical support."
      },
      {
        "title": "API Integration",
        "desc": "Seamless integration with third-party services and tools."
      },
      {
        "title": "App Deployment",
        "desc": "Publishing apps on Google Play Store and Apple App Store."
      }
    ],
    "why": {
      "sub": "We build apps that are not just functional but also impactful. Our focus is on creating apps that deliver real business results.",
      "items": [
        {
          "title": "High-Performance Applications",
          "image": "/images/img1.webp"
        },
        {
          "title": "User-Friendly Design",
          "image": "/images/img2.webp"
        },
        {
          "title": "Secure And Scalable Solutions",
          "image": "/images/img3.webp"
        },
        {
          "title": "Cross-Platform Compatibility",
          "image": "/images/img4.webp"
        },
        {
          "title": "Fast Development And Delivery",
          "image": "/images/img5.webp"
        },
        {
          "title": "Ongoing Support And Updates",
          "image": "/images/img6.webp"
        }
      ]
    },
    "process": {
      "steps": [
        "Research & Strategy",
        "UI/UX Design",
        "Development",
        "Testing",
        "Launch",
        "Support"
      ],
      "video": "/videos/expertise_video.mp4",
      "poster": "/images/2.webp",
      "ld": {
        "name": "Gatecode Technologies App Development Process",
        "description": "Watch our 6-step mobile app development process covering Research & Strategy, UI/UX Design, Development, Testing, Launch, and Support at Gatecode Technologies.",
        "uploadDate": "2026-01-15T08:00:00+05:30",
        "contentUrl": "https://www.gatecode.in/videos/expertise_video.mp4",
        "thumbnailUrl": [
          "https://www.gatecode.in/images/2.webp",
          "https://www.gatecode.in/images/digitalbg1.webp"
        ]
      }
    },
    "tech": [
      {
        "title": "Mobile Development",
        "items": [
          "Kotlin (Android)",
          "Swift (iOS)",
          "Flutter",
          "React Native"
        ]
      },
      {
        "title": "Backend Development",
        "items": [
          "Node.js",
          "PHP",
          "Python"
        ]
      },
      {
        "title": "Database",
        "items": [
          "MySQL",
          "MongoDB",
          "Firebase"
        ]
      },
      {
        "title": "Tools",
        "items": [
          "Git",
          "GitHub",
          "Payment Gateway Integration",
          "REST APIs",
          "Firebase Services"
        ]
      }
    ],
    "service": {
      "type": "Hire Mobile App Developers",
      "name": "Hire Dedicated Mobile App Developers in India",
      "description": "Top mobile app development company in India allowing businesses to hire dedicated mobile app developers, Android, iOS, Flutter, React Native, and custom e-commerce app developers."
    },
    "faqs": [
      {
        "question": "Why should I hire mobile app developers from Gatecode Technologies?",
        "answer": "Gatecode Technologies is a top mobile app development company in India allowing you to hire app developer talent, dedicated Android/iOS leads, Flutter & React Native developers with flexible hiring models."
      },
      {
        "question": "Can I hire Android and iOS developers individually?",
        "answer": "Yes! You can hire android app developer experts or hire ios app developer specialists dedicated to native or cross-platform mobile development."
      },
      {
        "question": "Do your developers build custom and e-commerce mobile applications?",
        "answer": "Absolutely. As a custom app development company and ecommerce app development company, we build high-converting mobile apps for Android and iOS."
      }
    ],
    "related": [
      {
        "label": "Mobile app development",
        "href": "/services/mobile-app-development",
        "note": "Android, iOS and cross-platform"
      },
      {
        "label": "Android app development",
        "href": "/services/mobile-app-development/android-development",
        "note": "Native Android apps"
      },
      {
        "label": "UI/UX design",
        "href": "/services/ui-ux-design",
        "note": "App screens users understand"
      }
    ]
  },
  {
    "slug": "javascript-developers",
    "name": "JavaScript Developers",
    "shape": "code",
    "hero": {
      "title": "Hire expert JavaScript developers for scalable, dynamic web solutions",
      "lead": "Build fast, interactive, and high-performance web applications with our experienced JavaScript developers."
    },
    "intro": "At Gatecode Technologies Pvt. Ltd., we provide skilled JavaScript developers who specialize in building modern, responsive, and scalable web applications. From dynamic websites to complex web platforms, our developers use the latest JavaScript technologies to deliver fast, secure, and user-friendly solutions tailored to your business needs.",
    "offer": [
      {
        "title": "Custom JavaScript Development",
        "desc": "Building tailored web solutions using JavaScript for unique business requirements."
      },
      {
        "title": "Frontend Development",
        "desc": "Creating interactive and responsive user interfaces for seamless user experience."
      },
      {
        "title": "Single Page Applications (SPA)",
        "desc": "Fast and dynamic applications that provide smooth and app-like user experiences."
      },
      {
        "title": "Website Optimization",
        "desc": "Improving speed, performance, and responsiveness of websites."
      },
      {
        "title": "Web Application Development",
        "desc": "Developing scalable and high-performance web applications."
      },
      {
        "title": "API Integration",
        "desc": "Connecting applications with third-party services for enhanced functionality."
      },
      {
        "title": "JavaScript Framework Development",
        "desc": "Using modern frameworks to build efficient and scalable applications."
      },
      {
        "title": "Maintenance & Support",
        "desc": "Ongoing updates and support for smooth performance."
      }
    ],
    "why": {
      "sub": "We deliver high-quality JavaScript solutions that are fast, scalable, and user-focused.",
      "items": [
        {
          "title": "Web Application Development",
          "image": "/images/img1.webp"
        },
        {
          "title": "API Integration",
          "image": "/images/img2.webp"
        },
        {
          "title": "JavaScript Framework Development",
          "image": "/images/img3.webp"
        },
        {
          "title": "Maintenance & Support",
          "image": "/images/img4.webp"
        },
        {
          "title": "On-Time Project Delivery",
          "image": "/images/img5.webp"
        },
        {
          "title": "Dedicated Support",
          "image": "/images/img6.webp"
        }
      ]
    },
    "process": {
      "steps": [
        "Research & Strategy",
        "UI/UX Design",
        "Development",
        "Testing",
        "Launch",
        "Support"
      ],
      "video": "/videos/expertise_video.mp4",
      "poster": "/images/2.webp",
      "ld": {
        "name": "Gatecode Technologies JavaScript Development Process",
        "description": "Watch our 6-step agile JavaScript development process covering Research & Strategy, UI/UX Design, Development, Testing, Launch, and Support at Gatecode Technologies.",
        "uploadDate": "2026-01-15T08:00:00+05:30",
        "contentUrl": "https://www.gatecode.in/videos/expertise_video.mp4",
        "thumbnailUrl": [
          "https://www.gatecode.in/images/2.webp",
          "https://www.gatecode.in/images/digitalbg1.webp"
        ]
      }
    },
    "tech": [
      {
        "title": "Core Technologies",
        "items": [
          "JavaScript (ES6+)",
          "TypeScript"
        ]
      },
      {
        "title": "Frontend Frameworks",
        "items": [
          "React.js",
          "Angular",
          "Vue.js"
        ]
      },
      {
        "title": "Backend",
        "items": [
          "Express.js",
          "Node.js"
        ]
      },
      {
        "title": "Tools & Libraries",
        "items": [
          "Redux",
          "Next.js",
          "REST APIs",
          "Webpack"
        ]
      }
    ],
    "service": {
      "type": "JavaScript Development Services",
      "name": "Hire Full Stack JavaScript Developer in India",
      "description": "Top JavaScript development company in India allowing businesses to hire dedicated JavaScript developers, full stack JavaScript engineers, React, Node, and Vue experts."
    },
    "faqs": [
      {
        "question": "Why should I hire JavaScript developers from Gatecode Technologies?",
        "answer": "Gatecode Technologies is a premier JavaScript development company in India allowing you to hire JavaScript developers, full stack JavaScript engineers, and frontend/backend specialists."
      },
      {
        "question": "Which company developed JavaScript initially?",
        "answer": "JavaScript was originally developed by Netscape Communications Corporation (specifically Brendan Eich) in 1995 as a scripting language for web browsers."
      },
      {
        "question": "What technologies do your full stack JavaScript developers specialize in?",
        "answer": "Our full stack JavaScript developers specialize in React, Next.js, Node.js, Express, Vue.js, Angular, TypeScript, MongoDB, and PostgreSQL."
      }
    ],
    "related": [
      {
        "label": "Software development",
        "href": "/services/software-development",
        "note": "Custom business software"
      },
      {
        "label": "Web development",
        "href": "/services/web-development",
        "note": "Websites and web apps"
      },
      {
        "label": "System integration",
        "href": "/services/software-development/system-integration",
        "note": "APIs and connected systems"
      }
    ]
  },
  {
    "slug": "ui-ux-designers",
    "name": "UI/UX Designers",
    "shape": "pen",
    "hero": {
      "title": "Design experiences that users love & businesses grow from",
      "lead": "Hire expert UI/UX designers to create intuitive, engaging, and conversion-focused digital experiences."
    },
    "intro": "At Gatecode Technologies Pvt. Ltd., we design user-centric digital experiences that are visually appealing and highly functional. Our UI/UX designers focus on understanding user behavior, simplifying interactions, and creating designs that enhance engagement and drive results. From websites to mobile apps, we ensure every design delivers a seamless and meaningful user journey.",
    "offer": [
      {
        "title": "UI (User Interface) Design",
        "desc": "Modern, visually appealing interfaces that reflect your brand identity and attract users."
      },
      {
        "title": "UX (User Experience) Design",
        "desc": "Creating smooth, intuitive, and user-friendly experiences that improve usability."
      },
      {
        "title": "Wireframing & Prototyping",
        "desc": "Building structured layouts and interactive prototypes before development."
      },
      {
        "title": "User Research & Analysis",
        "desc": "Understanding user needs, behaviors, and expectations to create effective designs."
      },
      {
        "title": "Mobile App Design",
        "desc": "Designing engaging and responsive mobile app interfaces."
      },
      {
        "title": "Website Design",
        "desc": "Crafting modern and responsive website designs for better engagement."
      },
      {
        "title": "UX Audit & Improvement",
        "desc": "Analyzing and improving existing designs for better performance."
      },
      {
        "title": "Design Systems",
        "desc": "Creating consistent design guidelines for scalable and uniform products."
      }
    ],
    "why": {
      "sub": "We focus on designing experiences that are not just beautiful, but also functional and result-driven.",
      "items": [
        {
          "title": "User-Centered Design Approach",
          "image": "/images/img1.webp"
        },
        {
          "title": "Modern And Creative Designs",
          "image": "/images/img2.webp"
        },
        {
          "title": "Improved User Engagement",
          "image": "/images/img3.webp"
        },
        {
          "title": "Conversion-Focused Layouts",
          "image": "/images/img4.webp"
        },
        {
          "title": "Consistent And Scalable Design Systems",
          "image": "/images/img5.webp"
        },
        {
          "title": "Fast And Efficient Delivery",
          "image": "/images/img6.webp"
        }
      ]
    },
    "process": {
      "steps": [
        "User Research",
        "Wireframing",
        "UI Design",
        "Prototyping",
        "Testing",
        "Handoff"
      ],
      "video": "/videos/UX Designer_video.mp4",
      "poster": "/images/2.webp",
      "ld": {
        "name": "Gatecode Technologies UI/UX Design Process",
        "description": "Watch our 6-step agile UI/UX design process covering User Research, Wireframing, UI Design, Prototyping, Testing, and Handoff at Gatecode Technologies.",
        "uploadDate": "2026-01-15T08:00:00+05:30",
        "contentUrl": "https://www.gatecode.in/videos/UX%20Designer_video.mp4",
        "thumbnailUrl": [
          "https://www.gatecode.in/images/2.webp",
          "https://www.gatecode.in/images/digitalbg1.webp"
        ]
      }
    },
    "tech": [
      {
        "title": "Design Tools",
        "items": [
          "Figma",
          "Adobe XD",
          "Sketch"
        ]
      },
      {
        "title": "Prototyping Tools",
        "items": [
          "Figma Prototype",
          "InVision"
        ]
      },
      {
        "title": "Collaboration Tools",
        "items": [
          "Zeplin",
          "Notion"
        ]
      }
    ],
    "service": {
      "type": "UI UX Design Services",
      "name": "Hire Web & Mobile UI UX Designers in India",
      "description": "Top UI UX design company in India allowing businesses to hire dedicated UI UX designers, web & mobile designers, Figma experts, and UI UX developers."
    },
    "faqs": [
      {
        "question": "Why should I hire UI UX designers from Gatecode Technologies?",
        "answer": "Gatecode Technologies is a leading UI UX design company in India allowing you to hire UI UX designer talent, web & mobile designers, and Figma prototyping experts with flexible hiring options."
      },
      {
        "question": "What design tools do your UI UX designers use?",
        "answer": "Our UI UX designers master industry-standard tools including Figma, Sketch, Adobe XD, InVision, and Photoshop to build responsive design systems."
      },
      {
        "question": "What is included in your UI UX design services?",
        "answer": "Our UI UX design services cover user research, wireframing, interactive prototyping, UI design systems, usability testing, and developer handoff assets."
      }
    ],
    "related": [
      {
        "label": "UI/UX design",
        "href": "/services/ui-ux-design",
        "note": "Research-led design"
      },
      {
        "label": "UX design",
        "href": "/services/ui-ux-design/ux-design",
        "note": "Flows and usability"
      },
      {
        "label": "Wireframing & prototyping",
        "href": "/services/ui-ux-design/wireframing",
        "note": "Test before you build"
      }
    ]
  },
  {
    "slug": "graphic-designers",
    "name": "Graphic Designers",
    "shape": "cube",
    "hero": {
      "title": "Creative designs that capture attention & build strong brands",
      "lead": "Hire professional graphic designers to create visually stunning designs that communicate your brand message effectively."
    },
    "intro": "At Gatecode Technologies Pvt. Ltd., we bring your ideas to life with creative and impactful graphic design solutions. Our designers focus on creating visually appealing content that not only looks great but also communicates your brand message clearly. From branding to marketing materials, we design everything that helps your business stand out in a competitive market.",
    "offer": [
      {
        "title": "Logo Design & Branding",
        "desc": "Unique and memorable logos for various industries."
      },
      {
        "title": "Social Media Design",
        "desc": "Engaging posts, banners, and creative designs to boost your online presence."
      },
      {
        "title": "Banner & Poster Design",
        "desc": "Eye-catching banners and posters for marketing, promotions, and events."
      },
      {
        "title": "Packaging Design",
        "desc": "Creative packaging designs that attract customers and enhance product appeal."
      },
      {
        "title": "Brochure & Flyer Design",
        "desc": "Professional brochures and flyers for effective marketing communication."
      },
      {
        "title": "Business Card Design",
        "desc": "Modern and professional business card designs that leave a lasting impression."
      },
      {
        "title": "Motion Graphics",
        "desc": "Create animations and motion visuals for digital marketing and branding."
      },
      {
        "title": "Ad Creatives",
        "desc": "High-converting advertisement designs for online and offline campaigns."
      }
    ],
    "why": {
      "sub": "We don't just design visuals—we create designs that communicate, engage, and convert.",
      "items": [
        {
          "title": "Creative and Unique Design Concepts",
          "image": "/images/img1.webp"
        },
        {
          "title": "Strong Branding Focus",
          "image": "/images/img2.webp"
        },
        {
          "title": "High-Quality Visual Output",
          "image": "/images/img3.webp"
        },
        {
          "title": "Fast Delivery And Revisions",
          "image": "/images/img4.webp"
        },
        {
          "title": "Trend-Based Modern Designs",
          "image": "/images/img5.webp"
        },
        {
          "title": "Client-Focused Approach",
          "image": "/images/img6.webp"
        }
      ]
    },
    "process": {
      "steps": [
        "Brand Research",
        "Visual Concepts",
        "Logo & Asset Creation",
        "Revisions",
        "Final Export",
        "Brand Delivery"
      ],
      "video": "/videos/Graphic Designer_video.mp4",
      "poster": "/images/2.webp",
      "ld": {
        "name": "Gatecode Technologies Graphic Design Process",
        "description": "Watch our 6-step creative graphic design process covering Brand Research, Visual Concepts, Logo & Asset Creation, Revisions, Final Export, and Brand Delivery at Gatecode Technologies.",
        "uploadDate": "2026-01-15T08:00:00+05:30",
        "contentUrl": "https://www.gatecode.in/videos/Graphic%20Designer_video.mp4",
        "thumbnailUrl": [
          "https://www.gatecode.in/images/2.webp",
          "https://www.gatecode.in/images/digitalbg1.webp"
        ]
      }
    },
    "tech": [
      {
        "title": "Design Tools",
        "items": [
          "Adobe Photoshop",
          "Adobe Illustrator",
          "Adobe After Effects",
          "Canva",
          "Adobe Premiere Pro"
        ]
      },
      {
        "title": "Creative Tools",
        "items": [
          "Figma",
          "CorelDraw",
          "RAW"
        ]
      }
    ],
    "service": {
      "type": "Graphic Design Services",
      "name": "Hire Dedicated Graphic Designers in India",
      "description": "Top graphic design company in India allowing businesses to hire dedicated graphic designers, logo designers, brand identity specialists, and digital marketing graphic designers."
    },
    "faqs": [
      {
        "question": "Why should I hire graphic designers from Gatecode Technologies?",
        "answer": "Gatecode Technologies is a top graphic design company in India allowing you to hire dedicated graphic designers, creative branding specialists, and visual graphic designers with flexible hiring options."
      },
      {
        "question": "What graphic design services do your designers offer?",
        "answer": "Our graphic designers specialize in custom logo design, brand style guides, marketing brochures, social media post creatives, UI assets, packaging design, and ad graphics."
      },
      {
        "question": "Which software tools do your graphic designers use?",
        "answer": "Our team uses industry-leading design tools including Adobe Photoshop, Illustrator, InDesign, Figma, and Canva."
      }
    ],
    "related": [
      {
        "label": "Graphic design",
        "href": "/services/graphic-design",
        "note": "Brand and marketing design"
      },
      {
        "label": "Logo design",
        "href": "/services/graphic-design/logo-design",
        "note": "Marks that last"
      },
      {
        "label": "Brand identity",
        "href": "/services/graphic-design/brand-identity",
        "note": "A complete visual system"
      }
    ]
  },
  {
    "slug": "digital-marketer",
    "name": "Digital Marketer",
    "shape": "growth",
    "hero": {
      "title": "Grow your business with result-driven digital marketing",
      "lead": "Boost your online presence, generate quality leads, and increase sales with our expert digital marketing strategies."
    },
    "intro": "At Gatecode Technologies Pvt. Ltd., we provide comprehensive digital marketing services designed to help your business grow online. Our approach combines creativity, data analysis, and strategic planning to deliver measurable results. From increasing website traffic to improving conversions, we help you reach the right audience and achieve your business goals effectively.",
    "offer": [
      {
        "title": "Search Engine Optimization (SEO)",
        "desc": "Improve your website ranking and visibility on search engines to attract organic traffic."
      },
      {
        "title": "Social Media Marketing (SMM)",
        "desc": "Engage your audience and build brand awareness across social media platforms."
      },
      {
        "title": "Search Engine Marketing (SEM)",
        "desc": "Run paid advertising campaigns to generate instant traffic and leads."
      },
      {
        "title": "Content Marketing",
        "desc": "Create valuable and engaging content to attract and retain customers."
      },
      {
        "title": "Email Marketing",
        "desc": "Reach your audience directly with targeted and personalized email campaigns."
      },
      {
        "title": "Social Media Optimization (SMO)",
        "desc": "Optimize your social profiles to improve visibility and engagement."
      },
      {
        "title": "Paid Ads (Google & Social Media)",
        "desc": "High-performing ad campaigns that maximize ROI and conversions."
      },
      {
        "title": "Analytics & Reporting",
        "desc": "Track performance and measure success with detailed reports and insights."
      }
    ],
    "why": {
      "sub": "We focus on delivering real results, not just promises.",
      "items": [
        {
          "title": "Data-Driven Marketing Strategies",
          "image": "/images/img1.webp"
        },
        {
          "title": "Increased Website Traffic",
          "image": "/images/img2.webp"
        },
        {
          "title": "Better Lead Generation",
          "image": "/images/img3.webp"
        },
        {
          "title": "Targeted Audience Reach",
          "image": "/images/img4.webp"
        },
        {
          "title": "Improved Conversion Rates",
          "image": "/images/img5.webp"
        },
        {
          "title": "Measurable ROI",
          "image": "/images/img6.webp"
        }
      ]
    },
    "process": {
      "steps": [
        "SEO Strategy",
        "Campaign Setup",
        "Content Creation",
        "Performance Optimization",
        "Analytics",
        "Scaling"
      ],
      "video": "/videos/JavaScript Developer_video.mp4",
      "poster": "/images/2.webp",
      "ld": {
        "name": "Gatecode Technologies Digital Marketing Strategy & Process",
        "description": "Watch our 6-step digital marketing and lead generation process covering SEO Strategy, Campaign Setup, Content Creation, Performance Optimization, Analytics, and Scaling at Gatecode Technologies.",
        "uploadDate": "2026-01-15T08:00:00+05:30",
        "contentUrl": "https://www.gatecode.in/videos/JavaScript%20Developer_video.mp4",
        "thumbnailUrl": [
          "https://www.gatecode.in/images/2.webp",
          "https://www.gatecode.in/images/digitalbg1.webp"
        ]
      }
    },
    "tech": [
      {
        "title": "Analytics & Reporting",
        "items": [
          "Google Analytics",
          "Google Search Console",
          "Data Studio"
        ]
      },
      {
        "title": "SEO & Paid Ads",
        "items": [
          "Google Ads",
          "SEMrush",
          "Ahrefs"
        ]
      },
      {
        "title": "Social Media Marketing",
        "items": [
          "Meta Ads (Facebook/Instagram)",
          "Google Marketing Platform"
        ]
      },
      {
        "title": "Email & CRM",
        "items": [
          "Mailchimp",
          "HubSpot"
        ]
      }
    ],
    "service": {
      "type": "Digital Marketing Services",
      "name": "Best Digital Marketing Company in India",
      "description": "Best digital marketing company in India providing top SEO services, PPC paid advertising, social media marketing, and dedicated SEO specialist hiring."
    },
    "faqs": [
      {
        "question": "Why should I choose Gatecode Technologies as my digital marketing company in India?",
        "answer": "Gatecode Technologies is a top digital marketing agency in India providing comprehensive SEO services, PPC campaign management, social media marketing, and dedicated SEO specialists."
      },
      {
        "question": "Can I hire an SEO specialist or PPC manager individually?",
        "answer": "Yes! You can hire dedicated SEO specialists, Google Ads managers, or content marketers for full-time or project-based marketing hiring."
      },
      {
        "question": "What digital marketing services do you provide?",
        "answer": "We provide Search Engine Optimization (SEO), Pay-Per-Click Advertising (PPC), Social Media Marketing (SMM), Content Marketing, Email Automation, and Conversion Rate Optimization (CRO)."
      }
    ],
    "related": [
      {
        "label": "Digital marketing",
        "href": "/services/digital-marketing",
        "note": "Search, social and email"
      },
      {
        "label": "SEO",
        "href": "/services/digital-marketing/seo",
        "note": "Rank for what buyers search"
      },
      {
        "label": "Lead generation",
        "href": "/services/digital-marketing/lead-generation",
        "note": "Qualified enquiries"
      }
    ]
  },
  {
    "slug": "e-commerce-cms",
    "name": "E-Commerce & CMS",
    "shape": "grid",
    "hero": {
      "title": "Build powerful e-commerce stores & easy-to-manage CMS websites",
      "lead": "We create scalable online stores and user-friendly CMS platforms that help you sell smarter, manage content easily, and grow your business faster."
    },
    "intro": "At Gatecode Technologies Pvt. Ltd., we specialize in building high-performance e-commerce websites and flexible CMS solutions tailored to your business needs. Whether you want to launch an online store or manage your website content without technical knowledge, we provide secure, scalable, and easy-to-use solutions that help you stay ahead in the digital market.",
    "offer": [
      {
        "title": "E-Commerce Website Development",
        "desc": "Custom online stores designed for seamless shopping experiences and high conversions."
      },
      {
        "title": "CMS Website Development",
        "desc": "User-friendly websites that allow you to manage content easily without coding knowledge."
      },
      {
        "title": "Shopping Cart & Checkout Integration",
        "desc": "Smooth and secure checkout systems to improve user experience and reduce cart abandonment."
      },
      {
        "title": "Payment Gateway Integration",
        "desc": "Secure payment solutions including UPI, cards, wallets, and international payment options."
      },
      {
        "title": "Product & Inventory Management",
        "desc": "Efficient systems to manage products, stock, pricing, and categories."
      },
      {
        "title": "Website Migration & Upgrade",
        "desc": "Upgrade or migrate your existing website to modern platforms without data loss."
      },
      {
        "title": "Performance Optimization",
        "desc": "Fast-loading websites to improve user experience and increase sales."
      },
      {
        "title": "Security & Maintenance",
        "desc": "Regular updates, backups, and security measures to protect your website."
      }
    ],
    "why": {
      "sub": "We build platforms that are not only visually appealing but also optimized for performance, sales, and easy management.",
      "items": [
        {
          "title": "Easy-To-Manage Content System",
          "image": "/images/img1.webp"
        },
        {
          "title": "Secure And Scalable Solutions",
          "image": "/images/img2.webp"
        },
        {
          "title": "Mobile-Friendly Design",
          "image": "/images/img3.webp"
        },
        {
          "title": "High Conversion-Focused Layouts",
          "image": "/images/img4.webp"
        },
        {
          "title": "Fast And Reliable Performance",
          "image": "/images/img5.webp"
        },
        {
          "title": "Ongoing Support & Maintenance",
          "image": "/images/img6.webp"
        }
      ]
    },
    "process": {
      "steps": [
        "Research & Strategy",
        "UI/UX Design",
        "Development",
        "Testing",
        "Launch",
        "Support"
      ],
      "video": "/videos/expertise_video.mp4",
      "poster": "/images/2.webp",
      "ld": {
        "name": "Gatecode Technologies E-Commerce & CMS Development Process",
        "description": "Watch our 6-step agile E-Commerce & CMS development process covering Research & Strategy, UI/UX Design, Development, Testing, Launch, and Support at Gatecode Technologies.",
        "uploadDate": "2026-01-15T08:00:00+05:30",
        "contentUrl": "https://www.gatecode.in/videos/expertise_video.mp4",
        "thumbnailUrl": [
          "https://www.gatecode.in/images/2.webp",
          "https://www.gatecode.in/images/digitalbg1.webp"
        ]
      }
    },
    "tech": [
      {
        "title": "E-Commerce Platforms",
        "items": [
          "Shopify",
          "WooCommerce",
          "Custom E-Commerce Solutions"
        ]
      },
      {
        "title": "CMS Platforms",
        "items": [
          "WordPress",
          "Custom CMS Development"
        ]
      },
      {
        "title": "Technologies",
        "items": [
          "HTML5",
          "CSS3",
          "JavaScript",
          "React.js",
          "PHP",
          "Node.js"
        ]
      },
      {
        "title": "Payment & Integration Tools",
        "items": [
          "Razorpay",
          "Stripe",
          "PayPal",
          "REST APIs",
          "API Integrations"
        ]
      }
    ],
    "service": {
      "type": "E-Commerce & CMS Development",
      "name": "E-Commerce & CMS Website Development Company in India",
      "description": "Premier e-commerce website development company in India allowing businesses to hire Shopify developers, WooCommerce developers, Magento developers, and custom CMS developers."
    },
    "faqs": [
      {
        "question": "Why should I choose Gatecode Technologies as my e-commerce website development company in India?",
        "answer": "Gatecode Technologies is a leading e-commerce website development company in India offering end-to-end e-commerce web development, CMS development, and dedicated developers for Shopify, WooCommerce, & Magento."
      },
      {
        "question": "Can I hire Shopify and WooCommerce developers individually?",
        "answer": "Yes! You can hire dedicated Shopify developers, hire WooCommerce developers, or hire Magento developers for full-time, hourly, or project-based engagement models."
      },
      {
        "question": "Do you offer mobile app development for e-commerce stores?",
        "answer": "Yes, as a specialized e-commerce app development company, we build native iOS/Android apps and cross-platform mobile shopping apps synced directly with your online store."
      }
    ],
    "related": [
      {
        "label": "CMS website development",
        "href": "/services/web-development/cms-website-development",
        "note": "WordPress and custom CMS"
      },
      {
        "label": "Custom website development",
        "href": "/services/web-development/custom-website-development",
        "note": "Stores built from scratch"
      },
      {
        "label": "Web development",
        "href": "/services/web-development",
        "note": "All web services"
      }
    ]
  }
];

export function getExpertise(slug: string): ExpertiseDoc {
  const doc = EXPERTISE.find((d) => d.slug === slug);
  if (!doc) throw new Error(`Unknown expertise page: ${slug}`);
  return doc;
}
