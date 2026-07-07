import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Защита от повторного объявления модели при перезапуске serverless-функции
export default mongoose.models.User || mongoose.model('User', UserSchema);
