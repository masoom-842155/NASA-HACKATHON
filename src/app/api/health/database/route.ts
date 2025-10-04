import { NextResponse } from 'next/server';
import { checkDatabaseHealth } from '@/lib/setup-database';

export async function GET() {
  try {
    const health = await checkDatabaseHealth();
    
    if (health.status === 'healthy') {
      return NextResponse.json(health, { status: 200 });
    } else {
      return NextResponse.json(health, { status: 500 });
    }
  } catch (error) {
    console.error('Health check error:', error);
    return NextResponse.json(
      {
        status: 'error',
        error: error instanceof Error ? error.message : 'Unknown error',
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }
}
