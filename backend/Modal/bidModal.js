const mongoose = require('mongoose');
const bidSchema = mongoose.Schema({
  projectId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "project"
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user"
  },
  amount: String,
  message: String,
  status: {
    type: String,
    default: "pending"
  }
});

module.exports= mongoose.model('bid',bidSchema);