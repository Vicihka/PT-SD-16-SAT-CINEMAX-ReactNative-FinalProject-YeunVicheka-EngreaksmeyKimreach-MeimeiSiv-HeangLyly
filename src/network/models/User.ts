export interface User {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  profile_photo_path: string | null;
  email_verified_at: string | null;
  two_factor_secret: string | null;
  two_factor_recovery_codes: string | null;
  two_factor_confirmed_at: string | null;
  created_at: string | null;
  updated_at: string | null;
  name: string;
  profile_photo_url: string;
}
