import { FileText, PencilSparkles, Search } from 'lucide-react';

export const title = {
    subtitle: "content writing",
    text: "Content that",
    highlight: " connects",
    afterText: " and converts",
};

export const buttonInfo = {
    text: "our all Services",
    link: "/services",
    class: "bg-primaryColor text-white mt-10",
};

export const desc = "We create clear, compelling, and search-friendly content that communicates your value, builds trust, and helps turn visitors into customers.";

export const approachSection = {
    subtitle: "content strategy",
    title: "Content Built Around Your Audience",
    extraClass: "max-w-190 mx-auto",
};

export const approachDescription = "We combine audience research, thoughtful planning, and careful writing to deliver content that sounds like your brand and serves your customers.";

export const servicesSection = {
    subtitle: "content writing services",
    title: "Content Strategy & Copywriting",
    extraClass: "max-w-190 mx-auto",
};

export const servicesDescription = "From first impressions to in-depth articles, we create useful content that makes your business easier to understand and engage with.";

export const contentApproach = [
    {
        number: "01",
        title: "Discover",
        description: "Understand your audience, business goals, and brand voice before creating content.",
        icon: Search,
    },
    {
        number: "02",
        title: "Plan",
        description: "Shape useful topics and content structures around customer needs and search intent.",
        icon: FileText,
    },
    {
        number: "03",
        title: "Create",
        description: "Write engaging, polished copy that makes your message clear and encourages action.",
        icon: PencilSparkles,
    },
];

export const contentServices = [
    {
        number: "01",
        title: "Website Copywriting",
        description: "Explain what makes your business valuable with clear, consistent copy across your website.",
        features: [
            "Home Page Copy",
            "About Us Content",
            "Service Page Copy",
            "Brand Messaging",
        ],
    },
    {
        number: "02",
        title: "Landing Page Content",
        description: "Create focused landing page messaging that speaks to customer needs and supports conversions.",
        features: [
            "Campaign Landing Pages",
            "Product Page Copy",
            "Calls to Action",
            "Conversion-Focused Messaging",
        ],
    },
    {
        number: "03",
        title: "SEO Content Writing",
        description: "Publish useful, reader-first content structured to support organic visibility and business goals.",
        features: [
            "Search-Friendly Articles",
            "Topic Research",
            "Content Optimization",
            "Readable Page Structure",
        ],
    },
    {
        number: "04",
        title: "Blog & Editorial Content",
        description: "Share expertise and build audience trust with thoughtful, consistent editorial content.",
        features: [
            "Blog Posts",
            "Editorial Planning",
            "Content Refreshes",
            "Consistent Brand Voice",
        ],
    },
];
