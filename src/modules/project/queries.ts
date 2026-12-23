import "server-only";
import { db } from "@/lib/db";

const withTechnologies = {
  cover: true,
  technologies: { include: { technology: true } },
} as const;

export const getProjects = () =>
  db.project.findMany({ orderBy: { position: "asc" }, include: withTechnologies });

export const getProjectBySlug = (slug: string) =>
  db.project.findUnique({
    where: { slug },
    include: { ...withTechnologies, notes: { orderBy: { position: "asc" } } },
  });
