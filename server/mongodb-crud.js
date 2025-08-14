// MongoDB CRUD operations for Police Management System
import { getDatabase } from './mongodb-connection.js';
import { ObjectId } from 'mongodb';

// Users Collection CRUD
export const UsersCRUD = {
  async create(userData) {
    const db = getDatabase();
    const result = await db.collection('users').insertOne({
      ...userData,
      createdAt: new Date(),
      updatedAt: new Date()
    });
    return { ...userData, _id: result.insertedId };
  },

  async findById(id) {
    const db = getDatabase();
    return await db.collection('users').findOne({ _id: new ObjectId(id) });
  },

  async findByUsername(username) {
    const db = getDatabase();
    return await db.collection('users').findOne({ username });
  },

  async findByEmail(email) {
    const db = getDatabase();
    return await db.collection('users').findOne({ email });
  },

  async findAll() {
    const db = getDatabase();
    return await db.collection('users').find({}).toArray();
  },

  async update(id, updateData) {
    const db = getDatabase();
    const result = await db.collection('users').updateOne(
      { _id: new ObjectId(id) },
      { $set: { ...updateData, updatedAt: new Date() } }
    );
    return result.modifiedCount > 0;
  },

  async delete(id) {
    const db = getDatabase();
    const result = await db.collection('users').deleteOne({ _id: new ObjectId(id) });
    return result.deletedCount > 0;
  }
};

// Cases Collection CRUD
export const CasesCRUD = {
  async create(caseData) {
    const db = getDatabase();
    const result = await db.collection('cases').insertOne({
      ...caseData,
      createdAt: new Date(),
      updatedAt: new Date()
    });
    return { ...caseData, _id: result.insertedId };
  },

  async findById(id) {
    const db = getDatabase();
    return await db.collection('cases').findOne({ _id: new ObjectId(id) });
  },

  async findAll() {
    const db = getDatabase();
    return await db.collection('cases').find({}).sort({ createdAt: -1 }).toArray();
  },

  async findByStatus(status) {
    const db = getDatabase();
    return await db.collection('cases').find({ status }).toArray();
  },

  async findByOfficer(officerId) {
    const db = getDatabase();
    return await db.collection('cases').find({ assignedOfficer: officerId }).toArray();
  },

  async update(id, updateData) {
    const db = getDatabase();
    const result = await db.collection('cases').updateOne(
      { _id: new ObjectId(id) },
      { $set: { ...updateData, updatedAt: new Date() } }
    );
    return result.modifiedCount > 0;
  },

  async delete(id) {
    const db = getDatabase();
    const result = await db.collection('cases').deleteOne({ _id: new ObjectId(id) });
    return result.deletedCount > 0;
  }
};

// Occurrence Book (OB) Entries CRUD
export const OBEntriesCRUD = {
  async create(obData) {
    const db = getDatabase();
    const result = await db.collection('ob_entries').insertOne({
      ...obData,
      createdAt: new Date(),
      updatedAt: new Date()
    });
    return { ...obData, _id: result.insertedId };
  },

  async findById(id) {
    const db = getDatabase();
    return await db.collection('ob_entries').findOne({ _id: new ObjectId(id) });
  },

  async findAll() {
    const db = getDatabase();
    return await db.collection('ob_entries').find({}).sort({ createdAt: -1 }).toArray();
  },

  async findByDateRange(startDate, endDate) {
    const db = getDatabase();
    return await db.collection('ob_entries').find({
      createdAt: { $gte: new Date(startDate), $lte: new Date(endDate) }
    }).toArray();
  },

  async update(id, updateData) {
    const db = getDatabase();
    const result = await db.collection('ob_entries').updateOne(
      { _id: new ObjectId(id) },
      { $set: { ...updateData, updatedAt: new Date() } }
    );
    return result.modifiedCount > 0;
  },

  async delete(id) {
    const db = getDatabase();
    const result = await db.collection('ob_entries').deleteOne({ _id: new ObjectId(id) });
    return result.deletedCount > 0;
  }
};

// License Plates CRUD
export const LicensePlatesCRUD = {
  async create(plateData) {
    const db = getDatabase();
    const result = await db.collection('license_plates').insertOne({
      ...plateData,
      createdAt: new Date(),
      updatedAt: new Date()
    });
    return { ...plateData, _id: result.insertedId };
  },

  async findById(id) {
    const db = getDatabase();
    return await db.collection('license_plates').findOne({ _id: new ObjectId(id) });
  },

  async findByPlateNumber(plateNumber) {
    const db = getDatabase();
    return await db.collection('license_plates').findOne({ plateNumber });
  },

  async findAll() {
    const db = getDatabase();
    return await db.collection('license_plates').find({}).sort({ createdAt: -1 }).toArray();
  },

  async findByStatus(status) {
    const db = getDatabase();
    return await db.collection('license_plates').find({ status }).toArray();
  },

  async update(id, updateData) {
    const db = getDatabase();
    const result = await db.collection('license_plates').updateOne(
      { _id: new ObjectId(id) },
      { $set: { ...updateData, updatedAt: new Date() } }
    );
    return result.modifiedCount > 0;
  },

  async delete(id) {
    const db = getDatabase();
    const result = await db.collection('license_plates').deleteOne({ _id: new ObjectId(id) });
    return result.deletedCount > 0;
  }
};

// Evidence CRUD
export const EvidenceCRUD = {
  async create(evidenceData) {
    const db = getDatabase();
    const result = await db.collection('evidence').insertOne({
      ...evidenceData,
      createdAt: new Date(),
      updatedAt: new Date()
    });
    return { ...evidenceData, _id: result.insertedId };
  },

  async findById(id) {
    const db = getDatabase();
    return await db.collection('evidence').findOne({ _id: new ObjectId(id) });
  },

  async findByCaseId(caseId) {
    const db = getDatabase();
    return await db.collection('evidence').find({ caseId }).toArray();
  },

  async findAll() {
    const db = getDatabase();
    return await db.collection('evidence').find({}).sort({ createdAt: -1 }).toArray();
  },

  async update(id, updateData) {
    const db = getDatabase();
    const result = await db.collection('evidence').updateOne(
      { _id: new ObjectId(id) },
      { $set: { ...updateData, updatedAt: new Date() } }
    );
    return result.modifiedCount > 0;
  },

  async delete(id) {
    const db = getDatabase();
    const result = await db.collection('evidence').deleteOne({ _id: new ObjectId(id) });
    return result.deletedCount > 0;
  }
};

// Police Vehicles CRUD
export const PoliceVehiclesCRUD = {
  async create(vehicleData) {
    const db = getDatabase();
    const result = await db.collection('police_vehicles').insertOne({
      ...vehicleData,
      createdAt: new Date(),
      updatedAt: new Date()
    });
    return { ...vehicleData, _id: result.insertedId };
  },

  async findById(id) {
    const db = getDatabase();
    return await db.collection('police_vehicles').findOne({ _id: new ObjectId(id) });
  },

  async findByVehicleId(vehicleId) {
    const db = getDatabase();
    return await db.collection('police_vehicles').findOne({ vehicleId });
  },

  async findAll() {
    const db = getDatabase();
    return await db.collection('police_vehicles').find({}).toArray();
  },

  async findByStatus(status) {
    const db = getDatabase();
    return await db.collection('police_vehicles').find({ status }).toArray();
  },

  async update(id, updateData) {
    const db = getDatabase();
    const result = await db.collection('police_vehicles').updateOne(
      { _id: new ObjectId(id) },
      { $set: { ...updateData, updatedAt: new Date() } }
    );
    return result.modifiedCount > 0;
  },

  async delete(id) {
    const db = getDatabase();
    const result = await db.collection('police_vehicles').deleteOne({ _id: new ObjectId(id) });
    return result.deletedCount > 0;
  }
};

// Geofiles CRUD
export const GeofilesCRUD = {
  async create(geofileData) {
    const db = getDatabase();
    const result = await db.collection('geofiles').insertOne({
      ...geofileData,
      createdAt: new Date(),
      updatedAt: new Date()
    });
    return { ...geofileData, _id: result.insertedId };
  },

  async findById(id) {
    const db = getDatabase();
    return await db.collection('geofiles').findOne({ _id: new ObjectId(id) });
  },

  async findAll() {
    const db = getDatabase();
    return await db.collection('geofiles').find({}).sort({ createdAt: -1 }).toArray();
  },

  async findByType(type) {
    const db = getDatabase();
    return await db.collection('geofiles').find({ type }).toArray();
  },

  async update(id, updateData) {
    const db = getDatabase();
    const result = await db.collection('geofiles').updateOne(
      { _id: new ObjectId(id) },
      { $set: { ...updateData, updatedAt: new Date() } }
    );
    return result.modifiedCount > 0;
  },

  async delete(id) {
    const db = getDatabase();
    const result = await db.collection('geofiles').deleteOne({ _id: new ObjectId(id) });
    return result.deletedCount > 0;
  }
};