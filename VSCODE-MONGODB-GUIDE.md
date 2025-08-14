# VS Code MongoDB Setup Guide

## One-Click MongoDB Setup

Your VS Code is now configured with one-click MongoDB tasks. Here's how to use them:

### 🚀 Quick Setup (One Click)

1. **Open VS Code Command Palette**: `Ctrl+Shift+P` (Windows/Linux) or `Cmd+Shift+P` (Mac)
2. **Type**: `Tasks: Run Task`
3. **Select**: `🚀 Setup MongoDB Collections & Import Data`

This will:
- ✅ Connect to your MongoDB Atlas cluster
- ✅ Create all necessary collections
- ✅ Import 50+ sample documents
- ✅ Create database indexes
- ✅ Display summary of imported data

### 📋 Available VS Code Tasks

#### MongoDB Tasks
- **🚀 Setup MongoDB Collections & Import Data** - Complete one-click setup
- **📊 Test MongoDB Connection** - Verify your connection works
- **🗄️ View MongoDB Collections** - See all collections and document counts

#### Development Tasks
- **Start Development Server** - Run the Police Management System
- **Build Project** - Build for production
- **Database Push** - Push database schema changes

### 🔧 MongoDB Atlas Configuration

Before running the setup, ensure your MongoDB Atlas is configured:

#### 1. Network Access
- Go to MongoDB Atlas → **Network Access**
- Click **"Add IP Address"**
- Select **"Allow Access from Anywhere"** (0.0.0.0/0)
- Click **"Confirm"**

#### 2. Database User
- Go to MongoDB Atlas → **Database Access**
- Ensure user `sudeys` exists
- Password should match your `MONGODB_PASSWORD` environment variable
- User should have **"Read and write to any database"** privileges

#### 3. Cluster Status
- Go to MongoDB Atlas → **Database**
- Ensure your cluster `database1` is running (not paused)

### 📁 Files Created

```
📂 Your Project
├── 🗄️ mongodb-queries.json                    # Complete sample data (50+ documents)
├── 📂 scripts/
│   ├── mongodb-collections-setup.js           # One-click setup script
│   └── import-mongodb-data.js                  # Alternative import script
├── 📂 server/
│   ├── mongodb-connection.js                   # MongoDB Atlas connection
│   ├── mongodb-crud.js                         # Full CRUD operations
│   └── mongodb-routes.js                       # API endpoints (/api/mongo/*)
└── 📂 .vscode/
    └── tasks.json                              # One-click tasks
```

### 🔌 MongoDB API Endpoints

Once setup is complete, you'll have these endpoints:

```bash
# Cases
GET    /api/mongo/cases                 # Fetch all cases
POST   /api/mongo/cases                 # Create new case
PUT    /api/mongo/cases/:id             # Update case
DELETE /api/mongo/cases/:id             # Delete case

# OB Entries
GET    /api/mongo/ob-entries            # Fetch all OB entries
POST   /api/mongo/ob-entries            # Create new OB entry

# License Plates
GET    /api/mongo/license-plates        # Fetch all license plates
POST   /api/mongo/license-plates        # Create new license plate

# Evidence
GET    /api/mongo/evidence              # Fetch all evidence
GET    /api/mongo/evidence/case/:caseId # Fetch evidence by case
POST   /api/mongo/evidence              # Create evidence record

# Police Vehicles
GET    /api/mongo/police-vehicles       # Fetch all vehicles
POST   /api/mongo/police-vehicles       # Create vehicle record

# Geofiles
GET    /api/mongo/geofiles              # Fetch all geofiles
POST   /api/mongo/geofiles              # Create geofile
```

### 📊 Sample Data Included

The setup script imports:
- **4 Users** (admin, officers, detective)
- **3 Cases** (burglary, vehicle theft, domestic dispute)
- **3 OB Entries** (patrol logs)
- **3 License Plates** (stolen, active, wanted)
- **3 Evidence Items** (CCTV footage, fingerprints)
- **4 Police Vehicles** (patrol cars, detective unit)
- **3 Geofiles** (patrol routes, crime hotspots, response zones)

### 🛠️ Troubleshooting

#### Connection Failed?
1. Run **📊 Test MongoDB Connection** task
2. Check MongoDB Atlas network access settings
3. Verify `MONGODB_PASSWORD` environment variable
4. Ensure cluster is running (not paused)

#### Import Failed?
1. Check console output for specific errors
2. Verify MongoDB Atlas user permissions
3. Ensure cluster has enough storage space
4. Run the test connection task first

### 🔄 Development Workflow

1. **Start Development**: Run "Start Development Server" task
2. **Setup MongoDB**: Run "🚀 Setup MongoDB Collections & Import Data" task
3. **Test API**: Use tools like Postman or VS Code REST Client
4. **View Data**: Run "🗄️ View MongoDB Collections" task

### 📞 Support

If you encounter issues:
1. Check the VS Code terminal output
2. Verify MongoDB Atlas configuration
3. Run the connection test task
4. Review the troubleshooting section above

Your Police Management System is now ready with full MongoDB integration! 🎉