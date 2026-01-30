# GraphQL Schema Explorer - Complete File Structure

## Visual Directory Tree

```
graphql-explorer/
│
├── 📄 package.json                    # Project dependencies and scripts
├── 📄 tsconfig.json                   # TypeScript compiler configuration
├── 📄 next.config.js                  # Next.js configuration
├── 📄 .gitignore                      # Git ignore patterns
├── 📄 README.md                       # Project documentation
│
├── 📁 app/                            # NEXT.JS APP ROUTER (Pages & Routing)
│   │
│   ├── 📄 layout.tsx                  # ROOT LAYOUT - Wraps all pages
│   │                                  # • Includes <Header /> component
│   │                                  # • Defines app metadata
│   │                                  # • Server Component
│   │
│   ├── 📄 page.tsx                    # HOME PAGE - "/"
│   │                                  # • Schema overview
│   │                                  # • Three category cards
│   │                                  # • Statistics bar
│   │                                  # • Server Component
│   │
│   ├── 📄 not-found.tsx               # 404 PAGE
│   │                                  # • Custom 404 error page
│   │                                  # • Link back to home
│   │
│   ├── 📁 queries/                    # QUERIES SECTION
│   │   ├── 📄 page.tsx                # LIST PAGE - "/queries"
│   │   │                              # • Shows all queries
│   │   │                              # • Uses <OperationList />
│   │   │
│   │   └── 📁 [queryName]/            # DYNAMIC ROUTE
│   │       └── 📄 page.tsx            # DETAIL PAGE - "/queries/[name]"
│   │                                  # • Individual query details
│   │                                  # • Fields table
│   │                                  # • Example queries
│   │                                  # • Back button
│   │
│   ├── 📁 mutations/                  # MUTATIONS SECTION
│   │   ├── 📄 page.tsx                # LIST PAGE - "/mutations"
│   │   │                              # • Shows all mutations
│   │   │                              # • Uses <OperationList />
│   │   │
│   │   └── 📁 [mutationName]/         # DYNAMIC ROUTE
│   │       └── 📄 page.tsx            # DETAIL PAGE - "/mutations/[name]"
│   │                                  # • Individual mutation details
│   │                                  # • Fields table
│   │                                  # • Back button
│   │
│   ├── 📁 types/                      # TYPES SECTION
│   │   ├── 📄 page.tsx                # LIST PAGE - "/types"
│   │   │                              # • Shows all object types
│   │   │                              # • Uses <TypeList />
│   │   │
│   │   └── 📁 [typeName]/             # DYNAMIC ROUTE
│   │       └── 📄 page.tsx            # DETAIL PAGE - "/types/[name]"
│   │                                  # • Individual type details
│   │                                  # • Fields table
│   │                                  # • Related types
│   │                                  # • Back button
│   │
│   └── 📁 search/                     # SEARCH SECTION
│       └── 📄 page.tsx                # SEARCH PAGE - "/search?q=..."
│                                      # • Search results
│                                      # • Groups by category
│                                      # • Empty state handling
│
├── 📁 components/                     # REACT COMPONENTS
│   │
│   ├── 📁 layout/                     # LAYOUT COMPONENTS
│   │   └── 📄 Header.tsx              # HEADER COMPONENT
│   │                                  # • Logo and title
│   │                                  # • Search bar with form
│   │                                  # • Client Component ('use client')
│   │                                  # • Uses useRouter for navigation
│   │
│   └── 📁 schema/                     # SCHEMA-SPECIFIC COMPONENTS
│       │
│       ├── 📄 CategoryCard.tsx        # CATEGORY CARD
│       │                              # • Used on home page
│       │                              # • Props: title, description, count, href, icon
│       │                              # • Links to category pages
│       │
│       ├── 📄 OperationList.tsx       # OPERATION LIST
│       │                              # • Displays queries or mutations
│       │                              # • Props: operations[], type
│       │                              # • Links to detail pages
│       │
│       ├── 📄 TypeList.tsx            # TYPE LIST
│       │                              # • Displays object types
│       │                              # • Props: types[]
│       │                              # • Links to detail pages
│       │
│       ├── 📄 FieldsTable.tsx         # FIELDS TABLE
│       │                              # • Displays field information
│       │                              # • Props: fields[]
│       │                              # • Columns: Name, Type, Nullable, Description
│       │                              # • Makes custom types clickable
│       │
│       ├── 📄 ExampleQueries.tsx      # EXAMPLE QUERIES
│       │                              # • Shows code examples
│       │                              # • Props: examples[]
│       │                              # • "Open in Playground" button
│       │
│       └── 📄 RelatedTypes.tsx        # RELATED TYPES
│                                      # • Shows type relationships
│                                      # • Props: types[]
│                                      # • Links to type pages
│
├── 📁 lib/                            # UTILITIES & DATA
│   │
│   ├── 📄 mockData.ts                 # MOCK SCHEMA DATA
│   │                                  # • Complete GraphQL schema
│   │                                  # • 3 queries: user, posts, organizations
│   │                                  # • 2 mutations: createPost, updateUser
│   │                                  # • 4 types: User, UserProfile, Post, Organization
│   │                                  # • Example queries
│   │
│   └── 📄 schemaUtils.ts              # DATA UTILITIES
│                                      # • getSchemaData() - Full schema
│                                      # • getOperationByName() - Find query/mutation
│                                      # • getTypeByName() - Find type
│                                      # • searchSchema() - Search functionality
│
└── 📁 types/                          # TYPESCRIPT DEFINITIONS
    └── 📄 schema.ts                   # SCHEMA TYPES
                                       # • Field interface
                                       # • Operation interface
                                       # • ObjectType interface
                                       # • Example interface
                                       # • SchemaStats interface
                                       # • SchemaData interface
```

## Component Relationships

```
App Layout (layout.tsx)
│
├── Header
│   └── Search Form → /search?q=...
│
└── Pages
    │
    ├── Home (page.tsx)
    │   ├── CategoryCard → /queries
    │   ├── CategoryCard → /mutations
    │   └── CategoryCard → /types
    │
    ├── Queries List (queries/page.tsx)
    │   └── OperationList
    │       └── Links → /queries/[name]
    │
    ├── Query Detail (queries/[queryName]/page.tsx)
    │   ├── FieldsTable
    │   │   └── Type Links → /types/[name]
    │   └── ExampleQueries
    │
    ├── Mutations List (mutations/page.tsx)
    │   └── OperationList
    │       └── Links → /mutations/[name]
    │
    ├── Mutation Detail (mutations/[mutationName]/page.tsx)
    │   └── FieldsTable
    │       └── Type Links → /types/[name]
    │
    ├── Types List (types/page.tsx)
    │   └── TypeList
    │       └── Links → /types/[name]
    │
    ├── Type Detail (types/[typeName]/page.tsx)
    │   ├── FieldsTable
    │   │   └── Type Links → /types/[name]
    │   └── RelatedTypes
    │       └── Links → /types/[name]
    │
    └── Search (search/page.tsx)
        ├── OperationList (queries)
        ├── OperationList (mutations)
        └── TypeList (types)
```

## Data Flow Diagram

```
User Request
    ↓
Next.js Page (Server Component)
    ↓
lib/schemaUtils.ts
    ↓
lib/mockData.ts
    ↓
Data returned to Page
    ↓
Props passed to Components
    ↓
Rendered HTML sent to Browser
```

## File Type Legend

- 📄 `.tsx` files = React Components (TypeScript + JSX)
- 📄 `.ts` files = TypeScript modules (utilities, types)
- 📄 `.js` files = JavaScript configuration
- 📄 `.json` files = Configuration/Data
- 📁 Folders = Directory groupings

## Server vs Client Components

### Server Components (Default)
- All page.tsx files in app/
- All components in components/schema/ (except interactive ones)
- Fetch data on server
- No client-side JavaScript needed

### Client Components (Marked with 'use client')
- components/layout/Header.tsx (uses hooks and router)
- Any component needing interactivity

## Import Path Aliases

The `@/` alias is configured in tsconfig.json to point to the root directory:

```typescript
// These imports are equivalent:
import { getSchemaData } from '@/lib/schemaUtils';
import { getSchemaData } from '../../../lib/schemaUtils';

// Alias makes imports cleaner and easier to refactor
```

## Page Rendering Strategy

All pages use **Static Generation** (SSG) by default:
- Pages are built at compile time
- Fast page loads
- Can be cached by CDN
- Data is from mockData.ts (static)

To add dynamic features later:
- Use `'use client'` for client-side rendering
- Use Server Actions for mutations
- Use Route Handlers for API endpoints
