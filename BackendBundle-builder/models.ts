import mongoose from 'mongoose';

const variantSchema = new mongoose.Schema({
  id: String,
  name: String,
  colorCode: String,
  image: String
}, { _id: false });

const productSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: String,
  description: String,
  image: String,
  price: Number,
  originalPrice: Number,
  discountBadge: { type: String, default: null },
  variants: [variantSchema],
  unit: String
});

export const Camera = mongoose.model('Camera', productSchema);
export const Sensor = mongoose.model('Sensor', productSchema);
export const Accessory = mongoose.model('Accessory', productSchema);
export const Plan = mongoose.model('Plan', productSchema);
