# SEO Ranking Checker

A tool to check and track SEO rankings for keywords on Google search results.

## Features

- Check keyword rankings on Google
- Track ranking positions over time
- Support for multiple keywords and URLs
- Data persistence and historical tracking
- Configurable search parameters

## Installation

```bash
npm install
```

## Configuration

1. Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

2. Configure your settings in `.env` file

## Usage

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Production

```bash
npm start
```

### Testing

```bash
npm test
```

## Project Structure

```
seo-ranking-checker/
├── src/
│   ├── index.ts              # Entry point
│   ├── checker.ts            # Main ranking checker
│   ├── services/
│   │   ├── google-search.ts  # Google search service
│   │   └── storage.ts        # Data storage service
│   ├── models/
│   │   └── types.ts          # Type definitions
│   └── utils/
│       └── logger.ts         # Logging utility
├── tests/                    # Test files
├── config/                   # Configuration files
├── data/                     # Ranking data storage
└── dist/                     # Build output
```

## API

### Check Ranking

```typescript
import { checkRanking } from './checker';

const result = await checkRanking({
  keyword: 'your keyword',
  targetUrl: 'https://example.com',
  maxResults: 100
});
```

## License

MIT
