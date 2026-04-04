import { Pagination } from '@/lib/components';
import { Post, queryPosts } from '@/lib/api';
import { PostIndex } from '@/lib/components/posts';

export interface PostPageProps {
  params: Promise<{ page: string; }>;
}

export default async function PostPage({ params }: PostPageProps) {
  const props = await params;
  const page = Number(props?.page || 1);
  const posts: Post[] = await queryPosts({ page });

  return (
    <>
      <PostIndex posts={posts} />
      <Pagination page={page} />
    </>
  );
}
