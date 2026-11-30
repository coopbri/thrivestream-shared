CREATE TABLE "webhook_delivery" (
	"key" text PRIMARY KEY NOT NULL,
	"received_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX "webhook_delivery_received_at_idx" ON "webhook_delivery" USING btree ("received_at");