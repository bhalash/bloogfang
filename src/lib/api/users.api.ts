/**
 * Users
 * -----------------------------------------------------------------------------
 * @see https://developer.wordpress.org/rest-api/reference/users/
 */

export interface User {
  id: number;
  name: string;
  url: string;
  description: string;
  link: string;
  slug: string;
  avatar_urls: {
    24: string;
    48: string;
    96: string;
  };
  meta: unknown[];
  _links: Record<string, unknown>;
}

const endpoint = `${process.env.BLOG_URL!}/wp/v2`;

export async function queryUsers(): Promise<User[]> {
  const res = await fetch(`${endpoint}/users`);
  return res.json();
}

export async function fetchUser(id: number): Promise<User | undefined> {
  const res = await fetch(`${endpoint}/users/${id}`);

  if (res.ok) {
    return res.json();
  }

  return undefined; // 404
}
