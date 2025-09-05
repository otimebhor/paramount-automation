
## Paramount+ Automation API

A NestJS application for automating user management and payment card updates on Paramount+ using Puppeteer.

## Features
- User Management: Complete CRUD operations for users with PostgreSQL storage

- Secure Authentication: JWT token-based authentication for all endpoints

- Automation Engine: Puppeteer-based automation for Paramount+ card updates

- Robust Error Handling: Retry logic and comprehensive logging

- API Documentation: Swagger documentation for all endpoints
## Project setup
### Installation 
```bash
$ git clone https://github.com/otimebhor/paramount-automation.git

```

```bash
$ cd paramount-automation
```
### Install dependencies
```bash
$ npm install
```

### Set up environment Variables
```bash
$ cp .env.example .env
```
## Run the project

```bash
# development
$ npm run start:dev

# production mode
$ npm run build
$ npm run start:prod
```

## API Documentation 
Once the application is running, access the interactive API documentation at:
http://localhost:300/api/docs


## Sample Test Data
1. Create Test Users

Request: 
```
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john.doe@example.com",
    "name": "John Doe",
    "password": "password123",
  }'
  ```
Response:
```
{
  "id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
  "email": "john.doe@example.com",
  "name": "John Doe",
  "createdAt": "2023-11-15T10:30:00.000Z"
}

```

2. Login Endpoint:

Request:
```
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john.doe@example.com",
    "password": "password123"
  }'
```
  Response:
```
  {
  "user": {
    "_id": "68ba3ecff770c25fda093ce0",
    "firstName": "John",
    "lastName": "John",
    "email": "john.doe@example.com"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI2OGJhM2VjZmY3NzBjMjVmZGEwOTNjZTAiLCJlbWFpbCI6InVzZXJAZXhhbXBsZS5jb20iLCJpYXQiOjE3NTcwMzg5OTYsImV4cCI6MTc1NzY0Mzc5Nn0.kYFSbncLma_kji5pg4XeebVqtr1tL2UsE8n09jUUa_0"
}
```

3. Get All Users (Authenticated)

Request: 
```
curl -X GET http://localhost:3000/users \
  -H "Authorization: Bearer <your_jwt_token>"

  ```
  Response:

  ```
  {
  "data": [
    {
      "_id": "68ba3ecff770c25fda093ce0",
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "John",
      "password": "$2b$10$wKydFw.pf21s203.QwQv6.MKrROrU0W9DE4XLj2sFHkO./dbAZdWu",
      "createdAt": "2025-09-05T01:37:19.954Z",
      "updatedAt": "2025-09-05T01:37:19.954Z",
      "__v": 0
    }
  ]
}
  ```

  4. Update Payment Card

  Request:
  ```
  curl -X POST http://localhost:3000/automation/card-update \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <your_jwt_token>" \
  -d '{
  "email": "john.doe@example.com",
  "password": "password123",
  "cardNumber": "4532015112830366",
  "expiryMonth": "12",
  "expiryYear": "2025",
  "cvv": "123",
  "cardholderName": "John Doe"
}'
  ```

  Response:
```

```

5. Get Card Automation Metadata
Request:
```
curl -X 'GET' \
  'http://localhost:3000/automation/card-metadata' \
  -H 'accept: */*' \
  -H 'Authorization: Bearer <your_jwt_token>'
  ```
  Response:

  ```
  [
  {
    "_id": "68ba49c58ffbc04d8250b977",
    "userId": "68ba3ecff770c25fda093ce0",
    "userEmail": "john.doe@example.com",
    "cardLastFour": "0366",
    "cardType": "Visa",
    "expiryMonth": "12",
    "expiryYear": "2025",
    "status": "failed",
    "errorMessage": "Attempted to use detached Frame 'EBA86F422CBBE801463FF4673A274821'.",
    "timestamp": "2025-09-05T02:24:05.577Z",
    "createdAt": "2025-09-05T02:24:05.588Z",
    "updatedAt": "2025-09-05T02:24:05.588Z",
    "__v": 0
  },
  {
    "_id": "68ba3959a26b105c3553e8d8",
    "userId": "68ba29959e378c26198f2734",
    "userEmail": "john.doe@example.com",
    "cardLastFour": "0366",
    "cardType": "Visa",
    "expiryMonth": "12",
    "expiryYear": "2025",
    "status": "failed",
    "errorMessage": "Waiting for selector `a[href*=\"sign-in\"], button:contains(\"Sign In\")` failed",
    "timestamp": "2025-09-05T01:14:01.138Z",
    "createdAt": "2025-09-05T01:14:01.185Z",
    "updatedAt": "2025-09-05T01:14:01.185Z",
    "__v": 0
  },
  {
    "_id": "68ba38e29ec85b3c8db16d1c",
    "userId": "68ba29959e378c26198f2734",
    "userEmail": "john.doe@example.com",
    "cardLastFour": "0366",
    "cardType": "Visa",
    "expiryMonth": "12",
    "expiryYear": "2025",
    "status": "failed",
    "errorMessage": "Waiting for selector `a[href*=\"sign-in\"], button:contains(\"Sign In\")` failed",
    "timestamp": "2025-09-05T01:12:02.918Z",
    "createdAt": "2025-09-05T01:12:02.928Z",
    "updatedAt": "2025-09-05T01:12:02.928Z",
    "__v": 0
  },
  {
    "_id": "68ba36ff5fadbae788797e60",
    "userId": {
      "id": "68ba29959e378c26198f2734",
      "email": "user@example.com"
    },
    "userEmail": "john.doe@example.com",
    "cardLastFour": "0366",
    "cardType": "Visa",
    "expiryMonth": "12",
    "expiryYear": "2025",
    "status": "failed",
    "errorMessage": "Waiting for selector `a[href*=\"sign-in\"], button:contains(\"Sign In\")` failed",
    "timestamp": "2025-09-05T01:03:59.804Z",
    "createdAt": "2025-09-05T01:03:59.811Z",
    "updatedAt": "2025-09-05T01:03:59.811Z",
    "__v": 0
  }]
  ```