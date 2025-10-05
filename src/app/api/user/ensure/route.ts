import { NextRequest, NextResponse } from 'next/server';
import { currentUser } from '@clerk/nextjs/server';
import { db } from '@/lib/database';

export async function POST(request: NextRequest) {
  try {
    // Get current user from Clerk to verify authentication
    const clerkUser = await currentUser();
    
    if (!clerkUser) {
      return NextResponse.json(
        { error: 'User not authenticated' },
        { status: 401 }
      );
    }

    // Parse request body
    const body = await request.json();
    const { clerkId, email, firstName, lastName, imageUrl } = body;

    // Verify the clerkId matches the authenticated user
    if (clerkId !== clerkUser.id) {
      return NextResponse.json(
        { error: 'Invalid user ID' },
        { status: 403 }
      );
    }

    console.log('🔍 Checking if user exists in database:', clerkId);

    // Check if user already exists in database
    let dbUser = await db.getUserByClerkId(clerkId);
    let isNewUser = false;

    if (dbUser) {
      console.log('✅ User found in database:', dbUser.id);
      
      // Update user info if it has changed
      const updateData: {
        email?: string;
        firstName?: string;
        lastName?: string;
        imageUrl?: string;
      } = {};
      if (email && email !== dbUser.email) updateData.email = email;
      if (firstName && firstName !== dbUser.firstName) updateData.firstName = firstName;
      if (lastName && lastName !== dbUser.lastName) updateData.lastName = lastName;
      if (imageUrl && imageUrl !== dbUser.imageUrl) updateData.imageUrl = imageUrl;

      if (Object.keys(updateData).length > 0) {
        console.log('🔄 Updating user info:', updateData);
        dbUser = await db.updateUser(clerkId, updateData);
      }
    } else {
      console.log('🆕 User not found, creating new user in database');
      
      // Create new user in database
      const userData = {
        clerkId,
        email: email || clerkUser.emailAddresses[0]?.emailAddress || '',
        firstName: firstName || clerkUser.firstName || undefined,
        lastName: lastName || clerkUser.lastName || undefined,
        imageUrl: imageUrl || clerkUser.imageUrl || undefined,
      };

      dbUser = await db.createUser(userData);
      isNewUser = true;
      console.log('✅ User created successfully in database:', dbUser.id);
    }

    return NextResponse.json({
      success: true,
      user: dbUser,
      isNewUser,
      message: isNewUser ? 'User created successfully' : 'User found in database'
    });

  } catch (error) {
    console.error('❌ Error in user ensure API:', error);
    
    return NextResponse.json(
      { 
        error: 'Internal server error',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
