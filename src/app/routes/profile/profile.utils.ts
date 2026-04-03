import { User } from '../auth/user.model';
import { Profile } from './profile.model';

const profileMapper = (user: any, id: number | undefined): Profile => ({
  username: user.username,
  bio: user.bio,
  image: user.image || 'https://img.freepik.com/free-vector/user-circles-set_78370-4704.jpg',
  following: id
    ? user?.followedBy.some((followingUser: Partial<User>) => followingUser.id === id)
    : false,
});

export default profileMapper;
