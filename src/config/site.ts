export interface BusinessConfig {
  name: string;
  legalName: string;
  tagline: string;
  heroHeadline: string;
  heroSubheadline: string;
  phone: {
    display: string;
    raw: string;
    href: string;
  };
  whatsapp: {
    display: string;
    raw: string;
    defaultMessage: string;
    url: string;
  };
  email: string;
  address: {
    street: string;
    area: string;
    city: string;
    postcode: string;
    country: string;
    display: string;
  };
  openingHours: {
    days: string;
    hours: string;
    emergency: string;
  };
  socials: {
    facebook?: string;
    instagram?: string;
    linkedin?: string;
    tiktok?: string;
    youtube?: string;
  };
  serviceAreas: string[];
}

export const siteConfig: BusinessConfig = {
  name: "COMFORT HEATING AND PLUMBING LTD",
  legalName: "Comfort Heating and Plumbing Ltd",
  tagline: "HEATING • PLUMBING • GAS",
  heroHeadline: "Heating, Plumbing & Gas Services You Can Trust",
  heroSubheadline: "Reliable heating, plumbing and gas services for local homes. Quality workmanship, honest advice and friendly local service.",
  phone: {
    display: "07716 453204",
    raw: "+447716453204",
    href: "tel:+447716453204",
  },
  whatsapp: {
    display: "Chat on WhatsApp",
    raw: "+447716453204",
    defaultMessage: "Hello Comfort Heating and Plumbing Ltd, I would like to ask about your services.",
    url: "https://wa.me/447716453204?text=Hello%20Comfort%20Heating%20and%20Plumbing%20Ltd%2C%20I%20would%20like%20to%20ask%20about%20your%20services.",
  },
  email: "info@comfortheatingandplumbing.co.uk",
  address: {
    street: "Bridge Street",
    area: "City Centre",
    city: "Peterborough",
    postcode: "PE1 1HA",
    country: "United Kingdom",
    display: "Peterborough, Cambridgeshire & Surrounding Areas",
  },
  openingHours: {
    days: "Monday – Friday",
    hours: "08:00 – 18:00",
    emergency: "24/7 Emergency Repairs Available",
  },
  socials: {
    facebook: "https://facebook.com/comfortheatingplumbing",
    instagram: "https://instagram.com/comfortheatingplumbing",
    linkedin: "https://linkedin.com/company/comfortheatingplumbing",
  },
  serviceAreas: [
    "Peterborough",
    "Cambridgeshire",
    "Huntingdon",
    "St Neots",
    "Wisbech",
    "March",
    "Ely",
    "St Ives",
    "Spalding & Surrounding Villages",
  ],
};

export const primaryServices = [
  {
    id: "boiler-installation",
    title: "Boiler Installation",
    shortDesc: "Install new energy-efficient boilers for domestic homes.",
    fullDesc: "We install energy-efficient new boilers for residential homes, keeping your property warm and reducing energy bills.",
    icon: "Flame",
    features: [
      "Energy-efficient boilers",
      "Expert local installation",
      "Free initial quote",
      "Full manufacturer warranty",
    ],
  },
  {
    id: "boiler-repairs",
    title: "Boiler Repairs",
    shortDesc: "Fast repairs to get your heating back up and running.",
    fullDesc: "Fast and reliable boiler repairs to get your heating and hot water working again quickly.",
    icon: "Wrench",
    features: [
      "Rapid fault finding",
      "All major brands repaired",
      "Clear upfront prices",
      "Reliable local response",
    ],
  },
  {
    id: "plumbing",
    title: "Plumbing",
    shortDesc: "Repairs, installations and general plumbing work.",
    fullDesc: "From fixing leaks and unblocking pipes to full plumbing installations for domestic properties.",
    icon: "Droplets",
    features: [
      "General plumbing repairs",
      "Leak fixes & pipework",
      "Tap & toilet installations",
      "Domestic plumbing",
    ],
  },
  {
    id: "gas-services",
    title: "Gas Services",
    shortDesc: "Safe gas installations, servicing and repairs.",
    fullDesc: "Safe gas pipework, appliance fitting, annual gas servicing and safety checks carried out by qualified specialists.",
    icon: "ShieldAlert",
    features: [
      "Gas safety checks",
      "Appliance fitting & servicing",
      "Pipework repairs",
      "Safe & certified work",
    ],
  },
  {
    id: "gas-cookers-installation",
    title: "Gas Cooker Installation",
    shortDesc: "Professional and safe gas cooker and hob installations.",
    fullDesc: "Safe fitting and installation of freestanding gas cookers, range cookers and gas hobs carried out by certified gas engineers.",
    icon: "Utensils",
    features: [
      "Gas cooker & hob fitting",
      "Gas safety inspection",
      "Leak & pressure testing",
      "Certified local installation",
    ],
  },
  {
    id: "gas-fire-installation",
    title: "Gas Fire Installation",
    shortDesc: "Safe gas fireplace installations and servicing.",
    fullDesc: "Expert installation and safety servicing for domestic gas fires and fireplaces to keep your living space cozy and safe.",
    icon: "Flame",
    features: [
      "New gas fire installation",
      "Flue & chimney safety checks",
      "Appliance servicing",
      "Safe certified connection",
    ],
  },
  {
    id: "emergency-repairs",
    title: "Emergency Repairs",
    shortDesc: "Quick response for urgent plumbing and heating issues.",
    fullDesc: "Fast attendance for urgent leaks, burst pipes, and sudden heating failures when you need help most.",
    icon: "Clock",
    features: [
      "Quick local response",
      "Urgent leak isolation",
      "Heating restores",
      "Friendly emergency advice",
    ],
  },
];
