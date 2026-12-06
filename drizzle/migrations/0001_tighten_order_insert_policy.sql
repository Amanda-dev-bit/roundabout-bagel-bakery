DROP POLICY IF EXISTS "Visitors can submit an order" ON public.order_submissions;
CREATE POLICY "Visitors can submit a valid order" ON public.order_submissions
FOR INSERT TO anon
WITH CHECK (
  char_length(btrim(name)) BETWEEN 1 AND 120
  AND char_length(email) BETWEEN 3 AND 255
  AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND (phone IS NULL OR char_length(phone) <= 40)
  AND char_length(btrim(order_details)) BETWEEN 1 AND 3000
  AND (when_needed IS NULL OR char_length(when_needed) <= 200)
);