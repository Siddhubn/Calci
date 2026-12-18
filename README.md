# Calci

**More Clarity at :** https://siddhubn.github.io/Calci/

A two-number calculator that shows how to connect a Next.js frontend to a Go API. Enter two numbers, choose **Add** or **Subtract**, and see the server-calculated result. No account or database is required.

## Run locally

Install Go 1.25 or newer and Node.js 20.9 or newer with npm. In one terminal, from the repository root:

```sh
cd backend
go run ./cmd/server
```

In a second terminal, from the repository root:

```sh
cd frontend
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Keep both servers running; the frontend calls the API at `http://localhost:8080`, which allows `http://localhost:3000` as its browser origin.

The interface uses Next.js, React, TypeScript, and Tailwind CSS. The Go/Gin API exposes `POST /api/v1/calci/add` and `POST /api/v1/calci/subtract`, accepting JSON such as `{"a":8,"b":3}`.
