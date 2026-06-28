import mongoose from 'mongoose';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import { Camera, Sensor, Accessory, Plan } from './models';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/bundle_builder';

const readData = (filename: string) => {
  const filePath = path.join(__dirname, 'data', filename);
  try {
    const data = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error(`Error reading ${filename}:`, error);
    return [];
  }
};

const seedDatabase = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB. Starting seed...');

    // Clear existing data before seeding to avoid duplicates
    await Camera.deleteMany({});
    await Sensor.deleteMany({});
    await Accessory.deleteMany({});
    await Plan.deleteMany({});

    await Camera.insertMany(readData('cameras.json'));
    await Sensor.insertMany(readData('sensors.json'));
    await Accessory.insertMany(readData('accessories.json'));
    await Plan.insertMany(readData('plans.json'));

    console.log('Database seeded successfully with initial JSON data!');
  } catch (err) {
    console.error('Error seeding database:', err);
  } finally {
    mongoose.disconnect();
  }
};

seedDatabase();
