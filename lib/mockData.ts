// lib/mockData.ts
// Mock data representing the GraphQL schema from the designs

import { SchemaData } from '@/types/schema';

export const mockSchemaData: SchemaData = {
  queries: [
    {
      name: 'user',
      type: 'query',
      description: 'Retrieve user information by ID or email',
      fields: [
        {
          name: 'id',
          type: 'ID',
          nullable: false,
          description: 'Unique identifier for the user'
        },
        {
          name: 'email',
          type: 'String',
          nullable: false,
          description: 'Email address of the user'
        },
        {
          name: 'name',
          type: 'String',
          nullable: true,
          description: 'Full name of the user'
        },
        {
          name: 'profile',
          type: 'UserProfile',
          nullable: true,
          description: 'User profile information'
        },
        {
          name: 'posts',
          type: '[Post]',
          nullable: true,
          description: 'List of posts created by the user'
        }
      ],
      examples: [
        {
          title: 'Get User by ID',
          description: 'Fetch a user and their profile information using their unique ID',
          code: `query GetUser($userId: ID!) {
  user(id: $userId) {
    id
    email
    name
    profile {
      bio
      avatarUrl
      location
    }
  }
}`
        },
        {
          title: 'Get User with Posts',
          description: 'Retrieve a user along with all their posts in a single query',
          code: `query GetUserWithPosts($userId: ID!) {
  user(id: $userId) {
    id
    email
    name
    posts {
      id
      title
      content
    }
  }
}`
        }
      ]
    },
    {
      name: 'posts',
      type: 'query',
      description: 'Retrieve a list of posts with optional filtering',
      fields: [
        {
          name: 'id',
          type: 'ID',
          nullable: false,
          description: 'Unique identifier for the post'
        },
        {
          name: 'title',
          type: 'String',
          nullable: false,
          description: 'Title of the post'
        },
        {
          name: 'content',
          type: 'String',
          nullable: false,
          description: 'Content of the post'
        }
      ]
    },
    {
      name: 'organizations',
      type: 'query',
      description: 'Retrieve organizations with pagination support',
      fields: [
        {
          name: 'id',
          type: 'ID',
          nullable: false,
          description: 'Unique identifier for the organization'
        },
        {
          name: 'name',
          type: 'String',
          nullable: false,
          description: 'Name of the organization'
        }
      ]
    }
  ],
  mutations: [
    {
      name: 'createPost',
      type: 'mutation',
      description: 'Create a new post',
      fields: [
        {
          name: 'title',
          type: 'String',
          nullable: false,
          description: 'Title of the post'
        },
        {
          name: 'content',
          type: 'String',
          nullable: false,
          description: 'Content of the post'
        },
        {
          name: 'authorId',
          type: 'ID',
          nullable: false,
          description: 'ID of the post author'
        },
        {
          name: 'tags',
          type: '[String]',
          nullable: true,
          description: 'List of tags for the post'
        }
      ]
    },
    {
      name: 'updateUser',
      type: 'mutation',
      description: 'Update user information',
      fields: [
        {
          name: 'id',
          type: 'ID',
          nullable: false,
          description: 'ID of the user to update'
        },
        {
          name: 'name',
          type: 'String',
          nullable: true,
          description: 'Updated name'
        },
        {
          name: 'email',
          type: 'String',
          nullable: true,
          description: 'Updated email address'
        }
      ]
    }
  ],
  types: [
    {
      name: 'User',
      description: 'Represents a user in the system',
      fields: [
        {
          name: 'id',
          type: 'ID',
          nullable: false,
          description: 'Unique identifier'
        },
        {
          name: 'email',
          type: 'String',
          nullable: false,
          description: 'Email address'
        },
        {
          name: 'name',
          type: 'String',
          nullable: true,
          description: 'Full name'
        },
        {
          name: 'createdAt',
          type: 'DateTime',
          nullable: false,
          description: 'Account creation timestamp'
        },
        {
          name: 'profile',
          type: 'UserProfile',
          nullable: true,
          description: 'Extended profile information'
        }
      ],
      relatedTypes: ['UserProfile', 'Post']
    },
    {
      name: 'UserProfile',
      description: 'Extended user profile information',
      fields: [
        {
          name: 'bio',
          type: 'String',
          nullable: true,
          description: 'User biography'
        },
        {
          name: 'avatarUrl',
          type: 'String',
          nullable: true,
          description: 'URL to user avatar image'
        },
        {
          name: 'location',
          type: 'String',
          nullable: true,
          description: 'User location'
        },
        {
          name: 'website',
          type: 'String',
          nullable: true,
          description: 'User website URL'
        }
      ],
      relatedTypes: ['User']
    },
    {
      name: 'Post',
      description: 'Represents a blog post or article',
      fields: [
        {
          name: 'id',
          type: 'ID',
          nullable: false,
          description: 'Unique identifier'
        },
        {
          name: 'title',
          type: 'String',
          nullable: false,
          description: 'Post title'
        },
        {
          name: 'content',
          type: 'String',
          nullable: false,
          description: 'Post content'
        },
        {
          name: 'authorId',
          type: 'ID',
          nullable: false,
          description: 'ID of the post author'
        },
        {
          name: 'createdAt',
          type: 'DateTime',
          nullable: false,
          description: 'Post creation timestamp'
        },
        {
          name: 'tags',
          type: '[String]',
          nullable: true,
          description: 'List of post tags'
        }
      ],
      relatedTypes: ['User']
    },
    {
      name: 'Organization',
      description: 'Represents an organization or company',
      fields: [
        {
          name: 'id',
          type: 'ID',
          nullable: false,
          description: 'Unique identifier'
        },
        {
          name: 'name',
          type: 'String',
          nullable: false,
          description: 'Organization name'
        },
        {
          name: 'description',
          type: 'String',
          nullable: true,
          description: 'Organization description'
        },
        {
          name: 'members',
          type: '[User]',
          nullable: true,
          description: 'Organization members'
        }
      ],
      relatedTypes: ['User']
    }
  ],
  stats: {
    queries: 3,
    mutations: 2,
    types: 4,
    examples: 5
  }
};
