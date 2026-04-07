# Article API Contract: Creation and Update

## Endpoints

- **POST /api/articles**: Creates a new article.
- **PUT /api/articles/:slug**: Updates an existing article.

## Success Response Structure

```
{
  "article": {
    "slug": "string",
    "title": "string",
    "description": "string",
    "body": "string",
    "tagList": ["string"],
    "createdAt": "string (ISO date)",
    "updatedAt": "string (ISO date)",
    "favorited": true,
    "favoritesCount": 0,
    "author": {
      "username": "string",
      "bio": "string | null",
      "image": "string | null",
      "following": false
    }
  }
}
```

- The `article` object and its `slug` property are always present on success.

## Error Response Structure

```
{
  "errors": {
    "field": ["error message"]
  }
}
```

- On error, the response contains an `errors` object with details.

## Rules

- Both creation and update endpoints must always return a response with an `article` object containing a `slug` property on success.
- On error, return a clear error structure as above.

## Example

### Success
```
{
  "article": {
    "slug": "my-article-1",
    "title": "My Article",
    "description": "About my article",
    "body": "This is the body.",
    "tagList": ["tag1", "tag2"],
    "createdAt": "2026-04-07T12:00:00.000Z",
    "updatedAt": "2026-04-07T12:00:00.000Z",
    "favorited": false,
    "favoritesCount": 0,
    "author": {
      "username": "johndoe",
      "bio": null,
      "image": null,
      "following": false
    }
  }
}
```

### Error
```
{
  "errors": {
    "title": ["can't be blank"]
  }
}
```

## Notes
- The backend enforces this contract in controller/service logic.
- The frontend expects this structure and handles errors defensively.
