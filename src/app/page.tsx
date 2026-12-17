import { Pagination } from '@/lib/components';
import { Post, queryPosts } from '@/lib/api';
import { PostIndex } from '@/lib/components/posts';

export default async function Home() {
  const posts: Post[] = await queryPosts();

  return (
    <>
      <PostIndex posts={posts} />;
      <Pagination />
    </>
  );
}
