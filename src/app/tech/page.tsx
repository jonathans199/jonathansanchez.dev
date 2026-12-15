import type { Metadata } from "next";
import { PageStub } from "@/components/PageStub";

export const metadata: Metadata = { title: "Tech" };

export default function Page() {
  return <PageStub title="Tech" note="Every technology, with the projects built on it. Being rebuilt in phase 4." />;
}
