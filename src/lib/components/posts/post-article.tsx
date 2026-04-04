import { PostBody, } from './post-body';
import { PostFooter } from './post-footer';
import { PostHeader } from './post-header';
import { Post } from '@/lib/api';

export interface PostArticleProps {
  post: Post;
};

export function PostArticle({ post }: PostArticleProps) {
  return (
    <article className='post max-w-3xl' id={`post-${post.id}`}>
      <PostHeader post={post} />
      <PostBody post={post} />
      <PostFooter post={post} />
    </article>
  );
}
