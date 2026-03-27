import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "عن الشركة",
  description: "قصة تأسيس تاج السلامة، رؤيتنا، ورسالتنا في حماية الأرواح والممتلكات",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
