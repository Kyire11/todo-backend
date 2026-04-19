const mongoose = require('mongoose');

const uri = 'mongodb://root:feng7504251L!@dds-bp1803e2b04cae742.mongodb.rds.aliyuncs.com:3717/admin?authSource=admin';

console.log('Attempting to connect to MongoDB...');

mongoose.connect(uri, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  serverSelectionTimeoutMS: 5000,
  connectTimeoutMS: 10000
}).then(() => {
  console.log('✅ MongoDB connected successfully!');
  mongoose.connection.close();
}).catch((error) => {
  console.error('❌ MongoDB connection error:', error.message);
  console.log('\nPossible reasons:');
  console.log('1. Network whitelist not configured in Aliyun console');
  console.log('2. Incorrect connection string');
  console.log('3. MongoDB instance not running');
  console.log('4. Firewall blocking port 3717');
  process.exit(1);
});