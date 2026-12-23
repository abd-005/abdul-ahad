import "server-only";
import { db } from "@/lib/db";

export const getPublishedPosts = () =>
  db.blogPost.findMany({
    where: { publishedAt: { lte: new Date() } },
    orderBy: { publishedAt: "desc" },
    include: { cover: true },
  });
