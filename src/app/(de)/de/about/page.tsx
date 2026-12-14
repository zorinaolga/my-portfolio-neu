import type { Metadata } from "next";
import { AboutPage } from "../../../AboutPage";

export const metadata: Metadata = {
  title: "Über mich | Olha Zorina",
};

export default function Page() {
  return <AboutPage locale="de" />;
}
