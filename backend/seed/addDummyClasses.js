const mongoose = require('mongoose');
const Sclass = require('../models/sclassSchema');
require('dotenv').config();

const MONGO = process.env.MONGO_URL || 'mongodb://127.0.0.1:27017/student_management';

async function main() {
  const adminId = process.argv[2] || process.env.ADMIN_ID;
  if (!adminId) {
    console.error('Usage: node addDummyClasses.js <adminId> or set ADMIN_ID env var');
    process.exit(1);
  }

  await mongoose.connect(MONGO, { useNewUrlParser: true, useUnifiedTopology: true });
  console.log('Connected to MongoDB');

  const names = ['Class A', 'Class B', 'Class C'];

  for (const n of names) {
    const exists = await Sclass.findOne({ sclassName: n, school: adminId });
    if (!exists) {
      const s = new Sclass({ sclassName: n, school: adminId });
      await s.save();
      console.log('Inserted', n);
    } else {
      console.log('Already exists', n);
    }
  }

  mongoose.disconnect();
  console.log('Done');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
