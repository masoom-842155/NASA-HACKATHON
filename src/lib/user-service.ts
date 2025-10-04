import { currentUser } from '@clerk/nextjs/server';
import { db } from './database';
import { User } from '@prisma/client';

export class UserService {
  /**
   * Get or create user from database with Clerk integration
   * This ensures user exists in database before proceeding
   * @returns Promise<User | null>
   */
  static async getOrCreateUser(): Promise<User | null> {
    try {
      // Get current user from Clerk
      const clerkUser = await currentUser();
      
      if (!clerkUser) {
        console.log('No authenticated user found');
        return null;
      }

      // Try to get user from database first
      let dbUser = await db.getUserByClerkId(clerkUser.id);
      
      if (dbUser) {
        console.log('User found in database:', dbUser.id);
        return dbUser;
      }

      // User doesn't exist in database, create them
      console.log('Creating new user in database:', clerkUser.id);
      
      const userData = {
        clerkId: clerkUser.id,
        email: clerkUser.emailAddresses[0]?.emailAddress || '',
        firstName: clerkUser.firstName || undefined,
        lastName: clerkUser.lastName || undefined,
        imageUrl: clerkUser.imageUrl || undefined,
      };

      dbUser = await db.createUser(userData);
      console.log('User created successfully:', dbUser.id);
      
      return dbUser;
    } catch (error) {
      console.error('Error in getOrCreateUser:', error);
      
      // Fallback: return null and let the application handle gracefully
      // This prevents the entire app from crashing due to database issues
      return null;
    }
  }

  /**
   * Get user by Clerk ID with fallback
   * @param clerkId - Clerk user ID
   * @returns Promise<User | null>
   */
  static async getUserByClerkId(clerkId: string): Promise<User | null> {
    try {
      return await db.getUserByClerkId(clerkId);
    } catch (error) {
      console.error('Error fetching user by Clerk ID:', error);
      return null;
    }
  }

  /**
   * Update user with fallback
   * @param clerkId - Clerk user ID
   * @param updateData - Data to update
   * @returns Promise<User | null>
   */
  static async updateUser(clerkId: string, updateData: {
    email?: string;
    firstName?: string;
    lastName?: string;
    imageUrl?: string;
  }): Promise<User | null> {
    try {
      return await db.updateUser(clerkId, updateData);
    } catch (error) {
      console.error('Error updating user:', error);
      return null;
    }
  }

  /**
   * Delete user with fallback
   * @param clerkId - Clerk user ID
   * @returns Promise<boolean>
   */
  static async deleteUser(clerkId: string): Promise<boolean> {
    try {
      return await db.deleteUser(clerkId);
    } catch (error) {
      console.error('Error deleting user:', error);
      return false;
    }
  }

  /**
   * Test database connection
   * @returns Promise<boolean>
   */
  static async testDatabaseConnection(): Promise<boolean> {
    try {
      return await db.testConnection();
    } catch (error) {
      console.error('Database connection test failed:', error);
      return false;
    }
  }

  /**
   * Ensure user exists in database before proceeding
   * This is a critical function that should be called before any user-specific operations
   * @returns Promise<boolean> - true if user exists or was created successfully
   */
  static async ensureUserExists(): Promise<boolean> {
    try {
      const user = await this.getOrCreateUser();
      return user !== null;
    } catch (error) {
      console.error('Error ensuring user exists:', error);
      return false;
    }
  }
}
