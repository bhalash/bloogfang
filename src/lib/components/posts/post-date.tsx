import { Post } from '@/lib/api';
import { formatISO } from 'date-fns';

export interface PostDateProps {
  post: Post;
};

export function PostDate({ post }: PostDateProps) {
  return (
    <time dateTime={post.date}>
      {formatISO(post.date, { representation: 'date' })}
    </time>
  );
}
