import mongoose from 'mongoose';

export async function connectDB(uri: string): Promise<void> {
  if (mongoose.connection.readyState === 1) return;
  await mongoose.connect(uri);
  console.log(`[db] connected to ${mongoose.connection.name}`);
}
