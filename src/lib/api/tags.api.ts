import { Query, toParams } from './query.util';

/**
 * Tags
 * -----------------------------------------------------------------------------
 * @see https://developer.wordpress.org/rest-api/reference/tags/
 */

export interface Tag {
  id: number;
  count: number;
  description: string;
  link: string;
  name: string;
  slug: string;
  taxonomy: string;
  meta: unknown[];
  _links: Record<string, unknown>;
}

export interface TagQuery extends Query {}

const endpoint = `${process.env.BLOG_URL!}/wp/v2`;

export async function queryTags(query: TagQuery = {}): Promise<Tag[]> {
  const res = await fetch(`${endpoint}/tags?${toParams(query)}`);

  if (res.ok) {
    return res.json();
  }

  return [];
}
