import type { Project } from "@/types/content";
import { azarkOs } from "./azark-os";
import { roadmapsEcosystem } from "./roadmaps-ecosystem";
import { roadmapsTrading } from "./roadmaps-trading";

/** Display order is explicit and independent from the file system. */
export const projects: Project[] = [azarkOs, roadmapsTrading, roadmapsEcosystem];

export const PROJECT_SLUGS = projects.map((project) => project.slug);
