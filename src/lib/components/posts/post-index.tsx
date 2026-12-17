import { Post } from '@/lib/api';
import { ShortPost } from '@/lib/components/posts';

export interface PostIndexProps {
  posts: Post[];
}

export function PostIndex({ posts }: PostIndexProps) {
  return (
    <section className='flex flex-col gap-6 max-w-5xl'>
      {posts.map((post) => <ShortPost key={post.slug} post={post} />)}
    </section>
  );
}
