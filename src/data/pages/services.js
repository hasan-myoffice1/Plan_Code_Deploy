import { ChartLine, PanelsTopLeft, PencilRuler, PencilSparkles } from 'lucide-react';

export const title = {
    subtitle: "Our Services",
    text: 'Professional web solutions designed for',
    highlight: 'modern businesses',
    afterText: "",
};

export const buttonInfo = {
    text: "About Web Development",
    link: "#",
    class: "bg-primaryColor text-white mt-10",
};

export const desc = "We provide end-to-end web development, UI/UX design, SEO, and digital solutions that help businesses improve visibility, increase conversions, and accelerate long-term growth.";

export const servicesData = [
    {
        category: "DEVELOPMENT",
        title: "Web Development",
        icon: PanelsTopLeft,
        description: "We build fast, secure, and scalable websites tailored to your business objectives. Every solution is developed using modern technologies and industry best practices to ensure outstanding performance, security, and future scalability.",
        features: [
            "Custom Website Development",
            "Business & Corporate Websites",
            "Responsive Mobile-First Design",
            "CMS & Admin Dashboard",
            "API Integration",
            "Performance Optimization",
        ],
        buttonInfo: {
            text: "About Web Development",
            link: "#",
            class: "bg-primaryColor text-white mt-10",
        },
    },
    {
        category: "DESIGN",
        title: "UI/UX Design",
        icon: PencilRuler,
        description: "Our design process focuses on creating intuitive digital experiences that improve usability, strengthen brand identity, and maximize user engagement across every device.",
        features: [
            "User Experience Research",
            "Wireframing & Prototyping",
            "Design Systems",
            "CMS & Admin Dashboard",
            "Responsive Layout Design",
            "Accessibility Best Practices",
        ],
        buttonInfo: {
            text: "About UI/UX Design",
            link: "/services/ui-ux-design",
            class: "bg-primaryColor text-white mt-10",
        },
    },
    {
        category: "WRITING",
        title: "Content Strategy & Copywriting",
        icon: PencilSparkles,
        description: "High-quality content builds trust, improves search visibility, and converts visitors into customers. We create compelling website content that communicates your value and supports your marketing goals.",
        features: [
            "Website Copywriting",
            "Landing Page Content",
            "SEO Content Writing",
            "Service Page Copy",
            "Blog Content",
            "Brand Messaging",
        ],
        buttonInfo: {
            text: "About Content Writing",
            link: "/services/content-writing",
            class: "bg-primaryColor text-white mt-10",
        },
    },
    {
        category: "WRITING",
        title: "SEO Optimization",
        icon: ChartLine,
        description: "We optimize websites to improve search engine visibility, increase qualified traffic, and generate sustainable business growth through proven SEO strategies.",
        features: [
            "Technical SEO Audits",
            "On-Page Optimization",
            "Website Speed Optimization",
            "Keyword Strategy",
            "Local SEO",
            "Performance Reporting",
        ],
        buttonInfo: {
            text: "About SEO",
            link: "/services/seo",
            class: "bg-primaryColor text-white mt-10",
        },
    },
];
