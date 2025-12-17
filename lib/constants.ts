import { PricingPlan, FeatureItem } from "./types";

// UI MOCK DATA
// DISCLAIMER: This data is for display purposes only. 
// Replace with real database responses in your production app.

export const PRICING_PLANS: PricingPlan[] = [
    {
        id: "starter",
        name: "Starter",
        price: 49,
        description: "Perfect for hobby projects and students learning Next.js.",
        features: ["Single Project", "Basic Components", "Community Support"],
        buttonText: "Buy Starter",
    },
    {
        id: "pro",
        name: "Pro Bundle",
        price: 129,
        description: "For serious developers launching a SaaS business.",
        features: ["Unlimited Projects", "All UI Modules", "Stripe-Ready UI", "Priority Support"],
        isPopular: true,
        buttonText: "Get Pro Access",
    },
    {
        id: "enterprise",
        name: "Enterprise",
        price: 299,
        description: "Extended license for teams and commercial distribution.",
        features: ["Team License (5 Devs)", "Custom Integrations", "Figma Design Files"],
        buttonText: "Contact Sales",
    },
];

export const FEATURES_LIST: FeatureItem[] = [
    {
        id: "tracking",
        title: "Workout Tracking",
        description: "Interactive graphs UI and logging forms. Ready for your backend logic.",
        icon: "LineChart",
    },
    {
        id: "diet",
        title: "Diet Planning",
        description: "Macro calculator UI and meal planning calendar layouts.",
        icon: "Utensils",
    },
    {
        id: "payments",
        title: "Stripe-Ready UI",
        description: "Pricing cards and checkout layouts pre-styled for conversion.",
        icon: "CreditCard",
    },
];
