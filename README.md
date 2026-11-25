# 🌱 NourishBridge: Food Donation & Redistribution DBMS

> **Database Management Systems (DBMS) Mini-Project**  
> A  web application bridging surplus food from commercial kitchens, hotels, and households to local shelters and community relief centers in real time, backed by a normalized **MySQL 8.0** relational database.

---

## 📌 Project Overview

Millions of tons of edible food are wasted daily while vulnerable communities face severe food insecurity. **NourishBridge** provides a structured, ACID-compliant, role-partitioned platform to solve this coordination problem:

1. **Food Donors (Public / Businesses):** Anyone can immediately list excess food without barriers or logins. Enter meal title, servings, expiry window, and pickup location.
2. **Community Food Relief (Verified NGOs):** Authorized relief organizations log in to access a live surplus feed, reserve food batches, dispatch volunteer transport, and verify deliveries using OTP codes.
3. **Volunteer Drivers:** Couriers assigned to transport food safely from donor kitchens to community centers.
4. **DBMS Administrators:** Platform supervisors with exclusive access to provision user accounts, verify NGO legal licenses, monitor immutable audit logs, and run live SQL queries.

---

## 👥 Strict Role-Based Separation & Workspaces

The platform enforces strict role isolation. Each user type sees **only** the navigation, actions, and landing page relevant to their function:

| User Type | Access Control | Dedicated Workspace & Navigation | Primary Actions |
| :--- | :--- | :--- | :--- |
| **🍽️ Food Donor** | **No Login Required** (Open public access) | **Home** • **Donate Food** (`/dashboard/donor`) • **Resources ▾** (`/donor/partners`, `/donor/safety`, `/donor/impact`) | Post excess meals, inspect verified relief shelters in Bengaluru, follow FSSAI safety protocols, track carbon/meal diversion, and print Green Donor certificate. |
| **🏢 Community Relief / NGO** | Authorized Partner Authentication | **Home** • **Community Food Relief** (`/dashboard/ngo`) | Dedicated relief landing page, reserve food batches, assign volunteer couriers, and verify delivery with security OTP. |
| **🛡️ DBMS Admin** | System Administrator Authentication | **Home** • **Admin Console & DBMS** (`/dashboard/admin`) | Dedicated admin landing page, create/delete user accounts, verify NGO credentials, view live SQL audit trails, and run queries. |

*Note: New partner accounts are provisioned and managed exclusively by the Administrator inside the Admin Console.*

---

## 🛠️ Tech Stack & Architecture

- **Frontend Framework:** Next.js 16 (App Router), React 19, TypeScript
- **Styling & Theme:** Tailwind CSS (Cohesive Emerald `#059669` & Sage White `#FAFCFA` design across all pages), Lucide React
- **Database:** MySQL 8.0+ (InnoDB Engine)
- **Database Driver:** Native `mysql2/promise` connection pool (No ORM layer — pure raw SQL execution)
- **Normalization:** 3rd Normal Form (3NF) with Foreign Key constraints, cascading rules, and triggers

---

## 📂 Project Directory Structure

```text
dbms_project/
├── app/
│   ├── api/
│   │   ├── auth/            # POST /api/auth (Role-based login verification)
│   │   ├── claims/          # POST /api/claims (ACID Transaction: claim listing)
│   │   ├── data/            # GET /api/data (Fetches relational records)
│   │   ├── db-test/         # GET /api/db-test (Connection diagnostics)
│   │   ├── listings/        # POST & DELETE /api/listings (CRUD for food)
│   │   ├── reset-db/        # POST /api/reset-db (Reseeds initial demo dataset)
│   │   ├── reviews/         # POST /api/reviews (Food safety & hygiene ratings)
│   │   ├── shelters/        # PATCH /api/shelters (NGO verification status)
│   │   ├── sql/             # POST /api/sql (Live interactive SQL query runner)
│   │   └── users/           # POST & DELETE /api/users (Admin user management)
│   ├── dashboard/
│   │   ├── admin/           # Admin Console, User Accounts, SQL Runner
│   │   ├── donor/           # Donor Console & Food Listings History
│   │   └── ngo/             # Community Food Relief (Browse & claim batches)
│   ├── donor/
│   │   ├── impact/          # Zero-Waste Impact & Printable Green Certificate
│   │   ├── partners/        # Verified Relief Centers & Shelters Directory
│   │   └── safety/          # FSSAI Food Safety, Temperature & Handover Protocol
│   ├── privacy/             # Privacy & Food Safety Policy
│   └── page.tsx             # Role-adaptive Home Landing Page
├── components/
│   ├── AdminLandingView.tsx # Dedicated Admin Landing Page View
│   ├── NgoLandingView.tsx   # Dedicated NGO Relief Landing Page View
│   ├── Navbar.tsx           # Dynamic role-filtered Navigation Header
│   ├── Footer.tsx           # Platform Footer
│   ├── Hero.tsx             # Donor / Public Hero Section
│   └── Modals.tsx           # Donate Food & Partner Login Dialogs
├── context/
│   └── DatabaseContext.tsx  # Global state manager synchronizing with MySQL
├── db/
│   ├── schema.sql           # Master 3NF MySQL Database Schema & Table creation
│   ├── queries.sql          # Core DBMS SQL Queries (JOINs, Aggregates, Transactions)
│   └── seed_more_data.sql   # Comprehensive sample records
├── lib/
│   └── db.ts                # MySQL Connection Pool configuration
├── types/
│   └── db.ts                # TypeScript interfaces matching database models
├── .env.example             # Environment variable template
└── .env.local               # Local database credentials (ignored by Git)
```

---

## 🗄️ Relational Database Schema (3NF)

The database `nourishbridge_db` comprises **8 relational tables**:

| Table | Primary Key | Description & Foreign Keys |
| :--- | :--- | :--- |
| `food_categories` | `id` | Master lookup of food categories, required storage temperature & safe shelf-life hours. |
| `donors` | `id` | Verified donor organizations (Hotels, Bakeries, Supermarkets, Caterers). |
| `ngo_shelters` | `id` | Partner shelters, capacity, daily meal demand, and legal verification status. |
| `volunteers_drivers` | `id` | Delivery fleet couriers, vehicle types, license plates, and dispatch statuses. |
| `food_listings` | `id` | Surplus food listings with category, servings, status (`available`, `claimed`, `completed`). FK: `donor_id`, `claimed_by_ngo_id`. |
| `claims` | `id` | Reservation records with secret verification codes and ETAs. FK: `listing_id`, `ngo_id`. |
| `feedback_reviews` | `id` | Post-delivery food quality, hygiene ratings (1–5), and safety certifications. FK: `claim_id`. |
| `user_accounts` | `id` | User credentials with RBAC (`donor`, `ngo`, `admin`). |
| `audit_logs` | `id` | Immutable ledger of all operations with raw SQL timestamps and record IDs. |

---

## 🚀 Getting Started & Local Setup

### 1. Prerequisites
- **Node.js** (v18.18+ or v20+)
- **MySQL Community Server 8.0+** & **MySQL Workbench**

### 2. Clone and Install Dependencies
```bash
git clone <repository-url>
cd dbms_project
npm install
```

### 3. Initialize MySQL Database
Open **MySQL Workbench**, open `db/schema.sql`, and execute it (⚡ Lightning Bolt), or run via PowerShell:
```powershell
Get-Content "db\schema.sql" -Raw | & "C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe" -u root -p
```

### 4. Configure Local Environment Variables
Create `.env.local` in the project root:
```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=YOUR_MYSQL_ROOT_PASSWORD
DB_NAME=nourishbridge_db
```

### 5. Start Development Server
```bash
npm run dev
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser.

---

## 🔍 Database Connection Test Endpoint

Visit **[http://localhost:3000/api/db-test](http://localhost:3000/api/db-test)** to verify your live MySQL connection.

Expected JSON output:
```json
{
  "success": true,
  "message": "MySQL Database Connected Successfully!",
  "database": { "current_db": "nourishbridge_db" },
  "stats": {
    "total_donors": 4,
    "total_ngos": 4,
    "total_listings": 4,
    "total_claims": 1
  }
}
```

---

## 📊 Essential SQL Queries for DBMS Viva & Demonstrations

All queries are available in **[`db/queries.sql`](file:///c:/DRIVE/VS_Code/Website/dbms_project/db/queries.sql)**:

### 1. Relational INNER JOIN (Available Food with Donor Details)
```sql
SELECT 
    f.id AS listing_id,
    f.title AS food_title,
    f.category,
    f.servings,
    f.expiry_window,
    d.organization AS donor_organization,
    d.phone AS donor_phone,
    d.address AS donor_address
FROM food_listings f
JOIN donors d ON f.donor_id = d.id
WHERE f.status = 'available';
```

### 2. Multi-Table JOIN (Claims with Food, Donor, and Shelter Details)
```sql
SELECT 
    c.id AS claim_id,
    c.verification_code,
    c.status AS claim_status,
    f.title AS food_title,
    f.servings,
    d.organization AS donor_name,
    n.name AS ngo_name,
    n.contact_person AS ngo_contact
FROM claims c
JOIN food_listings f ON c.listing_id = f.id
JOIN donors d ON f.donor_id = d.id
JOIN ngo_shelters n ON c.ngo_id = n.id;
```

### 3. Aggregation with GROUP BY (Total Servings per Donor)
```sql
SELECT 
    d.organization,
    d.city,
    COUNT(f.id) AS total_listings_created,
    SUM(f.servings) AS total_servings_offered,
    AVG(f.servings) AS avg_servings_per_listing
FROM donors d
LEFT JOIN food_listings f ON d.id = f.donor_id
GROUP BY d.id, d.organization, d.city
ORDER BY total_servings_offered DESC;
```

### 4. ACID Transaction (Atomic Claim Reservation & Status Lock)
```sql
START TRANSACTION;

UPDATE food_listings 
SET status = 'claimed', 
    claimed_by_ngo_id = 'NGO-002', 
    claimed_at = NOW(), 
    verification_code = 'NB-9901'
WHERE id = 'FOOD-801' AND status = 'available';

INSERT INTO claims (
    id, listing_id, ngo_id, servings, status, eta, verification_code
) VALUES (
    'CLAIM-002', 'FOOD-801', 'NGO-002', 45, 'claimed', '45 mins', 'NB-9901'
);

COMMIT;
```

---

