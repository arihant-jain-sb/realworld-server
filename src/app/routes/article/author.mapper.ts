import { User } from '../auth/user.model';

const authorMapper = (author: any, id?: number) => ({
  username: author.username,
  bio: author.bio,
  image: author.image || (console.log('Default image URL used for article author:', author.username), "https://api.realworld.io/images/smiley-cyrus.jpeg"), // fallback to default if missing
  following: id
    ? author?.followedBy.some((followingUser: Partial<User>) => followingUser.id === id)
    : false,
});

export default authorMapper;
