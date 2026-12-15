import type { Metadata } from "next";
import "../../styles/about.css";
import { AboutPage } from "../../components/about/AboutPage";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover the thinking, design, engineering, and manufacturing foundation behind THANOSQUITO.",
};

export default function Page() {
  return (
    <div className="tq-page-about" id="top">
      <AboutPage />
    </div>
  );
}
