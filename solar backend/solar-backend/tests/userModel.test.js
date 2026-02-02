import mongoose from 'mongoose';
import User from '../src/models/User.js';

describe('User Model', () => {
  beforeAll(async () => {
    // Connect to a test database
    await mongoose.connect('mongodb://localhost:27017/powertrack-test', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
  });

  afterAll(async () => {
    // Clean up and close database connection
    await User.deleteMany({});
    await mongoose.connection.close();
  });

  it('should create a new user successfully', async () => {
    const userData = {
      email: 'test@example.com',
      password: 'password123'
    };

    const user = new User(userData);
    await user.save();

    expect(user.email).toBe(userData.email);
    expect(user.password).not.toBe(userData.password); // Password should be hashed
    expect(user.createdAt).toBeDefined();
    expect(user.updatedAt).toBeDefined();
  });

  it('should fail to create user with invalid email', async () => {
    const userData = {
      email: 'invalid-email',
      password: 'password123'
    };

    const user = new User(userData);
    
    await expect(user.save()).rejects.toThrow();
  });

  it('should fail to create user with short password', async () => {
    const userData = {
      email: 'test@example.com',
      password: '123'
    };

    const user = new User(userData);
    
    await expect(user.save()).rejects.toThrow();
  });

  it('should compare passwords correctly', async () => {
    const userData = {
      email: 'test2@example.com',
      password: 'password123'
    };

    const user = new User(userData);
    await user.save();

    const isMatch = await user.comparePassword('password123');
    const isNotMatch = await user.comparePassword('wrongpassword');

    expect(isMatch).toBe(true);
    expect(isNotMatch).toBe(false);
  });
});