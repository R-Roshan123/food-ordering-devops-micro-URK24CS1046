# Food Ordering App — Microservices Starter

A beginner-friendly food ordering web app built with separate Node.js/Express services.

## Services
- **API Gateway** (`:3000`) — frontend entry point and routes requests to services.
- **Restaurant Service** (`:3001`) — lists restaurants and menu items.
- **Order Service** (`:3002`) — creates and lists orders.
- **Payment Service** (`:3003`) — mock payment endpoint (no real money is charged).
- **Frontend** — plain HTML, CSS and JavaScript.

This is an educational starter project. It uses in-memory sample data, so data resets when a service restarts. Authentication, a production database, real payment integration, and deployment hardening are not included.

## Requirements
- Node.js 18+ and npm
- Docker Desktop (optional, for Docker Compose)

## Run locally
Open four terminals from the project root:

```bash
cd services/restaurant-service && npm install && npm start
cd services/order-service && npm install && npm start
cd services/payment-service && npm install && npm start
cd gateway && npm install && npm start
```

Then open **http://localhost:3000**.

## Run with Docker
```bash
docker compose up --build
```
Open **http://localhost:3000**. Stop with `Ctrl+C`, or run `docker compose down`.

## Try it
1. Browse restaurants and menu items.
2. Add items to the cart.
3. Enter a customer name and place an order.
4. The app calls the mock payment service and displays the order result.

## API endpoints
| Method | Endpoint | Service |
|---|---|---|
| GET | `/api/restaurants` | Restaurant |
| GET | `/api/restaurants/:id/menu` | Restaurant |
| POST | `/api/orders` | Order |
| GET | `/api/orders` | Order |
| POST | `/api/payments` | Payment |

## Project structure
```text
food-ordering-microservices/
├── frontend/
├── gateway/
├── services/
│   ├── restaurant-service/
│   ├── order-service/
│   └── payment-service/
└── docker-compose.yml
```
