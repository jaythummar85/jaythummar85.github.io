export interface ResumeGroup {
  heading?: string;
  logo?: string;
  logoImg?: string;
  sub?: string;
  link?: string;
  items?: string[];
  links?: { id: string; label: string; href: string }[];
}
export interface ResumeEntry {
  period: string;
  place: string;
  role?: string;
  logo?: { src: string; alt: string; background?: string; padding?: number };
  points?: string[];
  groups?: ResumeGroup[];
}

export const RESUME: Record<"en", { title: string; entries: ResumeEntry[] }> = {
  en: {
    title: "Résumé",
    entries: [
      {
        period: "2012 – 2016",
        place: "Gujarat Technical University",
        role: "B.E. in Electronic & Communication",
      },
      {
        period: "2017 – 2020",
        place: "Logistic Infotech PVT LTD",
        role: "React Native Developer",
        logo: {
          src: `${import.meta.env.BASE_URL}images/logistic-infotech.svg`,
          alt: "Logistic Infotech",
          background: "#ffffff",
        },
        points: [
          "Led a project involving five stakeholders, ensuring effective collaboration, timely delivery, and alignment with project objectives.",
          "Designed, developed, tested, and debugged cross-platform mobile applications using React Native, TypeScript, and native iOS technologies, delivering reliable and maintainable solutions.",
          "Implemented advanced state management solutions using Redux Toolkit, Redux Thunk, and Redux Saga. Developed custom native modules and modernized application architectures to meet evolving business requirements.",
          "Managed application releases to the Apple App Store and Google Play Store, standardized applications across multiple brands, and optimized performance to ensure consistent user experiences.",
          "Contributed to the architecture and development of large-scale fintech, lifestyle, and social media applications, improving scalability, maintainability, and overall application quality.",
          "Leveraged TypeScript, automated UI testing, and performance optimization techniques to improve user experience ratings by 55% and application performance scores by 30%.",
        ],
      },
      {
        period: "2020 – 2022",
        place: "Tark Technology",
        role: "React Native Developer Cum Project Lead",
        logo: {
          src: `${import.meta.env.BASE_URL}images/tark.svg`,
          alt: "Tark Technology",
          background: "transparent",
        },
        points: [
          "Project Lead · team of 6",
          "Led cross-functional teams of up to 10 members, managing project planning, development, and delivery while ensuring alignment with client requirements and business objectives.",
          "Designed scalable React Native application architectures, implemented Nx monorepo solutions, and streamlined multi-application development to improve code reuse, maintainability, and resource efficiency.",
          "Enhanced application performance and reliability through automated testing using Jest, Mocha, and Appium, while improving code quality and reducing development time by up to 25%.",
          "Implemented CI/CD pipelines, Fastlane automation, and automated testing and build processes, reducing development time by 30% and streamlining release workflows.",
          "Migrated projects to TypeScript, modernized existing React Native applications, and stayed current with the latest framework updates to improve type safety, maintainability, and long-term scalability.",
          "Coordinated development workflows using Jira, Slack, GitHub, and Google Docs; mentored interns, explored cloud solutions such as Microsoft Azure, and collaborated on delivering high-quality mobile applications across utility, lifestyle, and social media domains.",
        ],
      },
      {
        period: "2022 – 2024",
        place: "Natty Hatty PVT LTD",
        role: "React Native Developer Cum Project Lead",
        logo: {
          src: `${import.meta.env.BASE_URL}images/natty-hatty/logo.svg`,
          alt: "Natty Hatty PVT LTD",
          background: "transparent",
          padding: 0,
        },
        points: [
          "Developed and launched an innovative sports team management tool, streamlining scheduling, communication, and facility bookings, reduced administrative workload by 40% and increased team efficiency by 25%.",
          "Managing complex designs and creating reusable design elements reduces development time by 40%.",
        ],
      },
      {
        period: "2024 – Now",
        place: "Conexus Techlabs PVT LTD",
        role: "React Native Developer Cum Project Lead",
        logo: {
          src: `${import.meta.env.BASE_URL}images/conexus.svg`,
          alt: "Conexus Tech Labs PVT LTD",
          background: "#202323",
        },
        points: [
          "Gained hands-on experience working with Bluetooth and AI-configured devices.",
          "Efficiently managed the Bluetooth Manager, handling Bluetooth data through state management.",
          "Upgraded the project from an earlier version to the latest release, improving debugging efficiency by 50% and enabling faster identification and resolution of errors.",
        ],
      },
    ],
  },
};

export const SOCIAL_LINKS = [
  {
    id: "douyin",
    label: "Douyin",
    href: "https://www.douyin.com/user/MS4wLjABAAAAlmQDgHf0NlbsjrfWENm8LyrIikxSRRq7mzlzQSIStQJkV7Ju52B6A55zw5TUDU5d",
  },
  {
    id: "bilibili",
    label: "Bilibili",
    href: "https://space.bilibili.com/275344092?spm_id_from=333.937.0.0",
  },
  {
    id: "xiaohongshu",
    label: "Xiaohongshu",
    href: "https://www.xiaohongshu.com/user/profile/5ceba8c8000000000502fd69",
  },
];
