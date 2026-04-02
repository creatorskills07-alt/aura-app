-- Create enums
CREATE TYPE "public"."payment_status" AS ENUM('pending', 'confirmed', 'failed', 'cancelled');
CREATE TYPE "public"."role" AS ENUM('user', 'admin');
CREATE TYPE "public"."subscription_status" AS ENUM('free', 'pending', 'active', 'cancelled');

-- Create users table
CREATE TABLE "public"."users" (
	"id" bigint PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
	"openId" varchar(64) NOT NULL UNIQUE,
	"name" text,
	"email" varchar(320),
	"loginMethod" varchar(64),
	"role" "public"."role" DEFAULT 'user' NOT NULL,
	"createdAt" timestamp DEFAULT now() NOT NULL,
	"updatedAt" timestamp DEFAULT now() NOT NULL,
	"lastSignedIn" timestamp DEFAULT now() NOT NULL
);

-- Create emotional_profiles table
CREATE TABLE "public"."emotional_profiles" (
	"id" bigint PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
	"user_id" bigint NOT NULL REFERENCES "public"."users"("id") ON DELETE cascade,
	"score_harmonie" bigint DEFAULT 0 NOT NULL,
	"traits" json DEFAULT '[]'::json NOT NULL,
	"dynamique" text,
	"aura_color" varchar(7) DEFAULT '#6B7FD7',
	"aura_intensity" bigint DEFAULT 50,
	"updated_at" timestamp DEFAULT now() NOT NULL
);

-- Create conversation_analyses table
CREATE TABLE "public"."conversation_analyses" (
	"id" bigint PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
	"user_id" bigint NOT NULL REFERENCES "public"."users"("id") ON DELETE cascade,
	"screenshot_url" text NOT NULL,
	"analysis_result" json NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);

-- Create subscriptions table
CREATE TABLE "public"."subscriptions" (
	"id" bigint PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
	"user_id" bigint NOT NULL REFERENCES "public"."users"("id") ON DELETE cascade,
	"plan" varchar(50) DEFAULT 'free' NOT NULL,
	"status" "public"."subscription_status" DEFAULT 'free' NOT NULL,
	"amount" bigint,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);

-- Create payments table
CREATE TABLE "public"."payments" (
	"id" bigint PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
	"user_id" bigint NOT NULL REFERENCES "public"."users"("id") ON DELETE cascade,
	"reference" varchar(100) NOT NULL UNIQUE,
	"amount" bigint NOT NULL,
	"status" "public"."payment_status" DEFAULT 'pending' NOT NULL,
	"confirmed_at" timestamp,
	"confirmed_by" bigint REFERENCES "public"."users"("id"),
	"created_at" timestamp DEFAULT now() NOT NULL
);

-- Create indexes for better query performance
CREATE INDEX "idx_emotional_profiles_user_id" ON "public"."emotional_profiles"("user_id");
CREATE INDEX "idx_conversation_analyses_user_id" ON "public"."conversation_analyses"("user_id");
CREATE INDEX "idx_subscriptions_user_id" ON "public"."subscriptions"("user_id");
CREATE INDEX "idx_payments_user_id" ON "public"."payments"("user_id");
CREATE INDEX "idx_payments_status" ON "public"."payments"("status");
