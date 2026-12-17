import type { Metadata } from "next";
import MaintenanceSignupForm from "@/components/MaintenanceSignupForm";

export const metadata: Metadata = {
  title: "Weekly Lawn Care Plans in Bend, OR | Clips Lawn Care",
  description: "Build a weekly lawn care plan from $60. Choose fertilization, weed control and irrigation monitoring from $17 extra per week. Request a free quote in Bend, OR.",
  alternates: { canonical: "/maintenance-signup" },
};

export default function MaintenanceSignupPage() {
  return <MaintenanceSignupForm />;
}
