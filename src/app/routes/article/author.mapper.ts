import { User } from '../auth/user.model';

const authorMapper = (author: any, id?: number) => ({
  username: author.username,
  bio: author.bio,
  image: author.image || 'https://img.freepik.com/free-vector/user-circles-set_78370-4704.jpg',
  following: id
    ? author?.followedBy.some((followingUser: Partial<User>) => followingUser.id === id)
    : false,
});

export default authorMapper;
