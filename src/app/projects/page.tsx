import type { Metadata } from "next";
import { PageStub } from "@/components/PageStub";

export const metadata: Metadata = { title: "Work" };

export default function Page() {
  return <PageStub title="Work" note="Every app and site, filterable by type and technology. Being rebuilt in phase 4." />;
}
