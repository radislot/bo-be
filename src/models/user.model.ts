// MySQL `users` table row + public shape
export interface UserRow {
  id: string;
  name: string;
  email: string;
  password_hash: string;
  created_at: Date;
}

export interface PublicUser {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export const toPublicUser = (u: UserRow): PublicUser => ({
  id: u.id,
  name: u.name,
  email: u.email,
  createdAt: new Date(u.created_at).toISOString(),
});
