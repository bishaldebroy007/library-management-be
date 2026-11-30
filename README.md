# Library Management System

## Primary Plan

- book
- auth
- borrow_book_info

## Installing necessary packages and config

```bash
pnpm add express cors dotenv pg typescript
```

```bash
pnpm exec tsc --init
```

Or, npx alternative

```bash
npx tsc --init
```

**Now, install the type/node package.** Also remember to follow how `tsconfig.json` is setup

```bash
pnpm add -D @types/node
```

Add `"moduleResolution": "bundler",` in `tsconfig.json` file (It defines the behavours of import and export).

```json
"module": "esnext", // Also change it to 'esnext' from `nodenext`
"target": "esnext",
"moduleResolution": "bundler",
```

Also make sure in `package.json` `type` is set to `module`

```json
"type": "module",
```

Also, we can make this changes in the `tsconfig.ts`

```json
"verbatimModuleSyntax": false, // we can set to false (kinda optional)
```

```json
{
	{
		...
	},
	"include": ["src/**/*"], // which files to check
	"exclude": ["node_modules", "dist"]
}
```
