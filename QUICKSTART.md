# Quick Start Guide

## 📦 Installation

```bash
cd graphql-explorer
npm install
```

## 🚀 Running the App

```bash
# Optional: introspect the SpaceX API and write schema.json (recommended)
node scripts/introspect-schema.js -o schema.json

# Development mode (with hot reload)
npm run dev

# The app will be available at:
# http://localhost:3000
```

If `schema.json` exists, the app shows the introspected schema (Queries, Mutations, Types). Otherwise it uses mock data.

## 🗺️ Navigation

Once running, you can visit:

- **Home**: http://localhost:3000
- **Queries**: http://localhost:3000/queries
- **Mutations**: http://localhost:3000/mutations
- **Types**: http://localhost:3000/types
- **Search**: http://localhost:3000/search?q=…

## 📝 What You'll See

### Home Page (`/`)
- Three category cards (Queries, Mutations, Types)
- Statistics bar showing counts
- Search bar in header

### List Pages (`/queries`, `/mutations`, `/types`)
- List of all items in that category
- Each item shows: badge, name, description, field count
- Click any item to see details

### Detail Pages (`/queries/user`, `/types/User`, etc.)
- Back button to return to list
- Badge and name header
- Description
- Fields table (Name, Type, Nullable, Description)
- Type names in table are clickable (navigate to that type)
- Example queries (for queries only)
- Related types (for types only)

### Search Page (`/search?q=...`)
- Results grouped by category
- Shows matching queries, mutations, and types
- Each result is clickable

## 🔍 Try These URLs

With **introspected schema** (SpaceX):
```
http://localhost:3000/queries/capsule
http://localhost:3000/types/Capsule
http://localhost:3000/types/Dragon
http://localhost:3000/search?q=dragon
```

With **mock data**:
```
http://localhost:3000/queries/user
http://localhost:3000/types/User
http://localhost:3000/mutations/createPost
```

## 📂 File Locations Explained

### Where pages are defined:
- `app/page.tsx` → Home page (/)
- `app/queries/page.tsx` → Queries list (/queries)
- `app/queries/[queryName]/page.tsx` → Query details (/queries/user)

### Where components are defined:
- `components/layout/Header.tsx` → The header with search
- `components/schema/FieldsTable.tsx` → The fields table
- `components/schema/OperationList.tsx` → Lists of queries/mutations

### Where data comes from:
- **`schema.json`** → Introspected schema (run `node scripts/introspect-schema.js -o schema.json`). When present, the app uses this for Queries, Mutations, and Types.
- `lib/mockData.ts` → Fallback mock data if `schema.json` is missing
- `lib/schemaUtils.ts` → Loads schema (from `schema.json` or mock) and exposes `getSchemaData`, `getOperationByName`, `getTypeByName`, `searchSchema`

### Where types are defined:
- `types/schema.ts` → TypeScript interfaces

## 🏗️ Project Structure Summary

```
app/           ← Pages and routing (Next.js App Router)
components/    ← Reusable React components
lib/           ← Data and utilities
types/         ← TypeScript type definitions
```

## ⚡ Key Features Working

✅ Routing - All pages load correctly
✅ Navigation - Links work between pages
✅ Search - Header search redirects to search page
✅ Dynamic routes - URL parameters work (e.g., /queries/user)
✅ Type safety - Full TypeScript coverage
✅ Data fetching - Mock data loads on server

## 🎨 Next Steps (Not Included)

This is a **minimal implementation without styling**. To make it production-ready:

1. Add Tailwind CSS or your preferred styling solution
2. Add loading states (Suspense boundaries)
3. Add error boundaries
4. Make it responsive
5. Add syntax highlighting for code examples
6. Add copy-to-clipboard for code
7. Improve accessibility
8. Add animations and transitions

## 💡 How to Add Styling

If you want to add Tailwind CSS:

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

Then update `tailwind.config.js`:

```js
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

Create `app/globals.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

Import in `app/layout.tsx`:

```tsx
import './globals.css'
```

Now you can use Tailwind classes in your components!

## 🐛 Troubleshooting

**Port already in use?**
```bash
# Kill process on port 3000
npx kill-port 3000
# Or use a different port
npm run dev -- -p 3001
```

**Module not found errors?**
```bash
# Clear cache and reinstall
rm -rf .next node_modules
npm install
```

**TypeScript errors?**
```bash
# Check for type errors
npm run build
```

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Next.js App Router](https://nextjs.org/docs/app)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [React Documentation](https://react.dev)
