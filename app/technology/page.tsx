import type { Metadata } from "next";
import "../../styles/technology.css";
import TechnologyPage from "../../components/technology/TechnologyPage";

export const metadata: Metadata = {
  title: "Technology",
  description:
    "Explore the engineering behind THANOSQUITO X9: integrated CO₂ capture and release, host-inspired attraction cues, and fan-powered mosquito collection.",
};

export default function Page() {
  return (
    <div className="tq-page-technology" id="top">
      <TechnologyPage />
    </div>
  );
}
