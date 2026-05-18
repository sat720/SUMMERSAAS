import mongoose from 'mongoose';

const SaleSchema = new mongoose.Schema({
  amount: {
    type: Number,
    required: [true, 'Please provide the sale amount'],
  },
  description: {
    type: String,
    required: [true, 'Please provide a description'],
  },
  customerName: {
    type: String,
  },
  date: {
    type: Date,
    default: Date.now,
  },
}, { timestamps: true });

export default mongoose.models.Sale || mongoose.model('Sale', SaleSchema);
