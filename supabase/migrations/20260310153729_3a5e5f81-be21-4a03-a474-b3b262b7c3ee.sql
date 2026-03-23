
-- Function to lookup courier requests by sender phone (bypasses RLS)
CREATE OR REPLACE FUNCTION public.lookup_courier_by_phone(_phone text)
RETURNS SETOF public.courier_requests
LANGUAGE sql
STABLE SECURITY DEFINER
SET search_path TO 'public'
AS $$
  SELECT * FROM public.courier_requests
  WHERE sender_phone = _phone
  ORDER BY created_at DESC;
$$;

-- Function to verify OTP and mark as delivered (bypasses RLS)
CREATE OR REPLACE FUNCTION public.verify_delivery_otp(_request_id uuid, _otp text)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
DECLARE
  _found boolean;
BEGIN
  SELECT EXISTS (
    SELECT 1 FROM public.courier_requests
    WHERE id = _request_id
      AND otp_code = _otp
      AND status = 'out_for_delivery'
  ) INTO _found;

  IF _found THEN
    UPDATE public.courier_requests
    SET status = 'delivered', updated_at = now()
    WHERE id = _request_id;
    RETURN true;
  END IF;

  RETURN false;
END;
$$;
