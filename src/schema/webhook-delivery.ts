import { index, pgTable, text, timestamp } from "drizzle-orm/pg-core";

// One row per accepted signed webhook delivery, keyed on its timestamped
// signature, so a captured delivery replayed inside the signature's tolerance
// window is recognized and ignored. Rows only need to outlive that window; the
// API purges old ones on a timer (received_at backs that purge)
export const webhookDelivery = pgTable(
  "webhook_delivery",
  {
    key: text("key").primaryKey(),
    receivedAt: timestamp("received_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("webhook_delivery_received_at_idx").on(t.receivedAt)],
);
