import { NavItem } from "./types";

export const siteConfig = {
    name: "Dark Eagle",
    title: "Dark Eagle - SaaS UI Starter Kit",
    description: "A premium UI starter kit for modern applications. 100% TypeScript, Tailwind CSS, and Next.js 16.",
    nav: [
        { label: "Features", href: "/#features", target: "_self" },
        { label: "Pricing", href: "/#pricing", target: "_self" },
        { label: "Docs", href: "/#docs", target: "_self" },
    ] as NavItem[],
    links: {
        github: "#",
        twitter: "#",
    },
};
