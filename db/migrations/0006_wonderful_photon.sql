CREATE TYPE "public"."tracks" AS ENUM('sat', 'act');--> statement-breakpoint
ALTER TABLE "modules" ADD COLUMN "track" "tracks" DEFAULT 'sat' NOT NULL;