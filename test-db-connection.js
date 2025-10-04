const { PrismaClient } = require('@prisma/client');

async function testConnection() {
  const prisma = new PrismaClient();
  
  try {
    console.log('🔍 Testing database connection...');
    console.log('DATABASE_URL:', process.env.DATABASE_URL ? 'Set' : 'Not set');
    
    // Test basic connection
    await prisma.$queryRaw`SELECT 1`;
    console.log('✅ Database connection successful!');
    
    // Test if we can access the users table
    const userCount = await prisma.user.count();
    console.log(`📊 Found ${userCount} users in database`);
    
    return true;
  } catch (error) {
    console.error('❌ Database connection failed:');
    console.error('Error:', error.message);
    
    if (error.code === 'P1001') {
      console.log('\n🔧 Troubleshooting steps:');
      console.log('1. Check if your DATABASE_URL is correct');
      console.log('2. Make sure your Neon database is not sleeping');
      console.log('3. Verify your database credentials');
      console.log('4. Check if your IP is whitelisted (if using IP restrictions)');
    }
    
    return false;
  } finally {
    await prisma.$disconnect();
  }
}

// Run the test
testConnection()
  .then((success) => {
    if (success) {
      console.log('\n🎉 Database is ready! You can now run: npm run db:push');
    } else {
      console.log('\n💥 Database connection failed. Please fix the issues above.');
    }
    process.exit(success ? 0 : 1);
  });

