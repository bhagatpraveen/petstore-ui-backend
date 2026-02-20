# petstore-angular-nodejs

A full-stack pet store management application built with Angular (frontend) and NestJS (backend), featuring JWT authentication and PostgreSQL database.

## 📋 Prerequisites

Make sure you have Node.js version v18 or higher
NPM v9 or higher
PostgresSQL v14 or higher
Git

Clone Repository

git clone https://github.com/bhagatpraveen/petstore-angular-nodejs.git

Setup Database


1. **Install PostgreSQL** (if not already installed)
   ```bash
   # macOS
   brew install postgresql@14
   brew services start postgresql@14
   
   # Create database
   createdb petstore
   ```

2. **Open DBeaver** and create a new PostgreSQL connection:
   - **Host**: `localhost`
   - **Port**: `5432`
   - **Database**: `petstore`
   - **Username**: `` (or your PostgreSQL username)
   - **Password**: `` (or your PostgreSQL password)
   - Click **Test Connection** to verify
   - Click **Finish** to save the connection

3. **Import Database Dump**:
   - Right-click on your `petstore` database connection in DBeaver
   - Select **Tools** → **Execute Script** (or press `Ctrl+Alt+X`)
   - Click **Open File** and navigate to `backend/db/petstore_dump.sql`
   - Click **Start** to execute the script
   - Wait for the script to complete (you should see "Script execution finished successfully")

   **Alternative Method**:
   - Right-click on your `petstore` database → **SQL Editor** → **New SQL Script**
   - Copy the contents of `backend/db/petstore_dump.sql`
   - Paste into the SQL editor
   - Click **Execute SQL Script** (or press `Ctrl+Alt+X`)

4. **Verify Import**:
   - Expand your `petstore` database in DBeaver
   - You should see two tables: `pets` and `users`
   - Right-click on `pets` → **View Data** to see the imported pets
   - Right-click on `users` → **View Data** to see the default users



### 3. Environment Configuration

1. **Backend Environment**:
   ```bash
   cd backend
   cp .env
   ```

2. **Edit `.env` file** with your database credentials:
   ```env
   DB_HOST=localhost
   DB_PORT=5432
   DB_USERNAME=postgres
   DB_PASSWORD=postgres
   DB_DATABASE=petstore
   PORT=3000
   ```

### 4. Install Dependencies

```bash
# Install backend dependencies
cd backend
npm install

start project: npm run start

# Install frontend dependencies
cd ../frontend
npm install

start project: npm run start
```
