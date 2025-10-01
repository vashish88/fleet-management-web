export interface User {
  name?: string | null;
  email?: string | null;
  username?: string | null;
  password?: string | null;
  unit?: string | null;
  phone_number?: string | null;
  role?: string | null;
}

interface Roles {
  roles?: Array<string>;
  permissions?: Array<string>;
}
