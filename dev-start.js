#!/usr/bin/env node
// Pure JavaScript development server startup
process.env.NODE_ENV = process.env.NODE_ENV || 'development';

console.log('Starting Police Management System server in development mode...');

// Import and start the server
import('./server/index.js')
  .then(() => {
    console.log('✓ Server started successfully');
  })
  .catch((error) => {
    console.error('✗ Failed to start server:', error);
    process.exit(1);
  });