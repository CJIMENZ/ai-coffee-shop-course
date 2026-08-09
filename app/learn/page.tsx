import PublicNav from "@/app/components/PublicNav";
import { courseModules } from "@/lib/course-manifest";
import LearnCourse from "./LearnCourse";
import styles from "./learn.module.css";

export const metadata = { title: "Learn", description: "Fourteen practical modules from AI fundamentals to agents and shipping a web app." };
export default function LearnPage(){return <main className={styles.page}><PublicNav /><LearnCourse modules={courseModules} /></main>;}
