import { NextResponse } from 'next/server';
import { tickets, users, devices, licenses } from '@/lib/data';

export async function GET() {
  return NextResponse.json({ tickets, users, devices, licenses });
}
