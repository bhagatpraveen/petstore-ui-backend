const bcrypt = require('bcrypt');

async function generateHashes() {
  const adminPassword = 'admin123';
  const userPassword = 'user123';
  
  const adminHash = await bcrypt.hash(adminPassword, 10);
  const userHash = await bcrypt.hash(userPassword, 10);
  
}

generateHashes().catch(console.error);
