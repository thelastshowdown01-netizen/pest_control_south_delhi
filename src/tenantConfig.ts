// src/tenantConfig.ts
export const tenant = {
    companyName: "Pest Control Delhi NCR",
    tagline: "Cheap, Best, Effective & Safe Pest Control",
    logoUrl: null, // Using custom logo component
    heroImage: "/pest_control_new_banner.png",

    colors: {
        brandDark: "#d50000", // Red to match the logo
        brandLight: "#ffffff",
        brandAccent: "#ff0000", // Bright red
        brandOrange: "#ffad00",
    },

    phone: "9193121366",
    phoneFull: "+919193121366",
    whatsapp: "+919193121366",
    whatsappLink: "https://wa.me/919193121366",
    email: "info@pestcontrolsouthdelhi.com",

    regionName: "Delhi NCR",
    regionCities: "Delhi · Gurgaon · Noida · Faridabad · Ghaziabad",
    serviceAreas: [
        {
            city: "South Delhi",
            areas: ["Kalkaji", "Chanakyapuri", "Defence Colony", "RK Puram", "Greater Kailash", "Lajpat Nagar", "Mehrauli", "Friends Colony", "Safdarjung", "Nehru Place", "Vasant Kunj", "South Extension", "Green Park", "Hauz Khas", "Panchsheel Enclave", "CR Park", "Sarojini Nagar"],
            count: "100+",
        }
    ],

    stats: {
        homesProtected: "10,000+",
        successRate: "99%",
        googleReviews: "500+",
        responseTime: "24 Hrs",
        avgRating: "4.8",
    },

    heroHeadline: "Cheap, Best, Effective & Safe",
    heroHeadlineAccent: "Pest Control Services.",
    heroSubheadline: "Pest Control South Delhi in New Delhi India Offers You Cheap, Best, Effective & Safe Pest Control in South Delhi At Affordable Rate...",
    heroCta1: "Book Free Inspection",
    heroCta2: "Call 9193121366",

    certifications: [
        {
            label: "CERT",
            value: "Expert",
            subtitle: "Well-trained experts",
            color: "blue",
            fullTitle: "Highly-Trained Staff",
            description: "Our service professionals go through a rigorous training program.",
        },
        {
            label: "SAFE",
            value: "Guaranteed",
            subtitle: "Effective solutions",
            color: "green",
            fullTitle: "Safe & Effective",
            description: "We use natural techniques and pesticides that are secure for usage.",
        },
        {
            label: "ECO",
            value: "Friendly",
            subtitle: "100% green practices",
            color: "green",
            fullTitle: "Eco-Friendly",
            description: "Do not possess any hazardous effects on the environment.",
        },
    ],

    services: [
        { iconName: "ShieldCheck", title: "Anti Termite Treatment", description: "Specialized termite control focusing on giving personalized support based on your requirements." },
        { iconName: "Bug", title: "Cockroach Control", description: "Effective solutions to eliminate cockroach infestations in houses, offices and commercial places." },
        { iconName: "Bed", title: "Bed Bugs Control", description: "Thorough treatments to eradicate bed bugs and ensure a peaceful sleep." },
        { iconName: "Mouse", title: "Rodent Control", description: "We provide solutions to stop rats from chewing materials like clothing and leather." },
    ],

    featureSection: {
        heading: "Get rid of the problem of pests.",
        subheading: "An effective insect control company such as Pest Control South Delhi is the only method to eliminate these irritating animals.",
        features: [
            {
                lines: [
                    { text: "SAFE", small: false, colored: true },
                    { text: "TREATMENTS", small: true, colored: false },
                ],
                title: "Safe for Family",
                description: "We think about the health risks, especially to children, and use natural techniques and certified pesticides.",
                colorHex: "#10b981",
            },
            {
                lines: [
                    { text: "QUICK", small: false, colored: true },
                    { text: "RESULTS", small: true, colored: false },
                ],
                title: "Fast Response",
                description: "We help you out in your condition, rendering a good service in a short span of time without hassles.",
                colorHex: "#f59e0b",
            },
            {
                lines: [
                    { text: "EXPERT", small: false, colored: true },
                    { text: "TEAM", small: true, colored: false },
                ],
                title: "Professionals",
                description: "A team of professionals who assess the problem and advise methods to quickly get rid of pests.",
                colorHex: "#3b82f6",
            }
        ]
    },

    steps: [
        {
            num: "01",
            iconName: "PhoneCall",
            title: "Contact Us",
            description: "Call our 24 hours helpline at 9193121366 to discuss your pest problem.",
        },
        {
            num: "02",
            iconName: "Search",
            title: "Assessment",
            description: "Our professionals come to your home and assess the problem and structural condition.",
        },
        {
            num: "03",
            iconName: "Shield",
            title: "Treatment",
            description: "We deploy the right plan to eliminate these irritating animals using certified methods.",
        },
    ],

    reviews: [
        {
            name: "Ravi K.",
            text: "Excellent service! We had a terrible cockroach problem and they handled it safely. Highly recommend.",
            initial: "R",
            location: "Kalkaji",
            image: "https://placehold.co/100x100/d50000/FFFFFF?text=R&font=oswald"
        },
        {
            name: "Aarti M.",
            text: "Very professional and honest. Didn't push unnecessary treatments for termite control.",
            initial: "A",
            location: "Defence Colony",
            image: "https://placehold.co/100x100/d50000/FFFFFF?text=A&font=oswald"
        },
        {
            name: "Vikram S.",
            text: "Pricing is completely transparent. Highly effective rodent control.",
            initial: "V",
            location: "South Extension",
            image: "https://placehold.co/100x100/d50000/FFFFFF?text=V&font=oswald"
        },
    ],

    clients: [
        { name: "City Hospital", logo: "https://placehold.co/200x100/ffffff/d50000?text=City+Hospital&font=oswald" },
        { name: "Grand Hotel", logo: "https://placehold.co/200x100/ffffff/d50000?text=Grand+Hotel&font=oswald" },
        { name: "Sunrise Cafe", logo: "https://placehold.co/200x100/ffffff/d50000?text=Sunrise+Cafe&font=oswald" },
        { name: "Metro Mall", logo: "https://placehold.co/200x100/ffffff/d50000?text=Metro+Mall&font=oswald" },
    ],

    hours: {
        weekday: "Monday–Sunday",
        weekdayTime: "Open 24 hours",
        weekend: "",
        weekendTime: "",
    },

    footerLinks: [
        ["Home", "/"],
        ["About Us", "/"],
        ["South Delhi Services Areas", "/"],
        ["Contact Us", "/"],
    ],
    footerServices: [
        ["Anti Termite Treatment", "/"],
        ["Cockroach Control", "/"],
        ["Bed Bugs Control", "/"],
        ["Rodent Control", "/"],
    ],
    copyrightText: "© 2026 Pest Control South Delhi. All rights reserved.",
    copyrightSubtext: "Offers You Cheap, Best, Effective & Safe Pest Control in South Delhi.",

    seo: {
        title: "Pest Control South Delhi | Affordable & Safe Services",
        description: "Pest Control South Delhi Offers you Cheap, Best, Effective & Safe Pest Control Services in South Delhi. Call 24 Hours: 09193121366.",
    },
};

export type TenantConfig = typeof tenant;
