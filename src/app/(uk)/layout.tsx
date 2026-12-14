import type { Metadata } from "next";
import { Footer } from "@/components/sections/Footer";
import { Nav } from "@/components/sections/Nav";
import { content } from "../content";
import { fontVariables } from "../fonts";
import "../globals.css";

export const metadata: Metadata = {
  title: "Olha Zorina",
  description: content.uk.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="uk" className={`${fontVariables} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Nav locale="uk" />
        {children}
        <Footer locale="uk" />
      </body>
    </html>
  );
}
