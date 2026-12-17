import { Query, toParams } from './query.util';
import { redirect } from 'next/navigation';

/**
 * Posts
 * -----------------------------------------------------------------------------
 * @see https://developer.wordpress.org/rest-api/reference/posts/
 */

const endpoint = `${process.env.BLOG_URL!}/wp/v2`;

export interface Post {
  id: number;
  date: string;
  date_gmt: string;
  guid: {
    rendered: string;
  };
  modified: string;
  modified_gmt: string;
  slug: string;
  status: string;
  type: string;
  link: string;
  title: {
    rendered: string;
  };
  content: {
    rendered: string;
    protected: boolean;
  };
  excerpt: {
    rendered: string;
    protected: boolean;
  };
  author: number; // id of user
  featured_media: number; // id of media
  comment_status: 'open' | 'closed';
  ping_status: 'open' | 'closed';
  sticky: boolean;
  template: string;
  format: string;
  meta: Record<string, unknown>;
  categories: number[]; // ids of categories
  tags: number[]; // ids of tags
  class_list: string[]; // seems like tags rendered as classes
  _links: Record<string, unknown>;
}

export interface PostQuery extends Query {}

export async function queryPosts(query: PostQuery = {}): Promise<Post[]> {
  const res = await fetch(`${endpoint}/posts?${toParams(query)}`);

  if (res.ok) {
    return res.json();
  } else {
    return [];
  }
}

export async function fetchPost(id: number): Promise<Post | undefined> {
  const res = await fetch(`${endpoint}/posts/${id}`);

  if (res.ok) {
    return res.json();
  } else {
    return undefined; // 404
  }
}

/**
 * Find WP post by ID or slug: id will be fully numeric, while slugs will have
 * other alphanumeric characters.
 *
 * TODO(mark 2026-03-16): I'm unhappy with the redirect here as an impure
 * side-effect. Find a better home for it!
 */
export async function findPost(idOrSlug: string): Promise<Post | undefined> {
  if (/^[0-9]+$/.test(idOrSlug)) {
    const post = await fetchPost(Number(idOrSlug));

    if (post) {
      redirect(`/posts/${post.slug}`);
    }
  }

  const [post] = await queryPosts({ slug: idOrSlug });
  return post;
}
