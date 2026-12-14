import type { Metadata } from "next";
import { AboutPage } from "../../AboutPage";

export const metadata: Metadata = {
  title: "Про мене | Olha Zorina",
};

export default function Page() {
  return <AboutPage locale="uk" />;
}
