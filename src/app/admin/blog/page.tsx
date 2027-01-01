import type { Metadata } from "next";
import BlogAdminEditor from "@/components/blog/BlogAdminEditor";
import BlogAdminSignIn from "@/components/blog/BlogAdminSignIn";
import { isBlogAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Blog Editor | Rajesh Sarkar",
  robots: { index: false, follow: false },
};

export default async function BlogAdminPage() {
  if (!(await isBlogAdmin())) return <BlogAdminSignIn />;
  return <BlogAdminEditor />;
}
