import type { Metadata } from "next";
import { PageStub } from "@/components/PageStub";

export const metadata: Metadata = { title: "Drum machine" };

export default function Page() {
  return <PageStub title="Drum machine" note="The 80s drum machine moves over in phase 5." />;
}
