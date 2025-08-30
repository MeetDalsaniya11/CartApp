import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String, // You can hash this later
});

export default mongoose.model('User', userSchema);
