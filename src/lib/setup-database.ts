import { prisma } from './database';

export async function setupDatabase() {
  try {
    console.log('🔧 Setting up database...');
    
    // Test database connection
    await prisma.$queryRaw`SELECT 1`;
    console.log('✅ Database connection successful');
    
    // Check if users table exists and has data
    const userCount = await prisma.user.count();
    console.log(`📊 Found ${userCount} users in database`);
    
    // Test creating a test user (will be rolled back)
    const testUser = await prisma.user.create({
      data: {
        clerkId: 'test-clerk-id',
        email: 'test@example.com',
        firstName: 'Test',
        lastName: 'User',
      },
    });
    
    // Clean up test user
    await prisma.user.delete({
      where: { id: testUser.id },
    });
    
    console.log('✅ Database setup completed successfully');
    return true;
  } catch (error) {
    console.error('❌ Database setup failed:', error);
    return false;
  }
}

export async function checkDatabaseHealth() {
  try {
    // Test basic operations
    await prisma.$queryRaw`SELECT 1`;
    
    // Test user operations
    const userCount = await prisma.user.count();
    
    return {
      status: 'healthy',
      userCount,
      timestamp: new Date().toISOString(),
    };
  } catch (error) {
    console.error('Database health check failed:', error);
    return {
      status: 'unhealthy',
      error: error instanceof Error ? error.message : 'Unknown error',
      timestamp: new Date().toISOString(),
    };
  }
}
