import { Post } from '@/lib/api/posts.api';
import{ faker } from '@faker-js/faker';

import { Fixture } from './fixture.util';

export const postFixture: Fixture<Post> = ({
  id = faker.number.int(),
  date = faker.date.recent().toISOString(),
  date_gmt = faker.date.recent().toISOString(),
  guid = {
    rendered: faker.internet.url(),
  },
  modified = faker.date.recent().toISOString(),
  modified_gmt = faker.date.recent().toISOString(),
  slug = faker.lorem.slug(),
  status = 'publish',
  type = 'post',
  link = faker.internet.url(),
  title = {
    rendered: faker.book.title(),
  },
  content = {
    rendered: `<p>${faker.lorem.paragraph()}</p>`,
    protected: false,
  },
  excerpt = {
    rendered: `<p>${faker.lorem.sentence()}</p>`,
    protected: false,
  },
  author = faker.number.int(), // todo
  featured_media = 0,
  comment_status = 'closed',
  ping_status = 'closed',
  sticky = false,
  template = '',
  format = 'standard',
  meta = {},
  categories = [], // todo
  tags = [], // todo
  class_list = [], // todo
  _links = {},
} = {}) => ({
  id,
  date,
  date_gmt,
  guid,
  modified,
  modified_gmt,
  slug,
  status,
  type,
  link,
  title,
  content,
  excerpt,
  author,
  featured_media,
  comment_status,
  ping_status,
  sticky,
  template,
  format,
  meta,
  categories,
  tags,
  class_list,
  _links,
});
