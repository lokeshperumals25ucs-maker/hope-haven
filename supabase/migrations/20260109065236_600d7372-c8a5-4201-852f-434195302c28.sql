-- Create volunteer_registrations table
CREATE TABLE public.volunteer_registrations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  role TEXT NOT NULL,
  message TEXT
);

-- Enable Row Level Security
ALTER TABLE public.volunteer_registrations ENABLE ROW LEVEL SECURITY;

-- Anyone can submit volunteer registrations
CREATE POLICY "Anyone can submit volunteer registrations" 
ON public.volunteer_registrations 
FOR INSERT 
WITH CHECK (true);

-- Only admins can view volunteer registrations
CREATE POLICY "Only admins can view volunteer registrations" 
ON public.volunteer_registrations 
FOR SELECT 
USING (has_role(auth.uid(), 'admin'::app_role));

-- No updates allowed
CREATE POLICY "No updates allowed on volunteer registrations" 
ON public.volunteer_registrations 
FOR UPDATE 
USING (false);

-- No deletes allowed
CREATE POLICY "No deletes allowed on volunteer registrations" 
ON public.volunteer_registrations 
FOR DELETE 
USING (false);