import { NextResponse } from 'next/server';
import { db } from '@/lib/db'; // تحقق من المسار

export async function POST(req: Request) {
  const body = await req.json();
  const { id, newState } = body;

  try {
    const updated = await db.notification.update({
      where: { id },
      data: { enabled: newState },
    });
    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update' }, { status: 500 });
  }
}
