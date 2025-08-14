# MongoDB Atlas Setup Guide

## Connection Issues Troubleshooting

Your server experienced an SSL/TLS connection error when trying to connect to MongoDB Atlas. This is common and can be resolved with these steps:

### 1. Check MongoDB Atlas Configuration

**Network Access:**
1. Go to MongoDB Atlas Dashboard → Network Access
2. Add IP Address: `0.0.0.0/0` (Allow access from anywhere)
3. Save the configuration

**Database User:**
1. Go to Database Access
2. Ensure user `sudeys` exists with correct password
3. Verify the user has "Read and write to any database" privileges

### 2. Connection String Verification

Your connection string format:
```
mongodb+srv://sudeys:<password>@database1.xzoa5qu.mongodb.net/?retryWrites=true&w=majority&appName=database1
```

**Password Encoding:**
- Special characters in passwords must be URL-encoded
- Current implementation: `encodeURIComponent(password)`

### 3. Alternative Connection Methods

**Option A: Connection String with TLS Options**
```javascript
const uri = `mongodb+srv://sudeys:${password}@database1.xzoa5qu.mongodb.net/police_management_system?retryWrites=true&w=majority&appName=database1&tls=true&tlsInsecure=true`;
```

**Option B: Local MongoDB (for development)**
```javascript
const uri = "mongodb://localhost:27017/police_management_system";
```

### 4. Test Connection Manually

Run this script to test your connection:

```bash
node -e "
import { MongoClient } from 'mongodb';
const password = encodeURIComponent('YOUR_PASSWORD');
const uri = \`mongodb+srv://sudeys:\${password}@database1.xzoa5qu.mongodb.net/?retryWrites=true&w=majority&appName=database1\`;
const client = new MongoClient(uri);
client.connect().then(() => console.log('✓ Connected')).catch(err => console.error('✗ Failed:', err.message));
"
```

## Current Server Status

✅ **Server Running**: Your Police Management System is running with in-memory storage
✅ **All Features Work**: Login, cases, evidence, vehicles, etc.
⚠️ **MongoDB Integration**: Available when connection is established

## MongoDB API Endpoints

Once connected, you'll have access to MongoDB CRUD operations:

### Cases
- `GET /api/mongo/cases` - Fetch all cases from MongoDB
- `POST /api/mongo/cases` - Create new case in MongoDB
- `PUT /api/mongo/cases/:id` - Update case in MongoDB
- `DELETE /api/mongo/cases/:id` - Delete case from MongoDB

### OB Entries
- `GET /api/mongo/ob-entries` - Fetch all OB entries
- `POST /api/mongo/ob-entries` - Create new OB entry

### License Plates
- `GET /api/mongo/license-plates` - Fetch all license plates
- `POST /api/mongo/license-plates` - Create new license plate record

### Evidence
- `GET /api/mongo/evidence` - Fetch all evidence
- `GET /api/mongo/evidence/case/:caseId` - Fetch evidence by case
- `POST /api/mongo/evidence` - Create new evidence record

### Police Vehicles
- `GET /api/mongo/police-vehicles` - Fetch all vehicles
- `POST /api/mongo/police-vehicles` - Create new vehicle record

### Geofiles
- `GET /api/mongo/geofiles` - Fetch all geofiles
- `POST /api/mongo/geofiles` - Create new geofile

## Data Import

Use the provided script to import sample data:

```bash
node scripts/import-mongodb-data.js
```

This will populate your MongoDB with:
- 4 Users (admin, officers, detective)
- 3 Sample cases
- 3 OB entries
- 3 License plate records
- 3 Evidence items
- 4 Police vehicles
- 3 Geofiles with geographic data

## Files Created

✅ **server/mongodb-connection.js** - MongoDB Atlas connection setup
✅ **server/mongodb-crud.js** - Complete CRUD operations for all collections
✅ **server/mongodb-routes.js** - API endpoints for MongoDB operations
✅ **mongodb-queries.json** - Sample data and MongoDB queries
✅ **scripts/import-mongodb-data.js** - Data import script

## Next Steps

1. Fix MongoDB Atlas connection (check network access and credentials)
2. Run the import script to populate your database
3. Test the MongoDB API endpoints
4. Switch frontend to use MongoDB endpoints for persistent storage