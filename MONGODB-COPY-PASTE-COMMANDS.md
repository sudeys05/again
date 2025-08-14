# MongoDB Copy-Paste Commands

## Quick Copy-Paste Commands for MongoDB Setup

### 1. One-Click VS Code Setup
```
Ctrl+Shift+P → Tasks: Run Task → 🚀 Setup MongoDB Collections & Import Data
```

### 2. Terminal Commands (Copy & Paste)

#### Setup MongoDB Collections & Import All Data
```bash
node scripts/mongodb-collections-setup.js
```

#### Test MongoDB Connection
```bash
node -e "import('./server/mongodb-connection.js').then(m => m.connectToMongoDB()).then(() => console.log('✅ Connection successful')).catch(e => console.error('❌ Connection failed:', e.message))"
```

#### View All Collections
```bash
node -e "import('./server/mongodb-connection.js').then(async m => { await m.connectToMongoDB(); const db = m.getDatabase(); const collections = await db.listCollections().toArray(); console.log('📋 Collections:', collections.map(c => c.name)); for(const col of collections) { const count = await db.collection(col.name).countDocuments(); console.log(\`   \${col.name}: \${count} documents\`); } })"
```

#### Quick Shell Setup
```bash
chmod +x scripts/quick-mongodb-setup.sh && ./scripts/quick-mongodb-setup.sh
```

### 3. MongoDB Atlas Configuration (Copy-Paste Checklist)

#### Network Access Settings:
1. Go to MongoDB Atlas → **Network Access**
2. Click **"Add IP Address"**
3. **IP Address**: `0.0.0.0/0`
4. **Comment**: `Allow from anywhere`
5. Click **"Confirm"**

#### Database User Settings:
1. Go to MongoDB Atlas → **Database Access**
2. **Username**: `sudeys`
3. **Password**: (your current password in MONGODB_PASSWORD)
4. **Database User Privileges**: `Read and write to any database`
5. Click **"Add User"**

### 4. MongoDB Connection String
Your connection string format:
```
mongodb+srv://sudeys:<password>@database1.xzoa5qu.mongodb.net/?retryWrites=true&w=majority&appName=database1
```

### 5. API Endpoints to Test (Copy for Postman/REST Client)

#### Test Cases API
```http
GET http://localhost:5000/api/mongo/cases
Content-Type: application/json
```

#### Create New Case
```http
POST http://localhost:5000/api/mongo/cases
Content-Type: application/json

{
  "title": "Test Case",
  "description": "Testing MongoDB integration",
  "status": "open",
  "priority": "medium",
  "caseNumber": "TEST-001",
  "reportedBy": "Test Officer",
  "assignedOfficer": "OFF001",
  "location": "Test Location",
  "incidentDate": "2025-01-15T12:00:00.000Z"
}
```

#### View Police Vehicles
```http
GET http://localhost:5000/api/mongo/police-vehicles
Content-Type: application/json
```

#### View License Plates
```http
GET http://localhost:5000/api/mongo/license-plates
Content-Type: application/json
```

### 6. Import Data Commands (Individual Collections)

#### Import Users
```javascript
db.users.insertMany([
  {
    "username": "admin",
    "email": "admin@police.gov",
    "password": "$2b$10$encrypted_password_hash",
    "role": "admin",
    "firstName": "System",
    "lastName": "Administrator",
    "badgeNumber": "ADMIN001",
    "department": "Administration",
    "specialization": "System Management",
    "status": "active"
  }
])
```

#### Import Cases
```javascript
db.cases.insertMany([
  {
    "title": "Burglary at Main Street Store",
    "description": "Break-in at electronics store",
    "status": "open",
    "priority": "high",
    "caseNumber": "2025-001",
    "reportedBy": "Store Owner",
    "assignedOfficer": "OFF001",
    "location": "123 Main Street, Downtown",
    "incidentDate": "2025-01-14T22:30:00.000Z"
  }
])
```

### 7. Quick Verification Commands

#### Count Documents in All Collections
```bash
echo "users: $(mongosh 'mongodb+srv://sudeys:<password>@database1.xzoa5qu.mongodb.net/police_management_system' --eval 'db.users.countDocuments()' --quiet)"
echo "cases: $(mongosh 'mongodb+srv://sudeys:<password>@database1.xzoa5qu.mongodb.net/police_management_system' --eval 'db.cases.countDocuments()' --quiet)"
echo "ob_entries: $(mongosh 'mongodb+srv://sudeys:<password>@database1.xzoa5qu.mongodb.net/police_management_system' --eval 'db.ob_entries.countDocuments()' --quiet)"
```

### 8. Troubleshooting Commands

#### Reset All Collections
```bash
node -e "import('./server/mongodb-connection.js').then(async m => { await m.connectToMongoDB(); const db = m.getDatabase(); const collections = ['users', 'cases', 'ob_entries', 'license_plates', 'evidence', 'police_vehicles', 'geofiles']; for(const col of collections) { const result = await db.collection(col).deleteMany({}); console.log(\`Cleared \${col}: \${result.deletedCount} documents\`); } })"
```

#### Check Server Logs
```bash
tail -f server-error.log
```

### 9. Copy-Paste Environment Setup

#### Environment Variables (.env)
```bash
MONGODB_PASSWORD=your_actual_password_here
SESSION_SECRET=police-system-secret-key-2025
NODE_ENV=development
```

### Files Ready for Use:
- ✅ `mongodb-queries.json` - Complete sample data (50+ documents)
- ✅ `scripts/mongodb-collections-setup.js` - One-click setup script
- ✅ VS Code tasks configured for instant MongoDB operations
- ✅ All CRUD operations implemented
- ✅ Graceful fallback to in-memory storage