import "server-only";
import { db } from "@/lib/db";

export const getEducation = () =>
  db.education.findMany({ orderBy: { startYear: "desc" } });
