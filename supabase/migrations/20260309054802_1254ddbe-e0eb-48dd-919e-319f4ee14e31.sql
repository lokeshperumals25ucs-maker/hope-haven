
-- Create courier status enum
CREATE TYPE public.courier_status AS ENUM ('requested', 'accepted', 'picked_up', 'out_for_delivery', 'delivered');

-- Create courier_requests table
CREATE TABLE public.courier_requests (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  sender_name TEXT NOT NULL,
  sender_phone TEXT NOT NULL,
  pickup_address TEXT NOT NULL,
  item_type TEXT NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 1,
  delivery_address TEXT NOT NULL,
  receiver_name TEXT,
  receiver_phone TEXT,
  status courier_status NOT NULL DEFAULT 'requested',
  delivery_partner_id UUID,
  otp_code TEXT,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create delivery_partners table
CREATE TABLE public.delivery_partners (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  address TEXT,
  is_available BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.courier_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.delivery_partners ENABLE ROW LEVEL SECURITY;

-- Courier requests: anyone can insert
CREATE POLICY "Anyone can submit courier requests" ON public.courier_requests FOR INSERT WITH CHECK (true);
-- Only admins can view all courier requests
CREATE POLICY "Only admins can view courier requests" ON public.courier_requests FOR SELECT USING (has_role(auth.uid(), 'admin'::app_role));
-- Only admins can update courier requests
CREATE POLICY "Only admins can update courier requests" ON public.courier_requests FOR UPDATE USING (has_role(auth.uid(), 'admin'::app_role));
-- No deletes
CREATE POLICY "No deletes on courier requests" ON public.courier_requests FOR DELETE USING (false);

-- Delivery partners: anyone can register
CREATE POLICY "Anyone can register as delivery partner" ON public.delivery_partners FOR INSERT WITH CHECK (true);
-- Only admins can view delivery partners
CREATE POLICY "Only admins can view delivery partners" ON public.delivery_partners FOR SELECT USING (has_role(auth.uid(), 'admin'::app_role));
-- Only admins can update delivery partners
CREATE POLICY "Only admins can update delivery partners" ON public.delivery_partners FOR UPDATE USING (has_role(auth.uid(), 'admin'::app_role));
-- No deletes
CREATE POLICY "No deletes on delivery partners" ON public.delivery_partners FOR DELETE USING (false);

-- Add foreign key for delivery_partner_id
ALTER TABLE public.courier_requests ADD CONSTRAINT courier_requests_delivery_partner_fk FOREIGN KEY (delivery_partner_id) REFERENCES public.delivery_partners(id);
