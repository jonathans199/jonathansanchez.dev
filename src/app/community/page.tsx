import type { Metadata } from "next";
import { PageStub } from "@/components/PageStub";

export const metadata: Metadata = { title: "Community" };

export default function Page() {
  return <PageStub title="Community" note="Talks, Syntax Summit and devDive. Being rebuilt in phase 5." />;
}
