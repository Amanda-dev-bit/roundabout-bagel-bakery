import { createFileRoute } from "@tanstack/react-router";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import type { Database } from "@/integrations/supabase/types";

export const orderSchema = z.object({
  name: z.string().trim().min(1, "Please tell us your name.").max(80, "That name is too long."),
  email: z
    .string()
    .trim()
    .max(160, "That email address is too long.")
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, "Please give an email address we can reply to."),
  phone: z.string().trim().max(40, "That phone number is too long.").optional(),
  order_details: z
    .string()
    .trim()
    .min(1, "Tell us what you would like.")
    .max(2000, "That order is too long. Please split it into two."),
  when_needed: z.string().trim().max(120, "That is too long.").optional(),
  // Honeypot: real people never fill this in, bots do. Anything in it means a bot.
  company: z.string().max(300).optional(),
});

export const Route = createFileRoute("/api/public/order")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let body: unknown;
        try {
          body = await request.json();
        } catch {
          return Response.json({ ok: false, error: "Please send the order as a form." }, { status: 400 });
        }

        const parsed = orderSchema.safeParse(body);
        if (!parsed.success) {
          const first = parsed.error.issues[0];
          return Response.json(
            { ok: false, error: first ? first.message : "Please check the form and try again." },
            { status: 400 },
          );
        }

        const { name, email, phone, order_details, when_needed } = parsed.data;

        // A bot that filled the hidden field: pretend it worked, store nothing.
        if (parsed.data.company) {
          return Response.json({ ok: true });
        }

        const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
        const supabasePublic = createClient<Database>(process.env["SUPABASE_URL"]!, key, {
          auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
          // Opaque sb_ keys are not JWTs: send only apikey, never the default bearer.
          global: {
            fetch: (input, init) => {
              const h = new Headers(init?.headers);
              if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) h.delete("Authorization");
              h.set("apikey", key);
              return fetch(input, { ...init, headers: h });
            },
          },
        });

        // No SELECT policy for visitors, so ask for nothing back: asking for the new row
        // would make PostgREST read it back and fail the row level security check.
        const { error } = await supabasePublic.from("order_submissions").insert({
          name,
          email,
          phone: phone || null,
          order_details,
          when_needed: when_needed || null,
        });

        if (error) {
          console.error("order submission rejected:", error.message);
          return Response.json(
            { ok: false, error: "We could not send that order. Please try again, or email us." },
            { status: 500 },
          );
        }

        return Response.json({ ok: true });
      },
    },
  },
});
