import { Instagram, Linkedin, Mail, Github } from "lucide-react";
import { Company, Client, PastProject } from "@/types";
export const footerSections = [
  {
    title: "About",
    links: [
      {
        text: "About Us",
        href: "#about",
      },
      {
        text: "Executive Board",
        href: "#team",
      },
    ],
  },
  {
    title: "Programs",
    links: [
      {
        text: "Projects",
        href: "/#projects",
      },
    ],
  },
  {
    title: "Resources",
    links: [
      {
        text: "Newsletter",
        href: "/newsletter",
      },
      {
        text: "Get Involved",
        href: "#about",
      },
    ],
  },
];

export const socialMediaLinks = [
  {
    icon: Instagram,
    link: "https://www.instagram.com/disc_nu/",
    label: "Instagram",
  },
  {
    icon: Linkedin,
    link: "https://www.linkedin.com/company/northwestern-develop-innovation-for-social-change-disc/",
    label: "LinkedIn",
  },
  {
    icon: Mail,
    link: "mailto:disc@u.northwestern.edu",
    label: "Email",
  },
  {
    icon: Github,
    link: "https://github.com/DISC-NU",
    label: "Github",
  },
];

export const clients: Client[] = [
  {
    name: "Chicago Furniture Bank",
    logo: {
      type: "image",
      src: "/cfb.jpg",
    },
    website: "https://chicagofurniturebank.org/",
  },
  {
    name: "Good news Partners",
    logo: {
      type: "image",
      src: "/good-news-partners.png",
    },
    website: "https://www.goodnewspartners.org/",
  },
  {
    name: "Kids in Danger",
    logo: {
      type: "image",
      src: "/kid-logo-header.png",
    },
    website: "https://www.facebook.com/kidsindanger/",
  },
  {
    name: "Urban Tables",
    logo: {
      type: "image",
      src: "/urban-tables.png",
    },
    website: "https://www.urbantableschicago.com",
  },
  {
    name: "World Relief Chicago",
    logo: {
      type: "image",
      src: "/world-relief.png",
    },
    website: "https://worldreliefchicago.org/",
  },
  {
    name: "Sokana Collective",
    logo: {
      type: "image",
      src: "/sokana-collective.png",
    },
    website: "https://www.sokanacollective.com",
  },
  {
    name: "Institute for Therapy through the Arts",
    logo: {
      type: "image",
      src: "/ita.png",
    },
    website: "https://itachicago.org",
  },
  {
    name: "Avery's Helpful Hair Kit",
    logo: {
      type: "image",
      src: "/averys.png",
    },
    website: "https://www.averyshelpfulhairkits.com/",
  },
  {
    name: "North Shore Senior Center",
    logo: {
      type: "image",
      src: "/nssc.jpg",
    },
    website: "https://www.nssc.org/",
  },
  {
    name: "Clark Street Bird Sanctuary",
    logo: {
      type: "image",
      src: "/csbs.jpeg",
    },
    website: "https://clarkstreetbeachbirdsanctuary.org/",
  },
  {
    name: "Climate Action Evanston",
    logo: {
      type: "image",
      src: "/clark.png",
    },
    website: "https://www.climateactionevanston.org/",
  },
  {
    name: "The Recyclery",
    logo: {
      type: "image",
      src: "/recyclery.png",
    },
    website: "https://www.therecyclery.org/",
  },
  {
    name: "Trash People",
    logo: {
      type: "image",
      src: "/trashpeople.png",
    },
    website: "https://www.trashpeople.org",
  },
  {
    name: "Reparations Stakeholders Authority of Evanston",
    logo: {
      type: "image",
      src: "/rsae_logo.png",
    },
    website: "https://rsaevanston.org/",
  },
  {
    name: "C&W Market Foundation",
    logo: {
      type: "image",
      src: "/c&w.png",
    },
    website: "https://www.cwmarketfoundation.org/",
  },
  {
    name: "Juleya Woodson",
    logo: {
      type: "image",
      src: "/juleyawoodson.jpg",
    },
    website: "https://www.facebook.com/Ihopetheyunderstand/",
  },
  {
    name: "YWCA",
    logo: {
      type: "image",
      src: "/ywca.png",
    },
    website: "https://www.ywca.org",
  },
];

export const companies: Company[] = [
  {
    name: "Salesforce",
    logo: {
      type: "image",
      src: "/salesforce.png",
    },
    website: "https://www.salesforce.com/",
  },
  {
    name: "Group One Trading",
    logo: {
      type: "image",
      src: "/group_one.jpeg",
    },
    website: "https://www.group1.com/",
  },
  {
    name: "Citadel",
    logo: {
      type: "image",
      src: "/citadel.png",
    },
    website: "https://www.citadel.com/",
  },
  {
    name: "Amazon",
    logo: {
      type: "image",
      src: "/amazon.png",
    },
    website: "https://www.amazon.com/",
  },
  {
    name: "Google",
    logo: {
      type: "image",
      src: "/google.png",
    },
    website: "https://www.google.com/",
  },
  {
    name: "Microsoft",
    logo: {
      type: "image",
      src: "/microsoft.png",
    },
    website: "https://www.microsoft.com/",
  },
  {
    name: "Roblox",
    logo: {
      type: "image",
      src: "/roblox.png",
    },
    website: "https://www.roblox.com/",
  },
  {
    name: "Splunk",
    logo: {
      type: "image",
      src: "/splunk.png",
    },
    website: "https://www.splunk.com/",
  },
  {
    name: "Rubrik",
    logo: {
      type: "image",
      src: "/rubrik.png",
    },
    website: "https://www.rubrik.com/",
  },
  {
    name: "Boston Consulting Group",
    logo: {
      type: "image",
      src: "/bcg.png",
    },
    website: "https://www.bcg.com/",
  },
  {
    name: "Capital One",
    logo: {
      type: "image",
      src: "/capital_one.png",
    },
    website: "https://www.capitalone.com/",
  },
  {
    name: "OmniSOC",
    logo: {
      type: "image",
      src: "/omni.png",
    },
    website: "https://www.omnisoc.com/",
  },
  {
    name: "Uline",
    logo: {
      type: "image",
      src: "/uline.png",
    },
    website: "https://www.uline.com/",
  },
  {
    name: "Epsilon3",
    logo: {
      type: "image",
      src: "/ep3.png",
    },
    website: "https://www.epsilon3.io/",
  },
  {
    name: "Databricks",
    logo: {
      type: "image",
      src: "/databricks.png",
    },
    website: "https://www.databricks.com/",
  },
  {
    name: "Relativity",
    logo: {
      type: "image",
      src: "/relativity.svg",
    },
    website: "https://www.relativity.com/",
  },
];

export const teamMembers = [
  {
    position: "Co-President",
    name: "Brock Brown",
    grade: "Senior",
    background: "Computer Science",
    image: "/brock.jpg",
    social: {
      linkedin: "https://www.linkedin.com/in/brock-brown-058216221/",
      instagram: "https://www.instagram.com/bbrockbrown/",
      github: "https://github.com/bbrockbrown",
    },
  },
  {
    position: "Co-President",
    name: "Christian Lee",
    grade: "Senior",
    background: "Computer Science",
    image: "/christian.JPG",
    social: {
      linkedin: "https://www.linkedin.com/in/christian-lee-b429032a9/",
      instagram: "https://www.instagram.com/chrinatto/",
      github: "https://github.com/appleseedcarrot",
    },
  },
  {
    position: "Co-President",
    name: "Paula Fregene",
    grade: "Senior",
    background: "Computer Science",
    image: "/paula.jpg",
    social: {
      linkedin: "https://www.linkedin.com/in/paulafregene/",
      instagram: "https://www.instagram.com/iam_paulaaaa/",
      github: "https://github.com/paulafregene",
    },
  },
  {
    position: "VP Finance",
    name: "Ejean Kuo",
    grade: "Senior",
    background: "Computer Science, English",
    image: "/ejean.jpeg",
    social: {
      linkedin: "https://www.linkedin.com/in/ejeankuo/",
      instagram: "https://www.instagram.com/ejeankuo/",
      github: "https://github.com/ejeankuo",
    },
  },
  {
    position: "VP Marketing",
    name: "Jazlyn Ho",
    grade: "Junior",
    background: "Computer Science, Viola",
    image: "/jazlyn.jpg",
    social: {
      linkedin: "https://www.linkedin.com/in/jazlyn-ho/",
      instagram: "https://www.instagram.com/jazlynh.o/",
      github: "https://github.com/jazlynho2028",
    },
  },
  {
    position: "VP Business Development",
    name: "Abigail Anton",
    grade: "Junior",
    background: "Computer Science",
    image: "/abigail.png",
    social: {
      linkedin: "https://www.linkedin.com/in/abianton/",
      instagram: "https://www.instagram.com/charientism_/",
      github: "",
    },
  },
  {
    position: "VP Member Development",
    name: "Paul Kim",
    grade: "Senior",
    background: "Computer Science",
    image: "/paul.jpg",
    social: {
      linkedin: "https://www.linkedin.com/in/pauljsk/",
      instagram: "https://www.instagram.com/p_js.k/",
      github: "",
    },
  },
  {
    position: "VP Member Development",
    name: "Kaytie Chung",
    grade: "Senior",
    background: "Computer Science",
    image: "/kaytie.png",
    social: {
      linkedin: "https://www.linkedin.com/in/kaytlyn-chung-4706162a8/",
      instagram: "https://www.instagram.com/kaytie.chung/",
      github: "",
    },
  },
  {
    position: "Technical Lead",
    name: "Diego Perez-Aguilar",
    grade: "Junior",
    background: "Computer Science",
    image: "/diego.png",
    social: {
      linkedin: "https://www.linkedin.com/in/diego-purr-agua/",
      instagram: "https://www.instagram.com/deeaygop/",
      github: "https://github.com/dpdoescode",
    },
  },
  {
    position: "Technical Lead",
    name: "Devon Lai",
    grade: "Senior",
    background: "Computer Science",
    image: "/devon.jpeg",
    social: {
      linkedin: "https://www.linkedin.com/in/devon-lai/",
      instagram: "https://www.instagram.com/devon_lai_/",
      github: "https://github.com/devlai23",
    },
  },
  {
    position: "Technical Lead",
    name: "Sadeel Odi",
    grade: "Sophomore",
    background: "Computer Science",
    image: "/sadeel.png",
    social: {
      linkedin: "https://www.linkedin.com/in/sadeel-odi-225b79281/",
      instagram: "https://www.instagram.com/sadeelodie/",
      github: "",
    },
  },
  
];

export const pastExecMembers = [
  {
    position: "Co-President",
    name: "Joanna Soltys",
    year: "2025–26",
    image: "/joanna.JPEG",
    social: {
      linkedin: "https://www.linkedin.com/in/joanna-soltys/",
      instagram: "https://www.instagram.com/jothesmolbean/",
      github: "https://github.com/jmsoltys",
    },
  },
  {
    position: "Co-President",
    name: "Aanand Patel",
    year: "2025–26",
    image: "/annand.jpg",
    social: {
      linkedin: "https://www.linkedin.com/in/aanand-patel1/",
      instagram: "https://www.instagram.com/aanandpatel123/",
      github: "https://github.com/aanandp123",
    },
  },
  {
    position: "VP Business Development",
    name: "Yong-yu Huang",
    year: "2025–26",
    image: "/yong-yu.JPEG",
    social: {
      linkedin: "https://www.linkedin.com/in/yong-yuhuang/",
      instagram: "https://www.instagram.com/yongs.h/",
      github: "https://github.com/yongssh",
    },
  },
  {
    position: "Technical Lead",
    name: "Vihaan Shah",
    year: "2025–26",
    image: "/vihaan.jpg",
    social: {
      linkedin: "https://www.linkedin.com/in/shah-vihaan/",
      instagram: "https://www.instagram.com/vihaanshah26/",
      github: "https://github.com/vihaanshah26",
    },
  },
  {
    position: "Co-President",
    name: "Rachel Yao",
    year: "2024–25",
    image: "/rachel.JPG",
    social: {
      linkedin: "https://www.linkedin.com/in/rachellyao/",
      instagram: "https://www.instagram.com/rachellyao/",
      github: "https://github.com/rachelya0",
    },
  },
  {
    position: "Co-President",
    name: "Blake Hu",
    year: "2024–25",
    image: "/blake.jpeg",
    social: {
      linkedin: "https://www.linkedin.com/in/blakehy/",
      instagram: "https://www.instagram.com/blonkagram/",
      github: "https://github.com/blake-hu",
    },
  },
  {
    position: "VP Business Development",
    name: "Jacky Zhang",
    year: "2024–25",
    image: "/jacky.jpeg",
    social: {
      linkedin: "https://www.linkedin.com/in/jackyz21/",
      instagram: "https://www.instagram.com/jackyzhang1219/",
      github: "https://github.com/JackyZhang1219",
    },
  },
  {
    position: "Technical Lead",
    name: "Amy Liao",
    year: "2024–25",
    image: "/amy.jpg",
    social: {
      linkedin: "https://www.linkedin.com/in/amyzliao/",
      instagram: "https://www.instagram.com/ammmy_liao/",
      github: "https://github.com/amyzliao",
    },
  },
  {
    position: "Technical Lead",
    name: "Ethan Pineda",
    year: "2024–25",
    image: "/ethan2.jpeg",
    social: {
      linkedin: "https://www.linkedin.com/in/ethanpineda/",
      instagram: "https://www.instagram.com/ethanpinedaa_____________/",
      github: "https://github.com/ethanpaneraa",
    },
  },
];

export const projects = [
  {
    title: "611 Collective - Customer Relationship Management Service",
    mission:
      "611 Collective is a one-stop shop in Evanston offering pantry staples, fresh food, household essentials, and like-new clothing and goods, all 100% donated and curated to feel like a store.",
    description:
      "Replace scattered spreadsheets, Calendly sign-ups, and paper forms with a single CRM-like platform. Staff can track financial \
      donations and statistics on shoppers, volunteers, and items given away, with different access levels for different user groups. \
      The platform manages email templates and groups so the team can send newsletters and announcements to donors, shoppers, and \
      volunteers, and links everyone to waivers and other required forms.",
    tech: "N/A",
    link: "https://www.our611.org/",
    image_url: "/611-collective.png",
  },
  {
    title: "New Trier Township - Grant Tracking Database",
    mission:
      "New Trier Township governs the social safety networks for Wilmette, Winnetka, and parts of Glenview, awarding about $1.8 million in grants each year to partner agencies.",
    description:
      "Replace a paper and email-based process with a centralized web platform where the Township's partner agencies log in to apply for \
      funding once per fiscal year and report their impact every quarter. Agencies enter metrics like residents served at free or reduced \
      rates, units of service, cost per unit of service, and waitlist size, with deadlines set by Township staff. A staff dashboard \
      compares impact across life stages, disability, and mental health programs to help guide funding decisions.",
    tech: "N/A",
    link: "https://www.newtriertownship.com/",
    image_url: "/new-trier-township.png",
  },
  {
    title: "You B4 Me - Donor Management System",
    mission:
      "You B4 Me provides meals, groceries, clothing, and hygiene essentials to underserved individuals and families.",
    description:
      "Replace manual donor spreadsheets with an automated donor management system that tracks individual donors and corporate sponsors, \
      what they gave, and how to reach them. The platform sends donation thank-you emails and receipts automatically, handles corporate \
      sponsorship inquiries and volunteer registration, and makes it easy to send event announcements and newsletters to supporters.",
    tech: "N/A",
    link: "https://www.youb4me.org/",
    image_url: "/youb4me.png",
  },
  {
    title: "Jens Jensen Garden - Garden Content Management System",
    mission:
      "Located at the Harley Clarke Mansion, a historical house and community hub in Evanston, Jens Jensen Garden is a garden focused on education about landscaping and native plants.",
    description:
      "Build a content management system that powers a self-guided interpretive experience of the garden. Staff can create and edit pages \
      with botanical and historical information, assign each page to a location in the garden, and maintain a living list of the species \
      currently growing there. Stretch goals include QR codes placed around the garden that open each location's page, and plant \
      identification from a phone's camera through an API like iNaturalist.",
    tech: "N/A",
    link: "https://www.jensengardens.org/",
    image_url: "/jens-jensen-garden.png",
  },
  {
    title: "Evanston Made - Artist Directory Website",
    mission:
      "Evanston Made is a non-profit supporting local artists in Evanston. They help sell and advertise their work and maintain profiles for the different artists so that they can be discovered.",
    description:
      "Build a mobile-friendly artist directory where Evanston residents can browse local artists by name or medium and find where to \
      buy their work, including by location. Member artists can create and update their own profiles to increase their visibility, \
      while all sales continue through Evanston Made's existing platforms. They would especially like a designer focused on the project's UI!",
    tech: "N/A",
    link: "https://evanstonmade.org/",
    image_url: "/evanston-made.png",
  },
  {
    title: "Edible Evanston - Donor Management System",
    mission:
      "Edible Evanston is a volunteer-run organization that supports people growing and sharing local food, from backyard gardens to fruit trees.",
    description:
      "Replace spreadsheets and hard-to-sort exports with a donor and membership management system. Staff can sort and filter members \
      and donors, see which activities each person is interested in, and invite them to volunteer for those activities. The platform \
      also manages emails and receipts, including automatic receipts for donations toward specific items like trees, signs, and classes.",
    tech: "N/A",
    link: "https://edibleevanston.org/",
    image_url: "/edible-evanston.png",
  },
  {
    title: "Avery's Helpful Hair Kits - Inventory Tracking System",
    mission:
      "Avery's Helpful Hair Kits provides specialized haircare kits for children in foster care who have highly-textured curly hair, assembled by volunteers at kit assembly parties.",
    description:
      "Replace inventory notes kept on a phone with a barcode-based tracking system. Volunteers scan product boxes to update inventory \
      automatically, and the system calculates how many hair kits can be assembled at a given time and what more needs to be ordered. \
      The organization has distributed 1,200 kits in three years, and this tool will help them plan assembly events as they grow.",
    tech: "N/A",
    link: "https://www.averyshelpfulhairkits.com/",
    image_url: "/averys.png",
  },
];

// Shown in "Previous Client Projects" on the landing page, newest first.
// A project without `media` shows text only.
export const pastProjects: PastProject[] = [
  {
    client: "Evanston Animal Shelter",
    website: "https://evanstonanimalshelter.net/",
    description:
      "Evanston Animal Shelter runs a pet food pantry that provides free pet food to community members in need. DISCover Program alumni built a user-friendly platform where clients can request food and staff can manage inventory, while collecting valuable data such as distribution frequency, client demographics, and pounds of food given out.",
    media: {
      type: "video",
      src: "https://drive.google.com/file/d/1it_4_VFJN3mIAvlFYbn57Kpjk430Dufq/view?usp=sharing",
    },
  },
  {
    client: "Kids in Danger",
    website: "https://www.facebook.com/kidsindanger/",
    description:
      "Kids in Danger is a nonprofit committed to protecting children by advocating for product safety. DISCover Program alumni rebuilt and improved their Chrome extension into a fully functional tool that uses Consumer Product Safety Commission data to show up-to-date product safety information and recall history while shopping online.",
    media: {
      type: "video",
      src: "https://drive.google.com/file/d/15_OmttG--esryOfxZARS69HrFy8RWOeE/view?usp=sharing",
    },
  },
  {
    client: "Climate Action Evanston",
    website: "https://www.climateactionevanston.org/",
    description:
      "Climate Action Evanston is a nonprofit that collaborates with the city, local businesses, environmental organizations, and residents to accelerate climate action in Evanston. DISCover Program alumni built a platform to log and highlight their impact across three areas: people, policy, and place.",
    media: {
      type: "screenshots",
      srcs: ["/climate-action-landpage.png", "/climate-action-form.png"],
    },
  },
  {
    client: "Books & Breakfast",
    website: "https://www.booksbreakfast.org",
    description:
      "A mobile application designed to streamline operations for a local before-school program that provides nutritious meals and academic support to elementary school students. Through close collaboration with program staff and volunteers, we created an intuitive interface that helps track attendance, manage meal planning, and coordinate volunteer schedules.",
    media: { type: "phone", src: "/books_and_breakfast.png" },
  },
];
