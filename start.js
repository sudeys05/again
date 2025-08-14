// This file starts the server using pure JavaScript instead of TypeScript
process.env.NODE_ENV = process.env.NODE_ENV || 'development';

// Import and start the server
import('./server/index.js')
  .then(() => {
    console.log('Server started successfully');
  })
  .catch((error) => {
    console.error('Failed to start server:', error);
    process.exit(1);
  });