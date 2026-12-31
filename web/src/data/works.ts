// English works portfolio data. Five sections open into detailed work views.
// This file is the source of truth; Works.tsx only renders the data.
//
// Section fields:
//   id        Unique ID (used for Framer Motion shared layout animations)
//   no        Section number, such as '01'
//   title     Section title
//   tagline   Short text shown on the index row
//   items[]   Flat list of works: { name, meta?, tags?, link? }
//             Selecting an item opens a full-screen detail view. Optional fields include image, video, year, and desc.
//   groups[]  Grouped works (used instead of items): { heading, items: string[] }
//   awards[]  Optional award chips
//   footer    Optional line for technologies or notes

export interface WorkListItem {
  name: string;
  meta?: string;
  tags?: string[];
  link?: string;
  slug?: string;
}

export interface WorkGroup {
  heading: string;
  items: string[];
}

export interface WorkSection {
  id: string;
  no: string;
  title: string;
  tagline: string;
  items?: WorkListItem[];
  groups?: WorkGroup[];
  awards?: string[];
  footer?: string;
  contacts?: {
    name: "LinkedIn" | "GitHub" | "Medium" | "Curriculum Vitae (CV)";
    url: string;
  }[];
  caseStudy?: {
    role: string;
    company?: string;
    team?: string;
    delivery?: string;
    platform?: string;
    heroImage?: string;
    heroImages?: string[];
    heroDevice?: "iphone16";
    heroIcon?: boolean;
    heroBackground?: string;
    heroStatusColor?: string;
    heroStatusForeground?: string;
    projectCase?: {
      title: string;
      context: string;
      workflow: { title: string; detail: string }[];
      source?: string;
    };
    description: string;
    contributions: string[];
    outcomes: string[];
    link: string;
    award?: string;
    technologies?: string[];
  };
}

export interface WorksLang {
  title: string;
  closeLabel: string;
  openLabel: string;
  hint: string;
  awardsLabel: string;
  visitLabel: string;
  detailPlaceholder: string;
  phImageLabel: string;
  phButtonLabel: string;
  countLabel: (n: number) => string;
  sections: WorkSection[];
}

export const WORKS: Record<"en", WorksLang> = {
  en: {
    title: "Works",
    closeLabel: "Back",
    openLabel: "Explore",
    hint: "Keep scrolling",
    awardsLabel: "Awards",
    visitLabel: "Visit site",
    detailPlaceholder: "Your work description",
    phImageLabel: "Image / Video",
    phButtonLabel: "Link button",
    countLabel: (n) => `${n} works`,
    sections: [
      {
        id: "ad",
        no: "01",
        title: "Winnow",
        tagline: "AI-powered food waste tracking for smarter kitchens.",
        caseStudy: {
          role: "Frontend Developer",
          company: "Conexus Techlabs PVT LTD",
          heroImage: `${import.meta.env.BASE_URL}images/winnow/device.png`,
          team: "2",
          delivery: "Android & Web in Private Firmware",
          projectCase: {
            title: "From food waste images to reviewable logs",
            context:
              "We built Android and web applications for Winnow’s kitchen hardware. The applications receive food waste images from the device and help turn predictions into records that kitchen teams can review.",
            workflow: [
              {
                title: "Capture",
                detail:
                  "Receive the food waste image and associated disposal data from the Winnow device.",
              },
              {
                title: "Predict",
                detail:
                  "Use AI predictions to suggest the food item and its estimated cost for the waste log.",
              },
              {
                title: "Review",
                detail:
                  "Present the predicted items and prices in the Android and web interfaces so users can review the waste record.",
              },
            ],
            source: "https://www.winnowsolutions.com/",
          },
          technologies: [
            "React Native",
            "Git",
            "Jenkins",
            "XState",
            "Zustand",
            "RAG",
            "AI agents",
            "Playwright",
            "Sentry",
            "Google Play Console",
            "Web Build",
            "Private Firmware",
            "Javascript",
          ],
          description:
            "Winnow helps commercial kitchens track and reduce food waste. VisionAI records food disposal automatically, while Winnow Foresight predicts production needs. Used in more than 3,500 locations across 90 countries, the system helps clients reduce food waste by 50% and food costs by 2–8%.",
          contributions: [
            "Developed and managed the food waste analysis experience on kitchen devices.",
            "Built a retrieval augmented generation (RAG) workflow for product details and validation, including food validation with an AI agent.",
            "Used XState and Zustand to manage state and process AI data, improving application performance by 20%.",
            "Improved system reliability and maintainability, increasing issue resolution efficiency by 10%.",
          ],
          outcomes: [
            "Application performance improved by 20%.",
            "Greater reliability and maintainability increased issue resolution efficiency by 10%.",
          ],
          link: "https://www.winnowsolutions.com/",
        },
      },
      {
        id: "omed",
        no: "02",
        title: "OMED",
        tagline: "Connecting breath analysis to mobile health.",
        caseStudy: {
          role: "Frontend Developer",
          heroDevice: "iphone16",
          heroStatusColor: "#e8f2f0",
          heroImages: [
            `${import.meta.env.BASE_URL}images/omed/breath-session.png`,
          ],
          team: "2",
          delivery: "App Store & Google Play Store",
          company: "Conexus Techlabs PVT LTD",
          technologies: [
            "React Native",
            "Git",
            "Redux Toolkit",
            "React Query",
            "Sentry",
            "Bitrise",
            "App Store",
            "Play Store",
            "Test Flight",
            "Google Play Console",
            "Private Firmware",
            "Bluetooth",
            "TypeScript",
          ],
          description:
            "OMED Health pairs a handheld breath analyzer with a companion mobile app. The app guides users through sampling, records hydrogen and methane readings, and lets users log food, symptoms and lifestyle information alongside their results.",
          projectCase: {
            title: "Connecting a handheld analyzer to a mobile experience",
            context:
              "The companion app pairs with the breath analyzer over Bluetooth and receives measurements for review. The webinar describes a guided sampling flow and time stamped food, symptom and lifestyle logs. My frontend work focused on device communication, shared state and reducing repeated screen rendering.",
            workflow: [
              {
                title: "Pair and receive",
                detail:
                  "The app connects to the paired analyzer and receives its readings for review. I updated the Bluetooth manager that handles device communication.",
              },
              {
                title: "Guide and record",
                detail:
                  "The product guides users through sampling and records readings alongside food, symptom and lifestyle logs. I migrated shared state from React Context to Redux Toolkit.",
              },
              {
                title: "Review results",
                detail:
                  "Users can review saved measurements in the app. I introduced shared hooks to reduce repeated rendering and duplicated screen logic.",
              },
            ],
            source: "https://omedhealth.com/",
          },
          contributions: [
            "Migrated shared state from React Context to Redux Toolkit to simplify updates across screens. The estimated efficiency improvement was 40%.",
            "Updated the Bluetooth manager for analyzer communication and introduced shared hooks to reduce repeated screen rendering, with a potential performance improvement of up to 30%.",
          ],
          outcomes: [
            "Shared state changes were estimated to improve app efficiency by 40%.",
            "Reducing repeated screen rendering offered a potential performance gain of up to 30%.",
          ],
          link: "https://play.google.com/store/apps/details?id=com.owlstone.omed&hl=en",
        },
      },
      {
        id: "nattyhatty",
        no: "03",
        title: "Natty Hatty",
        tagline: "Bringing sports, schedules, and families together.",
        caseStudy: {
          role: "React Native Developer",
          heroDevice: "iphone16",
          heroIcon: true,
          heroStatusColor: "#fafafa",
          heroStatusForeground: "#111111",
          heroImages: [
            `${import.meta.env.BASE_URL}images/natty-hatty/icon.png`,
          ],
          company: "Natty Hatty PVT LTD",
          team: "3",
          delivery: "App Store & Google Play Store",
          technologies: [
            "React Native",
            "Git",
            "TypeScript",
            "Appium",
            "Sentry",
            "App Store",
            "Play Store",
            "Test Flight",
            "Google Play Console",
            "TypeScript",
            "Pay-U Payment SDK",
            "Redux Toolkit",
            "React Query",
          ],
          description:
            "Natty Hatty helps families find local sports programs and facilities. Parents can register for programs, book spaces and keep track of events in one app. Coaches and clubs use the wider platform to manage teams and schedules.",
          projectCase: {
            title: "Helping families manage sports activities",
            context:
              "The mobile app brings registrations, bookings, calendars and messages together. My work focused on building the React Native screens and keeping the app useful for families managing more than one activity.",
            workflow: [
              {
                title: "Find and register",
                detail:
                  "Families can find a program or facility and register for an activity.",
              },
              {
                title: "Manage the schedule",
                detail:
                  "The app shows events in a shared calendar. I worked on the calendar and synced schedules with the device calendar on iOS and Android.",
              },
              {
                title: "Stay in touch",
                detail:
                  "I worked on real time chat for direct messages and group conversations.",
              },
            ],
            source: "https://nattyhatty.com/",
          },
          contributions: [
            "Used TypeScript and worked with the designer to improve the app screens.",
            "Set up automated build and release workflows with Git.",
            "Set up Appium testing.",
            "Built the app calendar and synced events with iOS and Android calendars.",
            "Worked on direct messages and group chat.",
          ],
          outcomes: [
            "Testing and delivery time decreased by up to 40%.",
            "Families could keep activity schedules in sync with their phone calendars and stay in touch through direct and group conversations.",
          ],
          link: "https://apps.apple.com/us/app/natty-hatty/id1671750048",
        },
      },
      {
        id: "megathy",
        no: "04",
        title: "Megathy",
        tagline:
          "Grocery and food delivery with secure payments and order tracking.",
        caseStudy: {
          role: "React Native Developer",
          company: "Logistic Infotech PVT LTD",
          team: "Sole developer",
          delivery: "App Store & Google Play Store",
          heroImages: [
            `${import.meta.env.BASE_URL}images/megathy/home.png`,
            `${import.meta.env.BASE_URL}images/megathy/checkout.png`,
          ],
          technologies: [
            "React Native",
            "Git",
            "Jest",
            "PayFort SDK",
            "Sentry",
            "App Store",
            "Play Store",
            "Firebase Analytics",
            "iOS Native Module",
            "Javascript",
            "Redux Saga",
          ],
          description:
            "Megathy is a grocery and food delivery app in Saudi Arabia. Customers can browse products, choose a delivery time, pay by cash or card and track their order on a map.",
          projectCase: {
            title: "From shopping to delivery",
            context:
              "I migrated the native app to React Native as the sole developer. The app needed to support everyday grocery orders and bulk purchases for restaurants and other businesses.",
            workflow: [
              {
                title: "Browse products",
                detail:
                  "Customers browse categories and offers, then select the items and quantities they need.",
              },
              {
                title: "Place an order",
                detail:
                  "Customers choose an address, select a delivery time and pick a payment method. I created a React Native package for the PayFort payment SDK.",
              },
              {
                title: "Track delivery",
                detail:
                  "Customers can follow their order on a map. I reviewed the existing app flows and used Jest and TypeScript to help improve performance.",
              },
            ],
            source: "https://www.logisticinfotech.com/megathy/",
          },
          contributions: [
            "Independently migrated the native application to React Native.",
            "Created a React Native package for the PayFort native SDK and published it to npm.",
            "Reviewed the existing flows, resolved performance issues and introduced Jest tests and TypeScript.",
            "Released the application to the Android and iOS stores.",
          ],
          outcomes: [
            "App efficiency improved by up to 30%.",
            "Customers could use the migrated app on both iOS and Android.",
          ],
          award: "Best Performer in the organization for this project",
          link: "https://apps.apple.com/in/app/megathy-%D9%85%D9%82%D8%A7%D8%B6%D9%8A/id1227682497",
        },
      },
      {
        id: "meditation-moves",
        no: "05",
        title: "Meditation Moves",
        tagline:
          "Guided Tai Chi and Qigong sessions for mindful movement and breathing.",
        caseStudy: {
          role: "React Native Developer",
          heroDevice: "iphone16",
          company: "Logistic Infotech PVT LTD",
          team: "Sole developer",
          delivery: "App Store and Google Play",
          heroImages: [
            `${import.meta.env.BASE_URL}images/meditation-moves/session.png`,
          ],
          technologies: [
            "Firebase Realtime Database",
            "Firebase Crashlytics",
            "Firebase Analytics",
            "In-app purchases",
            "React Native",
            "Git",
            "Detox",
            "App Store",
            "Play Store",
            "Test Flight",
            "Google Play Console",
            "TypeScript",
            "Redux Saga",
          ],
          description:
            "Meditation Moves offers short guided sessions using Tai Chi and Qigong. Master Li teaches breathing and body alignment through movement. The app is now listed as PulseQi on the App Store.",
          projectCase: {
            title: "Guided movement on mobile",
            context:
              "The app lets people follow short movement sessions on their phones. My work covered video and music playback, data storage, purchases and app releases.",
            workflow: [
              {
                title: "Choose a session",
                detail:
                  "Users choose a guided session and follow the movement and breathing instructions.",
              },
              {
                title: "Play the session",
                detail:
                  "I built the video and music player for Android so users could follow the audio and movement together.",
              },
              {
                title: "Manage access",
                detail:
                  "I added in app purchases for iOS and Android and maintained the app releases in both stores.",
              },
            ],
            source: "https://www.logisticinfotech.com/meditation-moves/",
          },
          contributions: [
            "Built an Android compatible video and music player for guided meditation sessions.",
            "Used Firebase Realtime Database for app data.",
            "Implemented in-app purchases for iOS and Android.",
            "Maintained the app in the iOS and Android stores.",
          ],
          outcomes: [
            "Development costs decreased by 50% with Firebase Realtime Database.",
            "Users could follow guided sessions with synchronized video and music on Android.",
          ],
          link: "https://apps.apple.com/us/app/pulseqi-tai-chi-meditation/id1281030921",
        },
      },
      {
        id: "contact",
        no: "06",
        title: "Get in Touch",
        tagline: "Find me online",
        contacts: [
          {
            name: "LinkedIn",
            url: "https://www.linkedin.com/in/jay-thummar-0494b998",
          },
          { name: "GitHub", url: "https://github.com/jaythummar85/" },
          { name: "Medium", url: "https://medium.com/@iamdevjay" },
          {
            name: "Curriculum Vitae (CV)",
            url: `${import.meta.env.BASE_URL}cv/resume.pdf`,
          },
        ],
      },
    ],
  },
};

// Section covers appear at full card height on the left side of each horizontal gallery card.
// Put them under public/works/covers/. Missing images use a numbered gradient placeholder.
export const SECTION_COVERS: Record<string, string> = {
  ad: `${import.meta.env.BASE_URL}works/covers/ad.jpg`,
};

// Count works in a section (items or grouped items) for the index row hover state.
export function sectionCount(section: WorkSection): number {
  if (section.items) return section.items.length;
  if (section.groups)
    return section.groups.reduce((n, g) => n + g.items.length, 0);
  return 0;
}
