import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ConditionalLayout from "@/components/ConditionalLayout";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: {
        default: "Bono Region Portal | Gateway to the Bono Region",
        template: "%s | Bono Region Portal"
    },
    description: "Official Government Portal for the Bono Region, Ghana. Managed by the Bono Regional Coordinating Council. Explore development projects, job opportunities, news, and regional leadership.",
    keywords: ["Bono Region", "Ghana", "Sunyani", "Regional Government", "Ghana Development", "Bono Districts", "Bono Regional Coordinating Council"],
    authors: [{ name: "Bono Regional Coordinating Council" }],
    openGraph: {
        title: "Bono Region Portal",
        description: "Official Government Portal for the Bono Region, Ghana",
        type: "website",
        locale: "en_GH",
        siteName: "Bono Region Portal",
    },
    twitter: {
        card: "summary_large_image",
        title: "Bono Region Portal",
        description: "Gateway to the Bono Region, Ghana",
    }
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={inter.className}>
                <ConditionalLayout>
                    {children}
                </ConditionalLayout>
            </body>
        </html>
    );
}
