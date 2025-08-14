#!/usr/bin/env node
// One-click MongoDB collections setup and data import
import { connectToMongoDB, getDatabase } from '../server/mongodb-connection.js';
import fs from 'fs';
import path from 'path';

console.log('🚀 MongoDB Collections Setup & Data Import');
console.log('=========================================\n');

async function setupMongoDB() {
  try {
    // Connect to MongoDB
    console.log('1️⃣  Connecting to MongoDB Atlas...');
    await connectToMongoDB();
    const db = getDatabase();
    console.log('   ✅ Connected successfully!\n');

    // Read sample data
    console.log('2️⃣  Loading sample data...');
    const dataFile = path.join(process.cwd(), 'mongodb-queries.json');
    const jsonData = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
    console.log('   ✅ Data loaded from mongodb-queries.json\n');

    // Create collections and import data
    console.log('3️⃣  Setting up collections and importing data...');
    const collections = jsonData.collections;
    
    for (const [collectionName, documents] of Object.entries(collections)) {
      console.log(`\n   📋 Collection: ${collectionName}`);
      
      // Check if collection exists
      const existingCollections = await db.listCollections({ name: collectionName }).toArray();
      if (existingCollections.length > 0) {
        console.log(`      ⚠️  Collection exists - clearing old data`);
        await db.collection(collectionName).deleteMany({});
      }
      
      if (documents.length > 0) {
        // Insert documents
        const result = await db.collection(collectionName).insertMany(documents);
        console.log(`      ✅ Inserted ${result.insertedCount} documents`);
      } else {
        console.log(`      ℹ️  No documents to insert`);
      }
    }

    // Create indexes
    console.log('\n4️⃣  Creating database indexes...');
    const indexCommands = [
      { collection: 'users', index: { username: 1 }, options: { unique: true } },
      { collection: 'users', index: { email: 1 }, options: { unique: true } },
      { collection: 'users', index: { badgeNumber: 1 }, options: { unique: true } },
      { collection: 'cases', index: { caseNumber: 1 }, options: { unique: true } },
      { collection: 'cases', index: { status: 1 }, options: {} },
      { collection: 'cases', index: { assignedOfficer: 1 }, options: {} },
      { collection: 'ob_entries', index: { entryNumber: 1 }, options: { unique: true } },
      { collection: 'ob_entries', index: { dateTime: -1 }, options: {} },
      { collection: 'license_plates', index: { plateNumber: 1, state: 1 }, options: { unique: true } },
      { collection: 'license_plates', index: { status: 1 }, options: {} },
      { collection: 'evidence', index: { evidenceId: 1 }, options: { unique: true } },
      { collection: 'evidence', index: { caseId: 1 }, options: {} },
      { collection: 'police_vehicles', index: { vehicleId: 1 }, options: { unique: true } },
      { collection: 'police_vehicles', index: { licensePlate: 1 }, options: { unique: true } },
      { collection: 'geofiles', index: { filename: 1 }, options: { unique: true } }
    ];
    
    for (const { collection, index, options } of indexCommands) {
      try {
        await db.collection(collection).createIndex(index, options);
        console.log(`   ✅ Index created on ${collection}: ${JSON.stringify(index)}`);
      } catch (error) {
        if (error.code === 11000) {
          console.log(`   ⚠️  Index already exists on ${collection}: ${JSON.stringify(index)}`);
        } else {
          console.log(`   ❌ Failed to create index on ${collection}: ${error.message}`);
        }
      }
    }

    // Final summary
    console.log('\n5️⃣  Setup Summary:');
    console.log('   ==================');
    for (const collectionName of Object.keys(collections)) {
      const count = await db.collection(collectionName).countDocuments();
      console.log(`   📊 ${collectionName}: ${count} documents`);
    }

    console.log('\n🎉 MongoDB setup completed successfully!');
    console.log('\n📡 Available MongoDB API Endpoints:');
    console.log('   GET  /api/mongo/cases           - Fetch all cases');
    console.log('   POST /api/mongo/cases           - Create new case');
    console.log('   PUT  /api/mongo/cases/:id       - Update case');
    console.log('   DELETE /api/mongo/cases/:id     - Delete case');
    console.log('   GET  /api/mongo/ob-entries      - Fetch OB entries');
    console.log('   GET  /api/mongo/license-plates  - Fetch license plates');
    console.log('   GET  /api/mongo/evidence        - Fetch evidence');
    console.log('   GET  /api/mongo/police-vehicles - Fetch police vehicles');
    console.log('   GET  /api/mongo/geofiles        - Fetch geofiles');
    console.log('\n💡 All endpoints support full CRUD operations (GET, POST, PUT, DELETE)');

  } catch (error) {
    console.error('\n❌ Setup failed:', error.message);
    console.log('\n🔧 Troubleshooting Steps:');
    console.log('1. Check MongoDB Atlas network access (allow 0.0.0.0/0)');
    console.log('2. Verify database user credentials');
    console.log('3. Ensure cluster is running and accessible');
    console.log('4. Check MONGODB_PASSWORD environment variable');
    process.exit(1);
  } finally {
    process.exit(0);
  }
}

// Run setup
setupMongoDB();