CREATE TABLE public.order_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  order_details TEXT NOT NULL,
  when_needed TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT INSERT ON public.order_submissions TO anon;
GRANT ALL ON public.order_submissions TO service_role;

ALTER TABLE public.order_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Visitors can submit an order"
ON public.order_submissions
FOR INSERT
TO anon
WITH CHECK (true);