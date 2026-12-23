CREATE SCHEMA IF NOT EXISTS "public";

CREATE SCHEMA IF NOT EXISTS "media";

CREATE TYPE "public"."NoteKind" AS ENUM ('challenge', 'improvement');

CREATE TYPE "media"."AssetType" AS ENUM ('image', 'video', 'document');

CREATE TABLE "media"."asset" (
    "id" SERIAL NOT NULL,
    "public_id" TEXT NOT NULL,
    "type" "media"."AssetType" NOT NULL,
    "width" INTEGER,
    "height" INTEGER,
    "alt" TEXT NOT NULL,
    CONSTRAINT "asset_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "public"."profile" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "bio" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "whatsapp" TEXT,
    "video_url" TEXT,
    "photo_id" INTEGER,
    "resume_id" INTEGER,
    CONSTRAINT "profile_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "public"."social_link" (
    "id" SERIAL NOT NULL,
    "platform" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "position" INTEGER NOT NULL DEFAULT 0,
    CONSTRAINT "social_link_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "public"."skill_category" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "position" INTEGER NOT NULL DEFAULT 0,
    CONSTRAINT "skill_category_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "public"."technology" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "category_id" INTEGER NOT NULL,
    CONSTRAINT "technology_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "public"."project" (
    "id" SERIAL NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "summary" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "live_url" TEXT,
    "repo_url" TEXT,
    "cover_id" INTEGER,
    "position" INTEGER NOT NULL DEFAULT 0,
    CONSTRAINT "project_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "public"."project_technology" (
    "project_id" INTEGER NOT NULL,
    "technology_id" INTEGER NOT NULL,
    CONSTRAINT "project_technology_pkey" PRIMARY KEY ("project_id", "technology_id")
);

CREATE TABLE "public"."project_note" (
    "id" SERIAL NOT NULL,
    "project_id" INTEGER NOT NULL,
    "kind" "public"."NoteKind" NOT NULL,
    "body" TEXT NOT NULL,
    "position" INTEGER NOT NULL DEFAULT 0,
    CONSTRAINT "project_note_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "public"."experience" (
    "id" SERIAL NOT NULL,
    "company" TEXT NOT NULL,
    "role" TEXT NOT NULL,
    "start_date" DATE NOT NULL,
    "end_date" DATE,
    CONSTRAINT "experience_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "public"."experience_point" (
    "id" SERIAL NOT NULL,
    "experience_id" INTEGER NOT NULL,
    "body" TEXT NOT NULL,
    "position" INTEGER NOT NULL DEFAULT 0,
    CONSTRAINT "experience_point_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "public"."education" (
    "id" SERIAL NOT NULL,
    "institute" TEXT NOT NULL,
    "degree" TEXT NOT NULL,
    "start_year" INTEGER NOT NULL,
    "end_year" INTEGER,
    "cgpa" DECIMAL(3,2),
    CONSTRAINT "education_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "public"."blog_post" (
    "id" SERIAL NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "body" TEXT NOT NULL,
    "published_at" TIMESTAMP(3),
    "cover_id" INTEGER,
    CONSTRAINT "blog_post_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "public"."contact_message" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "contact_message_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "asset_public_id_key" ON "media"."asset"("public_id");

CREATE UNIQUE INDEX "social_link_platform_key" ON "public"."social_link"("platform");

CREATE UNIQUE INDEX "skill_category_name_key" ON "public"."skill_category"("name");

CREATE UNIQUE INDEX "technology_name_key" ON "public"."technology"("name");

CREATE UNIQUE INDEX "project_slug_key" ON "public"."project"("slug");

CREATE UNIQUE INDEX "blog_post_slug_key" ON "public"."blog_post"("slug");

CREATE INDEX "technology_category_id_idx" ON "public"."technology"("category_id");

CREATE INDEX "project_technology_technology_id_idx" ON "public"."project_technology"("technology_id");

CREATE INDEX "project_note_project_id_idx" ON "public"."project_note"("project_id");

CREATE INDEX "experience_point_experience_id_idx" ON "public"."experience_point"("experience_id");

ALTER TABLE "public"."profile" ADD CONSTRAINT "profile_photo_id_fkey" FOREIGN KEY ("photo_id") REFERENCES "media"."asset"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "public"."profile" ADD CONSTRAINT "profile_resume_id_fkey" FOREIGN KEY ("resume_id") REFERENCES "media"."asset"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "public"."technology" ADD CONSTRAINT "technology_category_id_fkey" FOREIGN KEY ("category_id") REFERENCES "public"."skill_category"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "public"."project" ADD CONSTRAINT "project_cover_id_fkey" FOREIGN KEY ("cover_id") REFERENCES "media"."asset"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "public"."project_technology" ADD CONSTRAINT "project_technology_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "public"."project"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "public"."project_technology" ADD CONSTRAINT "project_technology_technology_id_fkey" FOREIGN KEY ("technology_id") REFERENCES "public"."technology"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "public"."project_note" ADD CONSTRAINT "project_note_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "public"."project"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "public"."experience_point" ADD CONSTRAINT "experience_point_experience_id_fkey" FOREIGN KEY ("experience_id") REFERENCES "public"."experience"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "public"."blog_post" ADD CONSTRAINT "blog_post_cover_id_fkey" FOREIGN KEY ("cover_id") REFERENCES "media"."asset"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
