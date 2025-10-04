const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function setupDatabase() {
  try {
    console.log('🔧 Setting up database...');
    
    // Test database connection
    await prisma.$queryRaw`SELECT 1`;
    console.log('✅ Database connection successful');
    
    // Check if users table exists and has data
    const userCount = await prisma.user.count();
    console.log(`📊 Found ${userCount} users in database`);
    
    console.log('✅ Database setup completed successfully');
    return true;
  } catch (error) {
    console.error('❌ Database setup failed:', error);
    return false;
  } finally {
    await prisma.$disconnect();
  }
}

// Run the setup
setupDatabase()
  .then((success) => {
    if (success) {
      console.log('🎉 Database is ready!');
      process.exit(0);
    } else {
      console.log('💥 Database setup failed!');
      process.exit(1);
    }
  })
  .catch((error) => {
    console.error('💥 Unexpected error:', error);
    process.exit(1);
  });
