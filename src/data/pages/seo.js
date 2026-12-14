import { ChartLine, PanelsTopLeft, Search } from 'lucide-react';

export const title = {
    subtitle: "search engine optimization",
    text: "Get found by",
    highlight: " the right audience",
    afterText: "",
};

export const buttonInfo = {
    text: "our all Services",
    link: "/services",
    class: "bg-primaryColor text-white mt-10",
};

export const desc = "We improve your website's search visibility with practical SEO strategies that attract relevant visitors and support sustainable business growth.";

export const approachSection = {
    subtitle: "search optimization",
    title: "A Smarter Approach to SEO",
    extraClass: "max-w-190 mx-auto",
};

export const approachDescription = "Effective SEO connects technical foundations, helpful content, and ongoing measurement to build long-term organic visibility.";

export const servicesSection = {
    subtitle: "SEO services",
    title: "Search Engine Optimization Services",
    extraClass: "max-w-190 mx-auto",
};

export const servicesDescription = "From technical fixes to content optimization, we help your website become easier to discover, navigate, and grow.";

export const seoApproach = [
    {
        number: "01",
        title: "Audit",
        description: "Identify technical issues and opportunities that affect your website's search performance.",
        icon: Search,
    },
    {
        number: "02",
        title: "Optimize",
        description: "Improve your site structure, content, and on-page signals for users and search engines.",
        icon: PanelsTopLeft,
    },
    {
        number: "03",
        title: "Measure",
        description: "Track meaningful search performance indicators and use insights to guide ongoing improvements.",
        icon: ChartLine,
    },
];

export const seoServices = [
    {
        number: "01",
        title: "Technical SEO",
        description: "Improve the technical foundations that help search engines crawl, understand, and index your website.",
        features: [
            "Technical SEO Audits",
            "Site Structure Improvements",
            "Indexing & Crawlability",
            "Website Speed Optimization",
        ],
    },
    {
        number: "02",
        title: "On-Page Optimization",
        description: "Make each important page more useful to visitors and easier for search engines to understand.",
        features: [
            "Page Content Optimization",
            "Metadata & Headings",
            "Internal Linking",
            "Image Optimization",
        ],
    },
    {
        number: "03",
        title: "Keyword Strategy",
        description: "Focus your content on relevant searches that align with your audience and business objectives.",
        features: [
            "Keyword Research",
            "Search Intent Analysis",
            "Topic Opportunities",
            "Content Recommendations",
        ],
    },
    {
        number: "04",
        title: "Local SEO & Reporting",
        description: "Strengthen local visibility and understand progress with clear, useful performance reporting.",
        features: [
            "Local SEO",
            "Business Listing Guidance",
            "Performance Reporting",
            "Ongoing Recommendations",
        ],
    },
];
