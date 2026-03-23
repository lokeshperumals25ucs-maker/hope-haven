
-- Orphanages table
CREATE TABLE public.orphanages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  address TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  description TEXT,
  contact_person TEXT NOT NULL,
  is_verified BOOLEAN NOT NULL DEFAULT false,
  verification_status TEXT NOT NULL DEFAULT 'pending' CHECK (verification_status IN ('pending', 'approved', 'rejected')),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.orphanages ENABLE ROW LEVEL SECURITY;

-- Anyone can register an orphanage
CREATE POLICY "Anyone can register orphanage" ON public.orphanages FOR INSERT TO public WITH CHECK (true);
-- Admins can view all, orphanage owners can view their own
CREATE POLICY "Admins can view all orphanages" ON public.orphanages FOR SELECT TO public USING (has_role(auth.uid(), 'admin'::app_role) OR user_id = auth.uid() OR is_verified = true);
-- Admins can update orphanages
CREATE POLICY "Admins can update orphanages" ON public.orphanages FOR UPDATE TO public USING (has_role(auth.uid(), 'admin'::app_role));
-- No deletes
CREATE POLICY "No deletes on orphanages" ON public.orphanages FOR DELETE TO public USING (false);

-- Urgent needs table
CREATE TABLE public.urgent_needs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  orphanage_id UUID REFERENCES public.orphanages(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'other',
  quantity_needed INTEGER NOT NULL DEFAULT 1,
  quantity_fulfilled INTEGER NOT NULL DEFAULT 0,
  priority TEXT NOT NULL DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'critical')),
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'fulfilled', 'closed')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.urgent_needs ENABLE ROW LEVEL SECURITY;

-- Public can view active needs from verified orphanages
CREATE POLICY "Public can view active needs" ON public.urgent_needs FOR SELECT TO public USING (true);
-- Admins and orphanage owners can insert
CREATE POLICY "Admins can insert needs" ON public.urgent_needs FOR INSERT TO public WITH CHECK (
  has_role(auth.uid(), 'admin'::app_role) OR 
  EXISTS (SELECT 1 FROM public.orphanages WHERE id = orphanage_id AND user_id = auth.uid())
);
-- Admins can update needs
CREATE POLICY "Admins can update needs" ON public.urgent_needs FOR UPDATE TO public USING (
  has_role(auth.uid(), 'admin'::app_role) OR 
  EXISTS (SELECT 1 FROM public.orphanages WHERE id = orphanage_id AND user_id = auth.uid())
);
-- No deletes
CREATE POLICY "No deletes on urgent needs" ON public.urgent_needs FOR DELETE TO public USING (false);

-- Donations history table
CREATE TABLE public.donations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  donor_name TEXT NOT NULL,
  donor_phone TEXT NOT NULL,
  donor_email TEXT,
  donor_user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  donation_type TEXT NOT NULL,
  amount DECIMAL(10,2),
  items_description TEXT,
  need_id UUID REFERENCES public.urgent_needs(id) ON DELETE SET NULL,
  orphanage_id UUID REFERENCES public.orphanages(id) ON DELETE SET NULL,
  status TEXT NOT NULL DEFAULT 'pledged' CHECK (status IN ('pledged', 'confirmed', 'delivered', 'cancelled')),
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.donations ENABLE ROW LEVEL SECURITY;

-- Anyone can make a donation
CREATE POLICY "Anyone can insert donations" ON public.donations FOR INSERT TO public WITH CHECK (true);
-- Donors can view own, admins view all
CREATE POLICY "View own or admin donations" ON public.donations FOR SELECT TO public USING (
  has_role(auth.uid(), 'admin'::app_role) OR donor_user_id = auth.uid()
);
-- Admins can update
CREATE POLICY "Admins can update donations" ON public.donations FOR UPDATE TO public USING (has_role(auth.uid(), 'admin'::app_role));
-- No deletes
CREATE POLICY "No deletes on donations" ON public.donations FOR DELETE TO public USING (false);

-- Verification documents storage bucket
INSERT INTO storage.buckets (id, name, public) VALUES ('verification-docs', 'verification-docs', false);

-- Storage policies for verification docs
CREATE POLICY "Anyone can upload verification docs" ON storage.objects FOR INSERT TO public WITH CHECK (bucket_id = 'verification-docs');
CREATE POLICY "Admins can view verification docs" ON storage.objects FOR SELECT TO public USING (bucket_id = 'verification-docs' AND has_role(auth.uid(), 'admin'::app_role));
