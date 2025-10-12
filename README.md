# Titanbay Backend Take-Home Task

## Objective

The objective of this task is to implement a **RESTful API** that:

- Manages **Funds**, **Investors**, and **Investments**
- Uses **PostgreSQL** for data persistence
- Follows REST conventions and data integrity best practices
- Implements validation and error handling
- Demonstrates clean, maintainable, and efficient engineering practices

## Tech Stack

| Layer | Tool | Description |
|--------|------|-------------|
| Backend Framework | **Express.js (TypeScript)** | Lightweight HTTP API server |
| ORM | **Prisma** | Database modeling, migrations, and type-safe queries |
| Validation | **Zod** | Runtime input validation and schema inference |
| Database | **PostgreSQL** | Persistent relational data store |
| Dev Environment | **ts-node-dev** | Hot reload for local development |


## Setup

1. Install dependencies:

    ```bash
    npm install
    ```

2. Installing PostgreSQL & setting up your database:

    <details>
    <summary><strong>macOS (using Homebrew)</strong></summary>

    1. **Install Homebrew** (if not already installed):
       ```bash
       /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
       ```

    2. **Install PostgreSQL**:
       ```bash
       brew install postgresql@18
       ```

    3. **Start PostgreSQL service**:
       ```bash
       # Start the service (run this each time you restart your computer)
       brew services start postgresql@18
       ```

    4. **Create a database**:
       ```bash
       # Connect to PostgreSQL as the default user
       psql postgres
       
       # In the PostgreSQL prompt, create a database and user
       CREATE DATABASE titanbay;
       CREATE USER titanbay_user WITH PASSWORD 'your_secure_password';
       ```

    </details>

    <details>
    <summary><strong>Windows</strong></summary>

    1. **Download PostgreSQL**:
       - Visit [https://www.postgresql.org/download/windows/](https://www.postgresql.org/download/windows/)
       - Download the latest version (e.g., PostgreSQL 18.x)
       - Run the installer as Administrator

    2. **During installation**:
       - Choose installation directory (default is fine)
       - Set a password for the `postgres` superuser account
       - Keep the default port (5432)
       - Select default locale

    3. **Create a database**:
       - Open "pgAdmin 4" (installed with PostgreSQL)
       - Connect to your local server using the password you set
       - Right-click "Databases" → "Create" → "Database"
       - Name: `titanbay`
       - Click "Save"

       **Alternative using Command Line**:
       ```cmd
       # Open Command Prompt as Administrator
       # Navigate to PostgreSQL bin directory (usually):
       cd "C:\Program Files\PostgreSQL\18\bin"
       
       # Create database
       createdb -U postgres titanbay
       ```

    </details>

    <details>
    <summary><strong>Configure Database Connection</strong></summary>

    Create a `.env` file in your project root:

    ```env
    # For macOS/Linux (replace with your actual credentials)
    DATABASE_URL="postgresql://titanbay_user:your_secure_password@localhost:5432/titanbay"

    # For Windows (using default postgres user)
    DATABASE_URL="postgresql://postgres:your_postgres_password@localhost:5432/titanbay"
    ```

    </details>

    <details>
    <summary><strong>Verify Installation</strong></summary>

    Test your PostgreSQL connection:

    ```bash
    # macOS/Linux
    psql "postgresql://titanbay_user:your_secure_password@localhost:5432/titanbay"

    # Windows (using pgAdmin or Command Prompt)
    psql -U postgres -d titanbay
    ```

    If successful, you should see a PostgreSQL prompt. Type `\q` to exit.

    </details>

    <details>
    <summary><strong>Managing PostgreSQL Service</strong></summary>

    **macOS:**
    ```bash
    # Check if PostgreSQL is running
    brew services list | grep postgresql

    # Start PostgreSQL
    brew services start postgresql@18

    # Stop PostgreSQL
    brew services stop postgresql@18

    # Restart PostgreSQL
    brew services restart postgresql@18
    ```

    **Windows:**
    ```cmd
    # Start PostgreSQL service
    net start postgresql-x64-18

    # Stop PostgreSQL service
    net stop postgresql-x64-18

    # Check service status
    sc query postgresql-x64-18
    ```

    </details>

3. Run database migrations:

    ```bash
    npm run migrate
    ```

4. Start the development server:

    ```bash
    npm run dev
    ```

5. Create a .env file in the project root:

    ```env
    DATABASE_URL="postgresql://postgres:password@localhost:5432/titanbay"
    ```

6. Initilise the Databse:

    ```bash
    npx prisma migrate dev --name init
    ```

7. Seed the Database:

    ```bash
    npm run seed
    ```

8. Start the server:

    ```bash
    npm run dev
    ```

    The server will run on `http://localhost:3000`

## API Endpoints

### Funds

| Method | Endpoint | Description |
|--------|------|-------------|
| GET | `/funds` | List all funds |
| GET | `/funds/:id` | Retrieve a specific fund |
| POST | `/funds` |Create a new fund |
| PUT |`/funds` |Update an existing fund |

### Investors

| Method |Endpoint |Description |
|--------|------|-------------|
| GET | `/investors` |List all investors |
| POST | `/investors` |Create a new investor |

### Investments

| Method | Endpoint | Description |
|--------|------|-------------|
| GET | `/funds/:fund_id/investments` |List all investments for a fund |
| POST | `/funds/:fund_id/investments` |Create a new investment for a fund |

## Validation Rules

### Funds

- name: string
- vintage_year: integer
- target_size_usd: positive number
- status: enum (Fundraising, Investing, Closed)

### Investors

- name: string
- investor_type: enum (Individual, Institution, FamilyOffice)
- email: valid email

### Investments

- fund_id: valid UUID
- investor_id: valid UUID
- amount_usd: positive number
- investment_date: ISO YYYY-MM-DD

## Process and Implementation Steps

1. Project Initialization

    - Bootstrapped a TypeScript + Express app
    - Configured Prisma ORM with PostgreSQL
    - Integrated Zod for runtime validation

2. Database Design

    - Designed relational models for Fund, Investor, and Investment
    - Used Prisma enums for structured values like FundStatus and InvestorType
    - Added foreign key constraints to maintain data integrity

3. API Implementation
    - Implemented CRUD operations for Funds
    - Implemented creation and listing for Investors
    - Linked both via Investments to model investor commitments to funds
    - Added Zod schemas for request validation
    - Added error handling for bad input and missing entities

4. Testing and Seeding
    - Verified all endpoints with sample payloads using Postman/Thunder Client
    - Added a seed script to quickly populate sample data

## Example Seed Data

### Funds

- Titanbay Growth Fund I (2024, $250M)
- Titanbay Growth Fund II (2025, $500M)
- Titanbay Real Estate Opportunities (2023, $300M)

### Investors

- Goldman Sachs Asset Management
- CalPERS
- John Doe Family Office
- High Net Individual

### Investments

- GSAM → Growth Fund I ($50M)
- CalPERS → Growth Fund I ($75M)
- John Doe FO → Growth Fund II ($20M)
- HNW → Real Estate Opportunities ($10M)

## Future Additions and Improvements

| Feature |Description |
| ------ | ------ |
| **Service Layer Refactor** | Introduce a `/services` directory to separate business logic (database and processing) from route definitions. This improves testability, readability, and scalability as the codebase grows. |
| **Authentication** | Add JWT-based auth for admin-only access to POST/PUT/DELETE routes |
| **Pagination & Filtering**| Add query params for listing endpoints |
| **Unit Tests** | Implement automated testing using Jest |
| **OpenAPI Docs** | Generate Swagger documentation from route definitions |
| **Fund-to-Fund Investments** | Extend schema to support funds investing into other funds |
