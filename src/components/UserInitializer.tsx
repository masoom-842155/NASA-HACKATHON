'use client';

import { useEffect, useState } from 'react';
import { useUser } from '@clerk/nextjs';
import { useToast } from './ToastProvider';

export default function UserInitializer() {
  const { isSignedIn, user, isLoaded } = useUser();
  const [isInitializing, setIsInitializing] = useState(false);
  const [hasInitialized, setHasInitialized] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    const initializeUser = async () => {
      if (!isLoaded || !isSignedIn || !user || hasInitialized) return;

      setIsInitializing(true);
      setHasInitialized(true);

      try {
        console.log('🔍 Checking if user exists in database...');
        
        // Call the API to check if user exists and create if needed
        const response = await fetch('/api/user/ensure', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            clerkId: user.id,
            email: user.emailAddresses[0]?.emailAddress || '',
            firstName: user.firstName || undefined,
            lastName: user.lastName || undefined,
            imageUrl: user.imageUrl || undefined,
          }),
        });

        if (response.ok) {
          const data = await response.json();
          console.log('✅ User ensured in database:', data.user.id);
          
          // Show success toast only for new users
          if (data.isNewUser) {
            showToast({
              type: 'success',
              title: 'Welcome to NASA AI Explorer!',
              message: 'Your account has been set up successfully'
            });
          }
        } else {
          const errorData = await response.json();
          console.error('❌ Failed to ensure user in database:', errorData);
          showToast({
            type: 'error',
            title: 'Setup Error',
            message: errorData.message || 'There was an issue setting up your account. Please try refreshing the page.'
          });
        }
      } catch (error) {
        console.error('❌ Error ensuring user:', error);
        showToast({
          type: 'error',
          title: 'Connection Error',
          message: 'Unable to connect to the database. Please check your connection.'
        });
      } finally {
        setIsInitializing(false);
      }
    };

    initializeUser();
  }, [isLoaded, isSignedIn, user, hasInitialized, showToast]);

  // Don't render anything, this is just for initialization
  return null;
}
