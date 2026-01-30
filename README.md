# GraphQL Schema Explorer

A minimal Next.js 14 application for exploring GraphQL schema documentation.

## Project Structure

```
graphql-explorer/
├── app/                          # Next.js App Router (Pages)
│   ├── layout.tsx               # Root layout with Header component
│   ├── page.tsx                 # Home page - Schema overview with category cards
│   ├── not-found.tsx            # 404 error page
│   │
│   ├── queries/                 # Queries section
│   │   ├── page.tsx            # List all queries
│   │   └── [queryName]/        # Dynamic route for individual queries
│   │       └── page.tsx        # Query detail page
│   │
│   ├── mutations/               # Mutations section
│   │   ├── page.tsx            # List all mutations
│   │   └── [mutationName]/     # Dynamic route for individual mutations
│   │       └── page.tsx        # Mutation detail page
│   │
│   ├── types/                   # Object types section
│   │   ├── page.tsx            # List all types
│   │   └── [typeName]/         # Dynamic route for individual types
│   │       └── page.tsx        # Type detail page
│   │
│   └── search/                  # Search functionality
│       └── page.tsx            # Search results page
│
├── components/                  # React Components
│   ├── layout/                 # Layout components
│   │   └── Header.tsx          # Header with logo and search bar
│   │
│   └── schema/                 # Schema-specific components
│       ├── CategoryCard.tsx    # Card for home page categories
│       ├── OperationList.tsx   # List of queries/mutations
│       ├── TypeList.tsx        # List of object types
│       ├── FieldsTable.tsx     # Table displaying fields
│       ├── ExampleQueries.tsx  # Code examples display
│       └── RelatedTypes.tsx    # Related type links
│
├── lib/                         # Utilities and data
│   ├── mockData.ts             # Mock GraphQL schema data
│   └── schemaUtils.ts          # Data fetching utilities
│
├── types/                       # TypeScript type definitions
│   └── schema.ts               # Schema data types
│
├── package.json                 # Dependencies
├── tsconfig.json               # TypeScript configuration
├── next.config.js              # Next.js configuration
└── README.md                   # This file
```

## File Purposes

### App Directory (Routing)

**`app/layout.tsx`**
- Root layout component that wraps all pages
- Includes the Header component with search functionality
- Defines metadata for the application

**`app/page.tsx`**
- Home page showing schema overview
- Displays three category cards (Queries, Mutations, Types)
- Shows statistics bar at the bottom

**`app/queries/page.tsx`**
- Lists all available queries
- Uses OperationList component

**`app/queries/[queryName]/page.tsx`**
- Dynamic route for individual query details
- Shows fields table and example queries
- URL pattern: `/queries/user`, `/queries/posts`, etc.

**`app/mutations/page.tsx`**
- Lists all available mutations
- Uses OperationList component

**`app/mutations/[mutationName]/page.tsx`**
- Dynamic route for individual mutation details
- Shows fields table
- URL pattern: `/mutations/createPost`, `/mutations/updateUser`, etc.

**`app/types/page.tsx`**
- Lists all object types
- Uses TypeList component

**`app/types/[typeName]/page.tsx`**
- Dynamic route for individual type details
- Shows fields table and related types
- URL pattern: `/types/User`, `/types/Post`, etc.

**`app/search/page.tsx`**
- Search results page
- Accepts `q` query parameter: `/search?q=user`
- Displays results grouped by category

**`app/not-found.tsx`**
- 404 error page for invalid routes

### Components

**Layout Components:**

**`components/layout/Header.tsx`**
- Site header with logo and title
- Search bar with form submission
- Client component (uses hooks and routing)

**Schema Components:**

**`components/schema/CategoryCard.tsx`**
- Reusable card component for home page
- Props: title, description, count, href, icon
- Links to category pages

**`components/schema/OperationList.tsx`**
- Displays list of queries or mutations
- Props: operations array, type ('query' | 'mutation')
- Shows badge, name, description, field count

**`components/schema/TypeList.tsx`**
- Displays list of object types
- Props: types array
- Shows badge, name, description, field count

**`components/schema/FieldsTable.tsx`**
- Table component for displaying fields
- Columns: Name, Type, Nullable, Description
- Makes type names clickable (links to type pages)
- Distinguishes primitive types from custom types

**`components/schema/ExampleQueries.tsx`**
- Displays code examples for queries
- Shows title, description, and code block
- Includes "Open in Playground" button

**`components/schema/RelatedTypes.tsx`**
- Shows links to related types
- Pills/tags style linking

### Library Files

**`lib/mockData.ts`**
- Contains mock GraphQL schema data
- Defines queries (user, posts, organizations)
- Defines mutations (createPost, updateUser)
- Defines types (User, UserProfile, Post, Organization)
- Includes example queries

**`lib/schemaUtils.ts`**
- Utility functions for data access
- `getSchemaData()` - Returns full schema
- `getOperationByName()` - Finds specific query/mutation
- `getTypeByName()` - Finds specific type
- `searchSchema()` - Searches across all schema elements

### Type Definitions

**`types/schema.ts`**
- TypeScript interfaces for schema data
- `Field` - Individual field definition
- `Operation` - Query or mutation
- `ObjectType` - Custom type definition
- `Example` - Code example
- `SchemaStats` - Statistics
- `SchemaData` - Complete schema structure

## Routes

The application supports the following routes:

- `/` - Home page
- `/queries` - All queries
- `/queries/[name]` - Individual query (e.g., `/queries/user`)
- `/mutations` - All mutations
- `/mutations/[name]` - Individual mutation (e.g., `/mutations/createPost`)
- `/types` - All types
- `/types/[name]` - Individual type (e.g., `/types/User`)
- `/search?q=[term]` - Search results (e.g., `/search?q=user`)

## Data Flow

1. **Server Components** (pages) fetch data using utility functions from `lib/schemaUtils.ts`
2. **Utility functions** access data from `lib/mockData.ts`
3. **Components** receive data as props and render UI
4. **Client components** handle interactivity (search, navigation)

## Key Features

✅ **Static Rendering** - All pages are statically generated at build time  
✅ **Type Safety** - Full TypeScript coverage with defined interfaces  
✅ **Dynamic Routes** - Detail pages use Next.js dynamic segments  
✅ **Search** - Full-text search across queries, mutations, and types  
✅ **Navigation** - Back buttons and breadcrumbs  
✅ **Type Linking** - Clickable type references in tables  

## Running the Application

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Next Steps (Not Included)

This is a minimal implementation without styling. To complete the application:

1. Add CSS/Tailwind for styling
2. Add loading states with Suspense boundaries
3. Add error boundaries
4. Implement responsive design
5. Add syntax highlighting for code examples
6. Add copy-to-clipboard functionality
7. Connect to real GraphQL introspection API
8. Add filtering and sorting
9. Add keyboard navigation
10. Improve accessibility (ARIA labels, focus management)

## Technology Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **React 18** - UI library
- **Server Components** - Default rendering strategy
- **Client Components** - For interactive elements
