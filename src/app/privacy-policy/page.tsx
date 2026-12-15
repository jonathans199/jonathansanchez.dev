import type { Metadata } from "next";
import { PageStub } from "@/components/PageStub";

export const metadata: Metadata = { title: "Privacy policy" };

export default function Page() {
  return <PageStub title="Privacy policy" note="The current policy moves over in phase 5. This URL stays the same." />;
}
