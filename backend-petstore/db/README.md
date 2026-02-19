# Database Dump Files

This directory contains SQL dump files for the Pet Store database.

## 📁 Files

- `petstore_dump.sql` - Complete database schema and data dump
- `generate_password_hash.js` - Script to generate bcrypt password hashes
- `README.md` - This file

## 🔧 Database Configuration

Based on `.env` file:
- **Host**: localhost
- **Port**: 5432
- **Username**: postgres
- **Password**: postgres
- **Database**: petstore

## 🗄️ Restoring the Database

### Option 1: Using DBeaver (Recommended)

1. **Create Database Connection in DBeaver**:
   - Open DBeaver
   - Click **New Database Connection** (or press `Ctrl+Shift+N`)
   - Select **PostgreSQL**
   - Fill in connection details:
     - **Host**: `localhost`
     - **Port**: `5432`
     - **Database**: `petstore` (create it first if it doesn't exist)
     - **Username**: `postgres`
     - **Password**: `postgres`
   - Click **Test Connection** to verify
   - Click **Finish** to save

2. **Create Database** (if it doesn't exist):
   - Right-click on your PostgreSQL server connection
   - Select **SQL Editor** → **New SQL Script`
   - Run: `CREATE DATABASE petstore;`
   - Execute the script (press `Ctrl+Enter` or click Execute)

3. **Import Database Dump** - Method A (Execute Script):
   - Right-click on your `petstore` database connection
   - Select **Tools** → **Execute Script** (or press `Ctrl+Alt+X`)
   - Click **Open File** button
   - Navigate to `backend/db/petstore_dump.sql`
   - Click **Start** to execute
   - Wait for completion (check the "Script execution finished successfully" message)

4. **Import Database Dump** - Method B (SQL Editor):
   - Right-click on your `petstore` database → **SQL Editor** → **New SQL Script**
   - Click **Open File** (or press `Ctrl+O`)
   - Select `backend/db/petstore_dump.sql`
   - Click **Execute SQL Script** (or press `Ctrl+Alt+X`)
   - Wait for the script to complete

5. **Verify Import**:
   - Expand your `petstore` database in DBeaver's Database Navigator
   - You should see:
     - **Schemas** → **public** → **Tables**:
       - `pets` (with 6 rows)
       - `users` (with 2 rows)
     - **Types** → `pet_status_enum`
   - Right-click on `pets` → **View Data** to see imported pets
   - Right-click on `users` → **View Data** to see default users

### Option 2: Using Command Line

```bash
# Set PostgreSQL password (if needed)
export PGPASSWORD=postgres

# Create database (if it doesn't exist)
createdb -h localhost -p 5432 -U postgres petstore

# Restore from dump file
psql -h localhost -p 5432 -U postgres -d petstore < petstore_dump.sql
```

Or navigate to the backend directory:

```bash
cd backend
export PGPASSWORD=postgres
psql -h localhost -p 5432 -U postgres -d petstore < db/petstore_dump.sql
```

## 📤 Creating a Fresh Dump

To create a new dump file from the current database:

### Using DBeaver:
1. Right-click on your `petstore` database
2. Select **Tools** → **Backup Database**
3. Choose output file location
4. Click **Start**

### Using Command Line:

```bash
export PGPASSWORD=postgres
pg_dump -h localhost -p 5432 -U postgres -d petstore -F p > backend/db/petstore_dump.sql
```

## 👥 Default Users

The dump includes default users:
- **admin** / **admin123** (admin role) - Full access
- **user** / **user123** (user role) - View only

Note: Password hashes in the dump are bcrypt encrypted. To generate new password hashes, run:

```bash
cd backend
node db/generate_password_hash.js
```

## 🔍 Troubleshooting

### DBeaver Connection Issues

- **"Connection refused"**: Ensure PostgreSQL is running
  ```bash
  brew services start postgresql@14
  ```

- **"Authentication failed"**: Check username/password in `.env` file

- **"Database does not exist"**: Create it first:
  ```sql
  CREATE DATABASE petstore;
  ```

### Import Errors

- **"Relation already exists"**: Drop existing tables first or use `CREATE TABLE IF NOT EXISTS`
- **"Type already exists"**: The enum type `pet_status_enum` already exists
- **"Permission denied"**: Ensure your PostgreSQL user has proper permissions

### Verify Database State

In DBeaver SQL Editor, run:
```sql
-- Check tables
SELECT table_name FROM information_schema.tables 
WHERE table_schema = 'public';

-- Check pet count
SELECT COUNT(*) FROM pets;

-- Check user count
SELECT COUNT(*) FROM users;
```
