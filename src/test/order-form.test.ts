import { describe, expect, it } from "vitest";

import { orderSchema } from "@/routes/api/public/order";

// One rule per case, with the values the owner gave: an order only reaches the
// orders table when it carries a name, an address we can reply to, and details.
describe("Order form submissions", () => {
  it("accepts an order with a name, a real email address and what they want", () => {
    const parsed = orderSchema.safeParse({
      name: "Amanda",
      email: "chukwujekwuamanda10@gmail.com",
      order_details: "A dozen plain and six sesame",
      when_needed: "Friday before nine",
      phone: "",
      company: "",
    });

    expect(parsed.success).toBe(true);
  });

  it("rejects an email address we could not reply to", () => {
    const parsed = orderSchema.safeParse({
      name: "Amanda",
      email: "nope",
      order_details: "A dozen plain",
    });

    expect(parsed.success).toBe(false);
  });

  it("rejects an order with nothing in it", () => {
    const parsed = orderSchema.safeParse({
      name: "Amanda",
      email: "a@b.com",
      order_details: "   ",
    });

    expect(parsed.success).toBe(false);
  });

  it("still parses a bot submission so the handler can drop it without storing it", () => {
    const parsed = orderSchema.safeParse({
      name: "Bot",
      email: "a@b.com",
      order_details: "spam me",
      company: "SEO Ltd",
    });

    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect(parsed.data.company).toBe("SEO Ltd");
    }
  });
});
