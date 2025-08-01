const mongoose = require('mongoose');

const distributedListSchema = new mongoose.Schema({
  agentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Agent', required: true },
  FirstName: { type: String, required: true },
  Phone: { type: String, required: true },
  Notes: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('DistributedList', distributedListSchema);
