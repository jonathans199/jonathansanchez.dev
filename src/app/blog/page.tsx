import type { Metadata } from "next";
import { PageStub } from "@/components/PageStub";

export const metadata: Metadata = { title: "Blog" };

export default function Page() {
  return <PageStub title="Blog" note="Posts move over in phase 2." />;
}
