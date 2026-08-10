import PublicNav from "@/app/components/PublicNav";
import { courseModules } from "@/lib/course-manifest";
import LearnCourse from "./LearnCourse";
import styles from "./learn.module.css";

export const metadata = {
  title: "Learn",
  description: "Fourteen practical modules from AI fundamentals to agents and shipping a web app.",
};

const learnerModules = courseModules.map((module) => ({
  id: module.id,
  number: module.number,
  slug: module.slug,
  title: module.title,
  shortTitle: module.shortTitle,
  part: module.part,
  description: module.description,
  videoUrl: module.videoUrl,
  durationLabel: module.durationLabel,
  status: module.status,
}));

export default function LearnPage() {
  return (
    <main className={styles.page}>
      <PublicNav />
      <LearnCourse modules={learnerModules as typeof courseModules} />
    </main>
  );
}
