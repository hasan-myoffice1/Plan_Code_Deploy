import { PanelsTopLeft, PencilRuler, Search } from 'lucide-react';

export const title = {
    subtitle: "UI/UX Design",
    text: "Thoughtful",
    highlight: " UI/UX design",
    afterText: " for digital products",
};

export const buttonInfo = {
    text: "our all Services",
    link: "/services",
    class: "bg-primaryColor text-white mt-10",
};

export const desc = "We create intuitive, accessible, and visually engaging digital experiences that help people accomplish their goals and help businesses grow.";

export const approachSection = {
    subtitle: "design expertise",
    title: "Our UI/UX Design Approach",
    extraClass: "max-w-170 mx-auto",
};

export const approachDescription = "We combine user research, thoughtful interaction design, and consistent visual systems to make every digital experience useful and easy to navigate.";

export const servicesSection = {
    subtitle: "user-centered design",
    title: "UI/UX Design Services",
    extraClass: "max-w-190 mx-auto",
};

export const servicesDescription = "From early product discovery to polished, developer-ready interfaces, we design digital experiences around your users and business goals.";

export const designApproach = [
    {
        number: "01",
        title: "User Research",
        description: "Understand user needs, behaviors, and challenges to guide every design decision.",
        icon: Search,
    },
    {
        number: "02",
        title: "UX Design",
        description: "Plan clear information architecture and intuitive journeys across your product.",
        icon: PanelsTopLeft,
    },
    {
        number: "03",
        title: "UI Design",
        description: "Create consistent, polished interfaces that bring your brand and product to life.",
        icon: PencilRuler,
    },
];

export const designServices = [
    {
        number: "01",
        title: "User Research & Strategy",
        description: "Build a strong foundation for your product with research and a clear, user-focused design strategy.",
        features: [
            "User Interviews",
            "Audience & Persona Research",
            "Competitor Analysis",
            "User Journey Mapping",
        ],
    },
    {
        number: "02",
        title: "Wireframing & Prototyping",
        description: "Explore and test product flows early with interactive prototypes and thoughtful page structures.",
        features: [
            "Information Architecture",
            "User Flows",
            "Low-Fidelity Wireframes",
            "Interactive Prototypes",
        ],
    },
    {
        number: "03",
        title: "Interface & Visual Design",
        description: "Deliver accessible, responsive interfaces that express your brand and work seamlessly across devices.",
        features: [
            "Web & Mobile App Design",
            "Responsive Layout Design",
            "Visual Design",
            "Accessibility Best Practices",
        ],
    },
    {
        number: "04",
        title: "Design Systems",
        description: "Create reusable design foundations that keep your product consistent as it grows.",
        features: [
            "Reusable UI Components",
            "Typography & Color Systems",
            "Design Documentation",
            "Developer Handoff",
        ],
    },
];
