import "server-only";
import { db } from "@/lib/db";

export const getSkillsByCategory = () =>
  db.skillCategory.findMany({
    orderBy: { position: "asc" },
    include: { technologies: { orderBy: { name: "asc" } } },
  });
