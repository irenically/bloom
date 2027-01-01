alter function public.touch_updated_at() set search_path = '';
alter function public.verify_owner() set search_path = '';
revoke execute on function public.capture_change() from public, anon, authenticated;
revoke execute on function public.touch_updated_at() from public, anon, authenticated;
revoke execute on function public.verify_owner() from public, anon, authenticated;
