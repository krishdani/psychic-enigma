# PostgreSQL & API Key Setup

## What Was Configured

1. **PostgreSQL connection** – `DATABASE_URL` in `server/.env` points to your Postgres DB
2. **API key** – `API_KEY` protects `/dashboard`, `/products`, `/users`, `/expenses` (auth stays public)
3. **Client** – Uses port 8002 and sends `X-API-Key` header

## Environment Variables

### Server (`server/.env`)
```
PORT=8002
DATABASE_URL="postgresql://postgres:ansh6132@localhost:5432/inventory-management?schema=public"
JWT_SECRET="some_long_random_secret_here"
API_KEY="inv_sk_7f3a9b2c4e1d8f6a"
```

### Client (`client/.env`)
```
NEXT_PUBLIC_API_BASE_URL=http://localhost:8002
NEXT_PUBLIC_API_KEY=inv_sk_7f3a9b2c4e1d8f6a
```

## How to Run

**1. Stop any running server** (Ctrl+C in the terminal where it's running)

**2. Create the database** (if not exists):
```powershell
psql -U postgres -c "CREATE DATABASE \"inventory-management\";"
```

**3. Run migrations:**
```powershell
cd "c:\Users\91987\Desktop\inventory management\inventory-management-main\server"
npx prisma migrate deploy
```

**4. Start the server:**
```powershell
npm run dev
```

You should see:
```
✓ Connected to PostgreSQL database
Server is running on port 8002
API Key auth enabled. Use header: X-API-Key
```

**5. Start the client** (in a new terminal):
```powershell
cd "c:\Users\91987\Desktop\inventory management\inventory-management-main\client"
npm run dev
```

## API Key Usage

- **Public (no API key):** `/auth/login`, `/auth/register`, `/health`
- **Protected (X-API-Key required):** `/dashboard`, `/products`, `/users`, `/expenses`

The client automatically sends the API key. For external tools:
```
curl -H "X-API-Key: inv_sk_7f3a9b2c4e1d8f6a" http://localhost:8002/products
```
