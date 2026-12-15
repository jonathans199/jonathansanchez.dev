import type { Metadata } from "next";
import { PageStub } from "@/components/PageStub";

export const metadata: Metadata = { title: "Experience" };

export default function Page() {
  return <PageStub title="Experience" note="The full career grid, with details for every role. Being rebuilt in phase 5." />;
}
