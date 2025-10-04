import { PrismaClient } from '@prisma/client';
import { env } from '@/env';

// Global variable to store the Prisma client instance
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

// Create Prisma client with proper configuration
export const prisma = globalForPrisma.prisma ?? new PrismaClient({
  log: env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
  datasources: {
    db: {
      url: env.DATABASE_URL,
    },
  },
});

// In development, store the client globally to prevent multiple instances
if (env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}

// Database service with error handling
export class DatabaseService {
  private static instance: DatabaseService;
  private prisma: PrismaClient;

  private constructor() {
    this.prisma = prisma;
  }

  public static getInstance(): DatabaseService {
    if (!DatabaseService.instance) {
      DatabaseService.instance = new DatabaseService();
    }
    return DatabaseService.instance;
  }

  /**
   * Create a new user in the database
   * @param userData - User data from Clerk
   * @returns Promise<User | null>
   */
  async createUser(userData: {
    clerkId: string;
    email: string;
    firstName?: string;
    lastName?: string;
    imageUrl?: string;
  }) {
    try {
      // Check if user already exists
      const existingUser = await this.prisma.user.findUnique({
        where: { clerkId: userData.clerkId },
      });

      if (existingUser) {
        console.log('User already exists:', existingUser.id);
        return existingUser;
      }

      // Create new user
      const user = await this.prisma.user.create({
        data: {
          clerkId: userData.clerkId,
          email: userData.email,
          firstName: userData.firstName,
          lastName: userData.lastName,
          imageUrl: userData.imageUrl,
        },
      });

      console.log('User created successfully:', user.id);
      return user;
    } catch (error) {
      console.error('Error creating user:', error);
      throw new Error(`Failed to create user: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  /**
   * Get user by Clerk ID
   * @param clerkId - Clerk user ID
   * @returns Promise<User | null>
   */
  async getUserByClerkId(clerkId: string) {
    try {
      const user = await this.prisma.user.findUnique({
        where: { clerkId },
      });
      return user;
    } catch (error) {
      console.error('Error fetching user by Clerk ID:', error);
      throw new Error(`Failed to fetch user: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  /**
   * Update user information
   * @param clerkId - Clerk user ID
   * @param updateData - Data to update
   * @returns Promise<User | null>
   */
  async updateUser(clerkId: string, updateData: {
    email?: string;
    firstName?: string;
    lastName?: string;
    imageUrl?: string;
  }) {
    try {
      const user = await this.prisma.user.update({
        where: { clerkId },
        data: updateData,
      });
      return user;
    } catch (error) {
      console.error('Error updating user:', error);
      throw new Error(`Failed to update user: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  /**
   * Delete user by Clerk ID
   * @param clerkId - Clerk user ID
   * @returns Promise<boolean>
   */
  async deleteUser(clerkId: string) {
    try {
      await this.prisma.user.delete({
        where: { clerkId },
      });
      return true;
    } catch (error) {
      console.error('Error deleting user:', error);
      throw new Error(`Failed to delete user: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  /**
   * Test database connection
   * @returns Promise<boolean>
   */
  async testConnection() {
    try {
      await this.prisma.$queryRaw`SELECT 1`;
      return true;
    } catch (error) {
      console.error('Database connection test failed:', error);
      return false;
    }
  }

  /**
   * Gracefully close database connection
   */
  async disconnect() {
    try {
      await this.prisma.$disconnect();
    } catch (error) {
      console.error('Error disconnecting from database:', error);
    }
  }
}

// Export singleton instance
export const db = DatabaseService.getInstance();
