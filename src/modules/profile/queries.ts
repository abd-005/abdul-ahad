import "server-only";
import { db } from "@/lib/db";

export const getProfile = () =>
  db.profile.findFirst({ include: { photo: true, resume: true } });

export const getSocialLinks = () =>
  db.socialLink.findMany({ orderBy: { position: "asc" } });
