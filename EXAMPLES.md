# API Usage Examples

## Using cURL

### Add a Property

```bash
curl -X POST http://localhost:3000/properties \
  -H "Content-Type: application/json" \
  -d '{
    "address": "123 Main St, Melbourne, VIC 3000",
    "salePrice": 500000,
    "description": "A beautiful 3-bedroom house"
  }'
```

### Add Another Property in the Same Suburb

```bash
curl -X POST http://localhost:3000/properties \
  -H "Content-Type: application/json" \
  -d '{
    "address": "456 Oak Ave, Melbourne, VIC 3000",
    "salePrice": 600000,
    "description": "Modern apartment with city views"
  }'
```

### Add a Property in a Different Suburb

```bash
curl -X POST http://localhost:3000/properties \
  -H "Content-Type: application/json" \
  -d '{
    "address": "789 Pine Rd, Sydney, NSW 2000",
    "salePrice": 700000,
    "description": "Luxury penthouse"
  }'
```

### Search All Properties

```bash
curl http://localhost:3000/properties
```

### Search Properties by Suburb

```bash
curl "http://localhost:3000/properties?suburb=Melbourne"
```

### Health Check

```bash
curl http://localhost:3000/health
```

## Expected Responses

### Successful Property Creation
```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "address": "123 Main St, Melbourne, VIC 3000",
    "salePrice": 500000,
    "description": "A beautiful 3-bedroom house",
    "createdAt": "2024-01-01T12:00:00.000Z"
  }
}
```

### Search Results with Price Comparison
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
