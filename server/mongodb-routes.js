// MongoDB-based API routes for Police Management System
import { 
  UsersCRUD, 
  CasesCRUD, 
  OBEntriesCRUD, 
  LicensePlatesCRUD, 
  EvidenceCRUD, 
  PoliceVehiclesCRUD, 
  GeofilesCRUD 
} from './mongodb-crud.js';

export function registerMongoDBRoutes(app) {
  // Users API Routes
  app.get('/api/users', async (req, res) => {
    try {
      const users = await UsersCRUD.findAll();
      res.json(users);
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch users', error: error.message });
    }
  });

  app.get('/api/users/:id', async (req, res) => {
    try {
      const user = await UsersCRUD.findById(req.params.id);
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }
      res.json(user);
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch user', error: error.message });
    }
  });

  app.post('/api/users', async (req, res) => {
    try {
      const user = await UsersCRUD.create(req.body);
      res.status(201).json(user);
    } catch (error) {
      res.status(500).json({ message: 'Failed to create user', error: error.message });
    }
  });

  app.put('/api/users/:id', async (req, res) => {
    try {
      const updated = await UsersCRUD.update(req.params.id, req.body);
      if (!updated) {
        return res.status(404).json({ message: 'User not found' });
      }
      res.json({ message: 'User updated successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Failed to update user', error: error.message });
    }
  });

  app.delete('/api/users/:id', async (req, res) => {
    try {
      const deleted = await UsersCRUD.delete(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: 'User not found' });
      }
      res.json({ message: 'User deleted successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Failed to delete user', error: error.message });
    }
  });

  // Cases API Routes
  app.get('/api/mongo/cases', async (req, res) => {
    try {
      const cases = await CasesCRUD.findAll();
      res.json({ cases });
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch cases', error: error.message });
    }
  });

  app.get('/api/mongo/cases/:id', async (req, res) => {
    try {
      const case_item = await CasesCRUD.findById(req.params.id);
      if (!case_item) {
        return res.status(404).json({ message: 'Case not found' });
      }
      res.json(case_item);
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch case', error: error.message });
    }
  });

  app.post('/api/mongo/cases', async (req, res) => {
    try {
      const case_item = await CasesCRUD.create(req.body);
      res.status(201).json(case_item);
    } catch (error) {
      res.status(500).json({ message: 'Failed to create case', error: error.message });
    }
  });

  app.put('/api/mongo/cases/:id', async (req, res) => {
    try {
      const updated = await CasesCRUD.update(req.params.id, req.body);
      if (!updated) {
        return res.status(404).json({ message: 'Case not found' });
      }
      res.json({ message: 'Case updated successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Failed to update case', error: error.message });
    }
  });

  app.delete('/api/mongo/cases/:id', async (req, res) => {
    try {
      const deleted = await CasesCRUD.delete(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: 'Case not found' });
      }
      res.json({ message: 'Case deleted successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Failed to delete case', error: error.message });
    }
  });

  // OB Entries API Routes
  app.get('/api/mongo/ob-entries', async (req, res) => {
    try {
      const obEntries = await OBEntriesCRUD.findAll();
      res.json({ obEntries });
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch OB entries', error: error.message });
    }
  });

  app.post('/api/mongo/ob-entries', async (req, res) => {
    try {
      const obEntry = await OBEntriesCRUD.create(req.body);
      res.status(201).json(obEntry);
    } catch (error) {
      res.status(500).json({ message: 'Failed to create OB entry', error: error.message });
    }
  });

  app.put('/api/mongo/ob-entries/:id', async (req, res) => {
    try {
      const updated = await OBEntriesCRUD.update(req.params.id, req.body);
      if (!updated) {
        return res.status(404).json({ message: 'OB entry not found' });
      }
      res.json({ message: 'OB entry updated successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Failed to update OB entry', error: error.message });
    }
  });

  app.delete('/api/mongo/ob-entries/:id', async (req, res) => {
    try {
      const deleted = await OBEntriesCRUD.delete(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: 'OB entry not found' });
      }
      res.json({ message: 'OB entry deleted successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Failed to delete OB entry', error: error.message });
    }
  });

  // License Plates API Routes
  app.get('/api/mongo/license-plates', async (req, res) => {
    try {
      const licensePlates = await LicensePlatesCRUD.findAll();
      res.json({ licensePlates });
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch license plates', error: error.message });
    }
  });

  app.post('/api/mongo/license-plates', async (req, res) => {
    try {
      const licensePlate = await LicensePlatesCRUD.create(req.body);
      res.status(201).json(licensePlate);
    } catch (error) {
      res.status(500).json({ message: 'Failed to create license plate record', error: error.message });
    }
  });

  app.put('/api/mongo/license-plates/:id', async (req, res) => {
    try {
      const updated = await LicensePlatesCRUD.update(req.params.id, req.body);
      if (!updated) {
        return res.status(404).json({ message: 'License plate record not found' });
      }
      res.json({ message: 'License plate record updated successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Failed to update license plate record', error: error.message });
    }
  });

  app.delete('/api/mongo/license-plates/:id', async (req, res) => {
    try {
      const deleted = await LicensePlatesCRUD.delete(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: 'License plate record not found' });
      }
      res.json({ message: 'License plate record deleted successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Failed to delete license plate record', error: error.message });
    }
  });

  // Evidence API Routes
  app.get('/api/mongo/evidence', async (req, res) => {
    try {
      const evidence = await EvidenceCRUD.findAll();
      res.json({ evidence });
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch evidence', error: error.message });
    }
  });

  app.get('/api/mongo/evidence/case/:caseId', async (req, res) => {
    try {
      const evidence = await EvidenceCRUD.findByCaseId(req.params.caseId);
      res.json({ evidence });
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch case evidence', error: error.message });
    }
  });

  app.post('/api/mongo/evidence', async (req, res) => {
    try {
      const evidence = await EvidenceCRUD.create(req.body);
      res.status(201).json(evidence);
    } catch (error) {
      res.status(500).json({ message: 'Failed to create evidence record', error: error.message });
    }
  });

  app.put('/api/mongo/evidence/:id', async (req, res) => {
    try {
      const updated = await EvidenceCRUD.update(req.params.id, req.body);
      if (!updated) {
        return res.status(404).json({ message: 'Evidence record not found' });
      }
      res.json({ message: 'Evidence record updated successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Failed to update evidence record', error: error.message });
    }
  });

  app.delete('/api/mongo/evidence/:id', async (req, res) => {
    try {
      const deleted = await EvidenceCRUD.delete(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: 'Evidence record not found' });
      }
      res.json({ message: 'Evidence record deleted successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Failed to delete evidence record', error: error.message });
    }
  });

  // Police Vehicles API Routes
  app.get('/api/mongo/police-vehicles', async (req, res) => {
    try {
      const vehicles = await PoliceVehiclesCRUD.findAll();
      res.json(vehicles);
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch police vehicles', error: error.message });
    }
  });

  app.post('/api/mongo/police-vehicles', async (req, res) => {
    try {
      const vehicle = await PoliceVehiclesCRUD.create(req.body);
      res.status(201).json(vehicle);
    } catch (error) {
      res.status(500).json({ message: 'Failed to create police vehicle record', error: error.message });
    }
  });

  app.put('/api/mongo/police-vehicles/:id', async (req, res) => {
    try {
      const updated = await PoliceVehiclesCRUD.update(req.params.id, req.body);
      if (!updated) {
        return res.status(404).json({ message: 'Police vehicle not found' });
      }
      res.json({ message: 'Police vehicle updated successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Failed to update police vehicle', error: error.message });
    }
  });

  app.delete('/api/mongo/police-vehicles/:id', async (req, res) => {
    try {
      const deleted = await PoliceVehiclesCRUD.delete(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: 'Police vehicle not found' });
      }
      res.json({ message: 'Police vehicle deleted successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Failed to delete police vehicle', error: error.message });
    }
  });

  // Geofiles API Routes
  app.get('/api/mongo/geofiles', async (req, res) => {
    try {
      const geofiles = await GeofilesCRUD.findAll();
      res.json({ geofiles });
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch geofiles', error: error.message });
    }
  });

  app.post('/api/mongo/geofiles', async (req, res) => {
    try {
      const geofile = await GeofilesCRUD.create(req.body);
      res.status(201).json(geofile);
    } catch (error) {
      res.status(500).json({ message: 'Failed to create geofile record', error: error.message });
    }
  });

  app.put('/api/mongo/geofiles/:id', async (req, res) => {
    try {
      const updated = await GeofilesCRUD.update(req.params.id, req.body);
      if (!updated) {
        return res.status(404).json({ message: 'Geofile not found' });
      }
      res.json({ message: 'Geofile updated successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Failed to update geofile', error: error.message });
    }
  });

  app.delete('/api/mongo/geofiles/:id', async (req, res) => {
    try {
      const deleted = await GeofilesCRUD.delete(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: 'Geofile not found' });
      }
      res.json({ message: 'Geofile deleted successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Failed to delete geofile', error: error.message });
    }
  });

  console.log('✓ MongoDB API routes registered');
}