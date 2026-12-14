import { Database, PanelsTopLeft, Server } from 'lucide-react';

export const title = {
    subtitle: "web development",
    text: 'Custom',
    highlight: ' web development',
    afterText: "solutions built for growth",
};

export const buttonInfo = {
    text: "our all Services",
    link: "/services",
    class: "bg-primaryColor text-white mt-10",
};

export const desc = "We design and develop fast, secure, and scalable websites and web applications that help businesses improve customer experiences, streamline operations, and achieve long-term digital success.";

export const aboutSection = {
    subtitle: "services",
    title: "Our Web Development Technologies",
    extraClass: "max-w-170 mx-auto",
};

export const technologyDescription = "We use modern technologies and proven development frameworks to build secure, scalable, and high-performing digital products tailored to your business goals.";

export const applicationSection = {
    subtitle: "web application development",
    title: "Web Application Development Services",
    extraClass: "max-w-190 mx-auto",
};

export const applicationDescription = "From business websites to enterprise platforms, we create custom web solutions that combine exceptional user experiences with reliable, scalable technologies.";

export const technologies = [
    {
        number: "01",
        title: "Frontend",
        descriptions: ["React, Vue.js, Angular, Next.js, Nuxt.js"],
        icon: PanelsTopLeft,
    },
    {
        number: "02",
        title: "Backend",
        descriptions: ["Node.js, Python, PHP, Ruby, Java"],
        icon: Server,
    },
    {
        number: "03",
        title: "Databases",
        descriptions: ["MongoDB, MySQL, PostgreSQL, Firebase"],
        icon: Database,
    },
];

export const applicationServices = [
    {
        number: "01",
        title: "Responsive Web Design",
        description: "Deliver seamless user experiences across desktops, tablets, and smartphones with fully responsive websites built for performance.",
        features: [
            "Responsive Layouts",
            "Mobile-First Development",
            "Optimized Images & Media",
            "Cross-Browser Compatibility",
        ],
    },
    {
        number: "02",
        title: "Progressive Web Apps",
        description: "Create app-like web experiences with offline functionality, push notifications, and lightning-fast performance.",
        features: [
            "Push Notifications",
            "Offline Functionality",
            "Fast Page Loading",
            "Home Screen Installation",
        ],
    },
    {
        number: "03",
        title: "E-commerce Solutions",
        description: "Build secure online stores designed to increase sales, simplify operations, and deliver exceptional shopping experiences.",
        features: [
            "Custom E-commerce Platforms",
            "Secure Payment Integration",
            "Inventory Management",
            "Customer Account Management",
        ],
    },
    {
        number: "04",
        title: "CMS Development",
        description: "Manage website content easily with flexible content management systems customized to your business workflow.",
        features: [
            "Custom CMS Development",
            "WordPress Solutions",
            "User Role Management",
            "Content Workflow Automation",
        ],
    },
];
