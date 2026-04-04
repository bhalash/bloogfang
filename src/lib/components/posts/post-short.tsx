import Link from 'next/link';
import { Post } from '@/lib/api/posts.api';

import { PostDate } from './post-date';

export interface ShortPostProps {
  post: Post;
};

export async function ShortPost({ post }: ShortPostProps) {
  return (
    <article className={post.class_list.join(' ')} id={`post-${post.id}`}>
      <header>
        <Link href={`/posts/${post.slug}`}>
          <h1
            className='font-bold text-3xl'
            dangerouslySetInnerHTML={{ __html: post.title.rendered }}
          />
          <PostDate post={post} />
        </Link>
      </header>
    </article>
  );
}
