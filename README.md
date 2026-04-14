# HNG Stage 0 - Name Classification API

A simple REST API that classifies names by gender using the Genderize API.

## Endpoint

GET /api/classify?name={name}

## Example

Request: /api/classify?name=john

Response:
{
  "status": "success",
  "data": {
    "name": "john",
    "gender": "male",
    "probability": 0.99,
    "sample_size": 1234,
    "is_confident": true,
    "processed_at": "2026-04-15T12:00:00Z"
  }
}