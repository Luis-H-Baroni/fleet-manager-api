# Fleet Manager

Fleet Manager is a RESTful API for vehicle fleet management, built with NestJS and Clean Architecture. Provides full CRUD for vehicles, models, and brands with JWT authentication, Redis caching, RabbitMQ messaging, and MongoDB audit logging.

## Tech Stack

| Technology | Version | Purpose            |
| ---------- | ------- | ------------------ |
| Node.js    | 20      | Runtime            |
| NestJS     | 10+     | Framework          |
| TypeORM    | Latest  | ORM and migrations |
| SQL Server | 2022    | Relational DB      |
| Redis      | 7       | Cache              |
| RabbitMQ   | 3       | Messaging          |
| MongoDB    | 7       | Audit logs         |
| JWT        |         | Authentication     |
| Jest       |         | Testing            |
| Swagger    | 7       | API documentation  |

## How to Run

### Prerequisites

- [Node.js](https://nodejs.org/) 20 (use [nvm](https://github.com/nvm-sh/nvm))
- [Docker](https://www.docker.com/) and Docker Compose

### Steps

```bash
# 1. Clone the repository
git clone <repo-url>
cd fleet-manager

# 2. Set the correct Node version
nvm use

# 3. Install dependencies
npm install

# 4. Set up environment variables
cp .env.example .env
```

### Run everything with Docker (recommended)

Starts all infrastructure services plus the application:

```bash
docker compose up -d
```

Then run migrations and seed:

```bash
npm run migration:run
npm run seed
```

The API will be available at `http://localhost:3000`.

> **Tip:** Wait a few seconds after `docker compose up -d` for SQL Server to be ready before running migrations.

### Run locally

You can start only the infrastructure services, then run the app with hot reload:

```bash
docker compose up -d db redis rabbitmq mongodb
npm run migration:run
npm run seed
npm run start:dev
```

### Postman

A Postman collection and environment are included in the `postman/` directory:

- `postman/Fleet-Manager-API.postman_collection.json`
- `postman/Fleet-Manager-Local.postman_environment.json`

Import both into Postman to start testing the endpoints right away.

### Other useful commands

```bash
npm run build            # compile to dist/
npm run start:prod       # run compiled build
npm run lint             # ESLint + auto-fix
npm run format           # Prettier
npm run migration:revert # revert last migration
```

## Environment Variables

| Variable         | Description         | Default                     |
| ---------------- | ------------------- | --------------------------- |
| `PORT`           | Application port    | `3000`                      |
| `LOG_LEVEL`      | Log level           | `info`                      |
| `DB_HOST`        | SQL Server host     | `localhost`                 |
| `DB_PORT`        | SQL Server port     | `1433`                      |
| `DB_NAME`        | Database name       | `master`                    |
| `DB_USER`        | Database user       | `sa`                        |
| `DB_PASSWORD`    | Database password   |                             |
| `JWT_SECRET`     | JWT secret key      |                             |
| `JWT_EXPIRES_IN` | Token expiration    | `3600s`                     |
| `REDIS_HOST`     | Redis host          | `localhost`                 |
| `REDIS_PORT`     | Redis port          | `6379`                      |
| `REDIS_TTL`      | Cache TTL (seconds) | `300`                       |
| `RABBITMQ_URL`   | RabbitMQ URL        | `amqp://localhost:5672`     |
| `MONGODB_URI`    | MongoDB URI         | `mongodb://localhost:27017` |
| `MONGODB_DB`     | Audit database name | `fleet_audit`               |

## API

All routes are under the `/api/v1` prefix. Protected routes require the `Authorization: Bearer <token>` header.

### Endpoints

| Method   | Route                       | Auth   | Description              |
| -------- | --------------------------- | ------ | ------------------------ |
| `POST`   | `/api/v1/auth/login`        | Public | Authenticate and get JWT |
| `POST`   | `/api/v1/brands`            | JWT    | Create brand             |
| `GET`    | `/api/v1/brands`            | JWT    | List brands              |
| `GET`    | `/api/v1/brands/:id`        | JWT    | Get brand by ID          |
| `GET`    | `/api/v1/brands/:id/models` | JWT    | List models for a brand  |
| `PATCH`  | `/api/v1/brands/:id`        | JWT    | Update brand             |
| `DELETE` | `/api/v1/brands/:id`        | JWT    | Delete brand             |
| `POST`   | `/api/v1/models`            | JWT    | Create model             |
| `GET`    | `/api/v1/models`            | JWT    | List models              |
| `GET`    | `/api/v1/models/:id`        | JWT    | Get model by ID          |
| `PATCH`  | `/api/v1/models/:id`        | JWT    | Update model             |
| `DELETE` | `/api/v1/models/:id`        | JWT    | Delete model             |
| `POST`   | `/api/v1/vehicles`          | JWT    | Register vehicle         |
| `GET`    | `/api/v1/vehicles`          | JWT    | List vehicles            |
| `GET`    | `/api/v1/vehicles/:id`      | JWT    | Get vehicle by ID        |
| `PATCH`  | `/api/v1/vehicles/:id`      | JWT    | Update vehicle           |
| `DELETE` | `/api/v1/vehicles/:id`      | JWT    | Delete vehicle           |

### Response format

Success:

```json
{ "data": { ... } }
```

Error:

```json
{
  "statusCode": 400,
  "error": "NOT_FOUND",
  "message": "Vehicle not found with id abc-123"
}
```

### Swagger

Interactive documentation available at:

```
http://localhost:3000/api/v1/docs
```

## Architecture

The project follows **Clean Architecture** with four layers per module:

```
Presentation  ->  Application  ->  Domain  <-  Infrastructure
```

- **Domain**: Entities, value objects, and repository interfaces. Zero external dependencies.
- **Application**: Use cases that orchestrate the domain. Return `Result<T, DomainError>`.
- **Infrastructure**: Concrete implementations (TypeORM, Redis, RabbitMQ, MongoDB).
- **Presentation**: Controllers, DTOs, guards, interceptors, and filters.

The dependency rule points inward: inner layers never know about outer layers.

### Folder structure

```
src/
├── main.ts
├── app.module.ts
├── database/
│   ├── migrations/
│   └── seeds/
├── shared/
│   ├── application/
│   ├── domain/
│   └── presentation/
│       ├── decorators/
│       ├── filters/
│       └── interceptors/
└── modules/
    ├── auth/
    ├── brands/
    ├── models/
    ├── users/
    └── vehicles/
        ├── domain/
        ├── application/
        ├── infrastructure/
        └── presentation/
```

## Tests

```bash
npm run test:unit        # unit tests
npm run test:integration # integration tests
npm run test:cov         # coverage report
npm run test:watch       # watch mode
```

## License

UNLICENSED
