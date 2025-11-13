# Property Listing API

A RESTful API for adding and searching properties for sale, built with Node.js, Express, and TypeScript.

## Features

- **Add Properties**: Create new property listings with address, sale price, and description
- **Search Properties**: Search all properties with optional suburb filtering
- **Price Comparison**: Automatically compares each property's price to the average price in its suburb
- **Input Validation**: Comprehensive validation for all endpoints
- **Error Handling**: Proper error handling and response formatting

## API Endpoints

### POST /properties
Add a new property to the system.

**Request Body:**
```json
{
  "address": "123 Main St, Melbourne, VIC 3000",
  "salePrice": 500000,
  "description": "A beautiful house" // optional
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "id": "uuid-here",
    "address": "123 Main St, Melbourne, VIC 3000",
    "salePrice": 500000,
    "description": "A beautiful house",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### GET /properties
Search for properties with optional suburb filter.

**Query Parameters:**
- `suburb` (optional): Filter properties by suburb name (case-insensitive)

**Response (200 OK):**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "address": "123 Main St, Melbourne, VIC 3000",
      "salePrice": 500000,
      "priceComparison": "below",
      "averageSuburbPrice": 550000
    },
    {
      "address": "456 Oak Ave, Melbourne, VIC 3000",
      "salePrice": 600000,
      "priceComparison": "above",
      "averageSuburbPrice": 550000
    }
  ]
}
```

**Price Comparison Values:**
- `above`: Property price is above the suburb average
- `below`: Property price is below the suburb average
- `equal`: Property price equals the suburb average
- `no_data`: No other properties in the suburb to calculate average

### GET /health
Health check endpoint.

**Response (200 OK):**
```json
{
  "status": "ok"
}
```

## Installation

```bash
npm install
```

## Running the Application

### Development Mode
```bash
npm run dev
```
Runs the server with `ts-node-dev` for hot-reloading during development.

### Production Mode
```bash
npm run build  # Compile TypeScript to JavaScript
npm start      # Run the compiled code
```

The server will start on port 3000 by default (or the port specified in the `PORT` environment variable).

## Development Tools

### TypeScript
The project is written in TypeScript for type safety and better developer experience.

- **Type checking**: `npm run type-check`
- **Build**: `npm run build`

### Linting
ESLint is configured with TypeScript support and Prettier integration.

- **Lint**: `npm run lint`
- **Auto-fix**: `npm run lint:fix`

### Code Formatting
Prettier is configured for consistent code formatting.

- **Format**: `npm run format`
- **Check formatting**: `npm run format:check`

### Pre-commit Hooks
Husky and lint-staged are set up to automatically:
- Run ESLint on staged TypeScript files
- Format code with Prettier
- Prevent commits with linting errors

To set up git hooks (if not already done):
```bash
git init  # If not already a git repository
npm run prepare  # Sets up husky
```

## Testing

Run the test suite:
```bash
npm test
```

Run tests in watch mode:
```bash
npm run test:watch
```

Run tests with coverage:
```bash
npm run test:coverage
```

## Project Structure

```
htha-exam/
├── src/
│   ├── controllers/
│   │   └── propertyController.ts    # Request handlers
│   ├── middleware/
│   │   ├── errorHandler.ts          # Global error handler
│   │   └── validation.ts            # Input validation rules
│   ├── routes/
│   │   └── propertyRoutes.ts        # Route definitions
│   ├── services/
│   │   └── propertyService.ts       # Business logic and data storage
│   ├── types/
│   │   └── index.ts                 # TypeScript type definitions
│   └── server.ts                    # Express app setup
├── tests/
│   ├── propertyController.test.ts   # API endpoint tests
│   └── propertyService.test.ts      # Service layer tests
├── dist/                            # Compiled JavaScript (generated)
├── .eslintrc.js                     # ESLint configuration
├── .prettierrc                      # Prettier configuration
├── .lintstagedrc.js                 # lint-staged configuration
├── tsconfig.json                     # TypeScript configuration
├── jest.config.js                   # Jest configuration
├── .vscode                          # VSCODE configuration
├── package.json
└── README.md
```

## Address Format

The API expects addresses in a comma-separated format where the suburb is the second part:
```
"Street Address, Suburb, State Postcode"
```

Example: `"123 Main St, Melbourne, VIC 3000"`

The suburb is extracted automatically from the address for filtering and average price calculations.
