// Production server entry point for Railway
process.env.HOST = '0.0.0.0';
process.env.PORT = process.env.PORT || '4321';

console.log(`Starting Club La Chica on port ${process.env.PORT}`);

import('./dist/server/entry.mjs').catch(err => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
