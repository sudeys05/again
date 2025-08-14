#!/usr/bin/env node
// Script to import sample data into MongoDB Atlas
import { connectToMongoDB, getDatabase } from '../server/mongodb-connection.js';
import fs from 'fs';
import path from 'path';

console.log('🚀 Starting MongoDB data import...');

async function importData() {
  try {
    // Connect to MongoDB
    await connectToMongoDB();
    const db = getDatabase();
    console.log('✓ Connected to MongoDB Atlas');

    // Read the JSON data file
    const dataFile = path.join(process.cwd(), 'mongodb-queries.json');
    const jsonData = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
    
    console.log('✓ Loaded data from mongodb-queries.json');

    // Import data for each collection
    const collections = jsonData.collections;
    
    for (const [collectionName, documents] of Object.entries(collections)) {
      console.log(`\n📋 Processing collection: ${collectionName}`);
      
      // Clear existing data (optional - remove this line to keep existing data)
      const deleteResult = await db.collection(collectionName).deleteMany({});
      console.log(`   Cleared ${deleteResult.deletedCount} existing documents`);
      
      if (documents.length > 0) {
        // Insert new data
        const insertResult = await db.collection(collectionName).insertMany(documents);
        console.log(`   ✓ Inserted ${insertResult.insertedCount} documents`);
      } else {
        console.log(`   ⚠️  No documents to insert`);
      }
    }

    // Create indexes
    console.log('\n🔍 Creating database indexes...');
    const indexCommands = jsonData.mongodb_commands.create_indexes;
    
    for (const indexCommand of indexCommands) {
      try {
        // Parse and execute index command
        const match = indexCommand.match(/db\.(\w+)\.createIndex\(([^}]+})\s*(?:,\s*([^}]+}))?\s*\)/);
        if (match) {
          const collectionName = match[1];
          const indexSpec = eval('(' + match[2] + ')');
          const options = match[3] ? eval('(' + match[3] + ')') : {};
          
          await db.collection(collectionName).createIndex(indexSpec, options);
          console.log(`   ✓ Created index on ${collectionName}: ${JSON.stringify(indexSpec)}`);
        }
      } catch (error) {
        console.log(`   ⚠️  Index creation skipped: ${error.message}`);
      }
    }

    // Generate summary report
    console.log('\n📊 Import Summary:');
    for (const collectionName of Object.keys(collections)) {
      const count = await db.collection(collectionName).countDocuments();
      console.log(`   ${collectionName}: ${count} documents`);
    }

    console.log('\n🎉 MongoDB data import completed successfully!');
    console.log('\n📖 Available MongoDB API endpoints:');
    console.log('   GET  /api/mongo/cases           - Fetch all cases');
    console.log('   POST /api/mongo/cases           - Create new case');
    console.log('   GET  /api/mongo/ob-entries      - Fetch OB entries');
    console.log('   GET  /api/mongo/license-plates  - Fetch license plates');
    console.log('   GET  /api/mongo/evidence        - Fetch evidence');
    console.log('   GET  /api/mongo/police-vehicles - Fetch police vehicles');
    console.log('   GET  /api/mongo/geofiles        - Fetch geofiles');
    console.log('\n   All collections support full CRUD operations (GET, POST, PUT, DELETE)');

  } catch (error) {
    console.error('❌ Import failed:', error);
    process.exit(1);
  } finally {
    process.exit(0);
  }
}

// Run the import
importData();