# Middleware Example — Logging + Bearer Token Auth

## Overview
This small Express project demonstrates:
- a custom request logging middleware (`middleware/logger.js`)
- a simple Bearer token authentication middleware (`middleware/auth.js`)
- usage of `morgan` for HTTP request logging

## Setup
1. Copy `.env.example` to `.env` and set `BEARER_TOKEN` if you want to change it.
2. Install dependencies:
   ```
   npm install
   ```
3. Start server:
   ```
   npm start
   ```
4. Test routes:
   - Public: `GET /`
   - Protected: `GET /protected` with header:
     `Authorization: Bearer secret-token`

## Notes
- This is a minimal example for learning purposes. For production:
  - Use secure token storage (env/config systems or secrets manager).
  - Use HTTPS and stronger authentication (OAuth, JWT with verification, etc).
  - Add proper logging, rate limiting, and error handling.
