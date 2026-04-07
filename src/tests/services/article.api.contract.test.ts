import prismaMock from '../prisma-mock';
import { createArticle, updateArticle } from '../../app/routes/article/article.service';

describe('ArticleService - API contract', () => {
  describe('createArticle', () => {
    test('should return an article object with slug on success', async () => {
      // Arrange
      const articleInput = {
        title: 'Test Article',
        description: 'Test desc',
        body: 'Test body',
        tagList: ['tag1', 'tag2']
      };
      const userId = 1;
      // Mock prisma response
      prismaMock.article.create.mockResolvedValue({
        ...articleInput,
        slug: 'test-article-1',
        createdAt: new Date(),
        updatedAt: new Date(),
        tagList: [{ name: 'tag1' }, { name: 'tag2' }],
        author: { username: 'user', bio: null, image: null, followedBy: [] },
        favoritedBy: [],
        id: 1,
        authorId: 1
      });
      // Act
      const result = await createArticle(articleInput, userId);
      // Assert
      expect(result).toHaveProperty('slug');
      expect(result).toHaveProperty('title', 'Test Article');
    });
    test('should throw error and not return article on invalid input', async () => {
      await expect(createArticle({}, 1)).rejects.toThrow();
    });
  });

  describe('updateArticle', () => {
    test('should return an article object with slug on success', async () => {
      // Arrange
      const articleInput = {
        title: 'Updated Article',
        description: 'Updated desc',
        body: 'Updated body',
        tagList: ['tag1']
      };
      const slug = 'test-article-1';
      const userId = 1;
      prismaMock.article.findFirst.mockResolvedValue({
        author: { id: userId, username: 'user' }
      });
      prismaMock.article.update.mockResolvedValue({
        ...articleInput,
        slug: 'updated-article-1',
        createdAt: new Date(),
        updatedAt: new Date(),
        favoritedBy: [],
        author: { username: 'user', bio: null, image: null, followedBy: [] },
        tagList: [{ name: 'tag1' }],
        id: 1,
        authorId: 1
      });
      // Act
      const result = await updateArticle(articleInput, slug, userId);
      // Assert
      expect(result).toHaveProperty('slug');
      expect(result).toHaveProperty('title', 'Updated Article');
    });
    test('should throw error and not return article on invalid input', async () => {
      await expect(updateArticle({}, 'test-article-1', 1)).rejects.toThrow();
    });
  });
});
