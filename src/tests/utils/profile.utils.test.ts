import profileMapper from '../../app/routes/profile/profile.utils';

describe('ProfileUtils', () => {
  describe('profileMapper', () => {
    test('should return a profile', () => {
      // Given
      const user = {
        username: 'RealWorld',
        bio: 'My happy life',
        image: 'https://img.freepik.com/free-vector/user-circles-set_78370-4704.jpg',
        followedBy: [],
      };
      const id = 123;

      // When
      const expected = {
        username: 'RealWorld',
        bio: 'My happy life',
        image: 'https://img.freepik.com/free-vector/user-circles-set_78370-4704.jpg',
        following: false,
      };

      // Then
      expect(profileMapper(user, id)).toEqual(expected);
    });

    test('should return a profile followed by the user', () => {
      // Given
      const user = {
        username: 'RealWorld',
        bio: 'My happy life',
        image: 'https://img.freepik.com/free-vector/user-circles-set_78370-4704.jpg',
        followedBy: [
          {
            id: 123,
          },
        ],
      };
      const id = 123;

      // When
      const expected = {
        username: 'RealWorld',
        bio: 'My happy life',
        image: 'https://img.freepik.com/free-vector/user-circles-set_78370-4704.jpg',
        following: true,
      };

      // Then
      expect(profileMapper(user, id)).toEqual(expected);
    });

    test('should return a profile not followed by the user', () => {
      // Given
      const user = {
        username: 'RealWorld',
        bio: 'My happy life',
        image: 'https://img.freepik.com/free-vector/user-circles-set_78370-4704.jpg',
        followedBy: [
          {
            username: 'NotRealWorld',
          },
        ],
      };
      const id = 123;

      // When
      const expected = {
        username: 'RealWorld',
        bio: 'My happy life',
        image: 'https://img.freepik.com/free-vector/user-circles-set_78370-4704.jpg',
        following: false,
      };

      // Then
      expect(profileMapper(user, id)).toEqual(expected);
    });
  });
});
