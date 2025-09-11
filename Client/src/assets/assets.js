// Importing logos and icons
import arrow_icon from "./arrow_icon.svg";
import close_icon from "./close_icon.svg";
import dashboardIcon from "./dashboardIcon.svg";
import eye_close_icon from "./eye_close_icon.svg";
import eye_icon from "./eye_icon.svg";
import listIcon from "./listIcon.svg";
import listIconColored from "./listIconColored.svg";
import menu_icon from "./menu_icon.svg";
import search_icon from "./search_icon.svg";
import star_icon from "./star-icon.svg"

// Social logos
import facebook_logo from "./facebook_logo.svg";
import instagram_logo from "./instagram_logo.svg";
import twitter_logo from "./twitter_logo.svg";
import gmail_logo from "./gmail_logo.svg";

// Company logos
import camtel_logo from "./camtel_logo.png";
import canal_logo from "./canal_logo.png";
import eneo_logo from "./eneo_logo.png";
import eneo_cameroon_logo from "./eneo_cameroon_logo.jpg";
import mtn_logo from "./mtn_logo.jpeg";
import orange_logo from "./orange_logo.png";

// App logo
import app_logo from "./logo.png";

// Testimonial image
import testi1 from "./user_profile.png";
import testi2 from "./testimonial_image_1.png"
import testi3 from "./testimonial_image_2.png"

// Background image
import background from "./gridBackground.png"


// Export all assets
export const assets = {
  arrow_icon,
  close_icon,
  dashboardIcon,
  eye_close_icon,
  eye_icon,
  listIcon,
  listIconColored,
  menu_icon,
  search_icon,
  star_icon,

  // social
  facebook_logo,
  instagram_logo,
  twitter_logo,
  gmail_logo,

  // companies
  camtel_logo,
  canal_logo,
  eneo_logo,
  eneo_cameroon_logo,
  mtn_logo,
  orange_logo,

  // app logo
  app_logo,

  // tesimonial images
  testi1,
  testi2,
  testi3,

  //background
  background,
};

// Menu links
export const menuLinks = [
  { name: "Home", path: "/" },
  { name: "Companies", path: "/Companies" },
  { name: "Complaints", path: "/Complaints" },
];

// Companies list with enriched details
export const companies = [
  {
    name: 'Orange',
    slug: 'orange',
    logo: orange_logo,
    description: 'Orange S.A. – a French multinational telecommunications corporation operating mobile, internet, and banking services in many countries.',
    about: 'Orange Cameroon is a major player in the telecommunications sector in Cameroon. With a strong focus on innovation, the company offers mobile, landline, high-speed internet, and Orange Money services to millions of customers across the country.',
    contact: {
      website: 'https://www.orange.cm',
      headquarters: 'Boulevard de la Liberté, Akwa, Douala, Cameroon',
      customerService: '8900 (Orange customers)',
      otherNetworks: '699 900 555',
      email: 'supportclients.orangemoney@orange.com',
    },
    commonIssues: [
      'Billing Issues',
      'Service Interruption',
      'Customer Support',
      'Other'
    ]
  },
  {
    name: 'MTN',
    slug: 'mtn',
    logo: mtn_logo,
    description: 'MTN Group Limited – a South Africa–based multinational mobile telecommunications company with operations across Africa and the Middle East.',
    about: 'MTN Cameroon is one of the largest telecom operators in the country, covering over 97% of the population. The company provides mobile, internet, and MTN Mobile Money services, and is a key investor in digital inclusion across Cameroon.',
    contact: {
      website: 'https://www.mtn.cm',
      headquarters: '360, Rue Drouot, Akwa, Douala',
      customerService: '8787',
      businessLines: '8403 / 8404',
      email: 'careline.cm@mtn.com',
      whatsapp: '+237 683 00 8787',
    },
    commonIssues: [
      'Data Disappearance',
      'Network Coverage',
      'Mobile Money Issues',
      'Customer Support'
    ]
  },
  {
    name: 'Camtel',
    slug: 'camtel',
    logo: camtel_logo,
    description: 'Cameroon Telecommunications (Camtel) – the national telecommunications operator of Cameroon, providing landline, mobile, and internet services.',
    about: 'Camtel (Cameroon Telecommunications) is the national operator offering landline, mobile, and internet services. It manages the country’s fiber optic backbone and plays a central role in Cameroon’s digital infrastructure.',
    contact: {
      website: 'https://www.camtel.cm',
      headquarters: 'Rue de la Poste, Yaoundé, Cameroon',
      customerService: '8010',
      email: 'info@camtel.cm',
    },
    commonIssues: [
      'Internet Downtime',
      'Billing Issues',
      'Customer Service',
      'Network Coverage'
    ]
  },
  {
    name: 'Eneo',
    slug: 'eneo',
    logo: eneo_cameroon_logo,
    description: 'Eneo Cameroon S.A. – the national electricity company of Cameroon, responsible for power production, transmission, and distribution.',
    about: 'Eneo Cameroon is responsible for the production, transmission, and distribution of electricity across Cameroon. It serves millions of households and businesses and plays a key role in the country’s energy sector.',
    contact: {
      website: 'https://www.eneo.cm',
      headquarters: 'Douala, Cameroon',
      customerService: '8010',
      email: 'customer.service@eneo.cm',
    },
    commonIssues: [
      'High Bill',
      'Power Outage',
      'Meter Issues',
      'Customer Support'
    ]
  },
  {
    name: 'Canal Plus',
    slug: 'canal-plus',
    logo: canal_logo,
    description: 'Canal+ Group – a French television channel and media company providing pay-TV, films, and sports broadcasting services across Africa and Europe.',
    about: 'Canal+ is a leading pay-TV and media company providing digital television, films, and sports content across Africa and Europe. In Cameroon, Canal+ offers satellite TV packages and on-demand services.',
    contact: {
      website: 'https://www.canalplus-afrique.com',
      headquarters: 'Douala, Cameroon',
      customerService: '8710',
      email: 'support@canalplus.cm',
    },
    commonIssues: [
      'Subscription Renewal',
      'Decoder Issues',
      'Payment Problems',
      'Channel Access'
    ]
  },
];

// Complaints list
export const complaintsHistory = [
  {
    id: "CMP-001",
    company: "Eneo",
    issue: "High Bill",
    date: "2024-07-15",
    status: "Resolved",
  },
  {
    id: "CMP-002",
    company: "MTN",
    issue: "Data Disappearance",
    date: "2024-07-20",
    status: "In Progress",
  },
  {
    id: "CMP-003",
    company: "Camwater",
    issue: "Leaky Pipe",
    date: "2024-07-22",
    status: "Open",
  },
  {
    id: "CMP-004",
    company: "Orange",
    issue: "Poor Customer Service",
    date: "2024-07-10",
    status: "Resolved",
  },
];

export const getStatusClasses = (status) => {
  switch (status) {
    case "Resolved":
      return "bg-green-600 text-white";
    case "In Progress":
      return "bg-gray-200 text-gray-800";
    case "Open":
      return "bg-red-500 text-white";
    default:
      return "bg-gray-200 text-gray-800";
  }
};
