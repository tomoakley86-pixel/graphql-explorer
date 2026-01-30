# GraphQL Introspection Script — Simple Explanation

## What does this script do?

1. **Calls your GraphQL API**  
   It sends a special “introspection” query to your API URL (e.g. `https://api.example.com/graphql`).

2. **Asks for the schema**  
   GraphQL APIs can describe themselves. The introspection query asks: “What types do you have? What fields? What are their types? Can they be null?”

3. **Turns that into clean JSON**  
   The raw introspection response is nested and full of internal details. The script converts it into a simpler structure:

   - **Types** — Each type (e.g. `User`, `Post`, `Query`) with its `name`, `kind`, and `description`.
   - **Fields** — For each type, the list of fields (e.g. `id`, `name`, `email`) with:
     - `name`
     - `description`
     - `type` (base type like `String`, `ID`, `User`)
     - `typeDisplay` (readable form like `[String]!` or `User`)
     - **`nullable`** — `true` if the field can be `null`, `false` if it’s required (`!`).

4. **Output**  
   Either prints the JSON to the terminal or writes it to a file (e.g. `schema.json`) if you use `-o schema.json`.

---

## Key ideas

| Concept | Meaning |
|--------|---------|
| **Introspection** | A built‑in GraphQL feature that lets clients ask the API “what can I query?” |
| **Types** | Shapes of data (e.g. `User`, `Post`). Includes objects, inputs, enums, scalars. |
| **Fields** | Properties on a type (e.g. `User.id`, `User.name`). |
| **Nullability** | Whether a field can be `null`. `String!` = never null; `String` = can be null. |
| **Descriptions** | Human‑readable docs for types and fields (from your schema). |

---

## How to run it

### Default: SpaceX public API (no auth)

The script uses the [SpaceX GraphQL API](https://api.spacex.land/graphql) by default — same schema as [Apollo Studio’s SpaceX explorer](https://studio.apollographql.com/public/SpaceX-pxxbxen/variant/current/home). No `.env` or credentials needed.

```bash
node scripts/introspect-schema.js
node scripts/introspect-schema.js -o schema.json
npm run introspect -- -o schema.json
```

### Other GraphQL APIs

```bash
node scripts/introspect-schema.js https://your-api.com/graphql
GRAPHQL_API_URL=https://your-api.com/graphql node scripts/introspect-schema.js
node scripts/introspect-schema.js https://your-api.com/graphql -o schema.json
```

### Altrata API (username + password)

When `ALTRATA_USERNAME`, `ALTRATA_PASSWORD`, and `ALTRATA_API_KEY` are set (e.g. via `.env`), the script uses the Altrata Profile API and OAuth2 token flow instead of the default.

---

## Example output shape

```json
{
  "types": [
    {
      "name": "User",
      "kind": "OBJECT",
      "description": "A user account",
      "fields": [
        {
          "name": "id",
          "description": "Unique ID",
          "type": "ID",
          "typeDisplay": "ID!",
          "nullable": false
        },
        {
          "name": "name",
          "description": "Display name",
          "type": "String",
          "typeDisplay": "String",
          "nullable": true
        }
      ],
      "inputFields": [],
      "enumValues": []
    }
  ],
  "stats": {
    "objectTypes": 5,
    "inputTypes": 2,
    "enums": 1,
    "scalars": 4
  }
}
```

---

## Notes

- Your API must **allow introspection** (many do by default; some disable it in production).
- The script uses Node’s built‑in `fetch` (Node 18+).
- Internal types (like `__Schema`, `__Type`) are filtered out so you only get your own schema.
