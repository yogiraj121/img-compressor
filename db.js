const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb+srv://yogiraj:yyyyy@d1.cddlw.mongodb.net/tr");
    console.log(' MongoDB Connected Successfully');
  } catch (err) {
    console.error(' MongoDB Connection Failed:', err.message);
    process.exit(1);
  }
};

module.exports = connectDB;