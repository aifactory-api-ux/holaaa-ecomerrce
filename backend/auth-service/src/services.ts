import { UserModel, AuthModel } from './models.js';

export class AuthService {
  static async register(name: string, email: string, password: string): Promise<{ token: string; user: any }> {
    const existingUser = await UserModel.findByEmail(email);
    if (existingUser) {
      throw new Error('Email already registered');
    }

    const user = await UserModel.create(name, email, password);
    const token = AuthModel.createToken(user);

    return {
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        createdAt: user.created_at,
      },
    };
  }

  static async login(email: string, password: string): Promise<{ token: string; user: any }> {
    const user = await AuthModel.validateCredentials(email, password);
    if (!user) {
      throw new Error('Invalid credentials');
    }

    const token = AuthModel.createToken(user);

    return {
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        createdAt: user.created_at,
      },
    };
  }

  static async getUserById(id: string): Promise<any> {
    const user = await UserModel.findById(id);
    if (!user) {
      throw new Error('User not found');
    }
    return {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      createdAt: user.created_at,
    };
  }
}