import type { Metadata } from "next";
import "../../styles/distributors.css";
import { DistributorsPage } from "../../components/distributors/DistributorsPage";

export const metadata: Metadata = {
  title: "Distributors",
  description: "Explore global distribution partnerships with THANOSQUITO.",
};

export default function Page() {
  return (
    <div className="tq-page-distributors" id="top">
      <DistributorsPage />
    </div>
  );
}
