import "server-only";
import { db } from "@/lib/db";

export const getExperiences = () =>
  db.experience.findMany({
    orderBy: { startDate: "desc" },
    include: { points: { orderBy: { position: "asc" } } },
  });
