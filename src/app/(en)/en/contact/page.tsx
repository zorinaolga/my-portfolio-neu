import type { Metadata } from "next";
import { ContactPage } from "../../../ContactPage";

export const metadata: Metadata = {
  title: "Contact | Olha Zorina",
};

export default function Page() {
  return <ContactPage locale="en" />;
}
