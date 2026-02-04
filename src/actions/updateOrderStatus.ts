"use server";
// updateWebsite.ts (server action)
import { currentUser } from '@/lib/auth';
import { db } from '@/lib/db';
import { hasPermission } from '@/lib/hasPermission';
import { Permissions } from '@/lib/permissions';
import { redirect } from 'next/navigation';

export async function updateOrderStatus(formData: FormData) {
  const user = await currentUser();
  if (!user) {
    throw new Error('Not authenticated');
  }

  // Ensure user belongs to a team
  if (!user.team) {
    throw new Error('User does not belong to a team.');
  }

  // Check if the user has the permission to confirm orders.
  if (!hasPermission(user.role, Permissions.CONFIRM_ORDERS)) {
    throw new Error('You do not have permission to confirm orders.');
  }

  const orderId = formData.get('orderId')?.toString();
  const newStatus = formData.get('status')?.toString();

  if (!orderId || !newStatus) {
    throw new Error('Missing order information');
  }

  // Update order status, scoped by team
  await db.order.updateMany({
    where: {
      id: orderId,
      teamId: user.team.id,
    },
    data: { status: newStatus },
  });

  // Optionally log this update in an ActivityLog (if you implement such a model)
  await db.activityLog.create({
    data: {
      action: 'ORDER_CONFIRMED',
      userId: user.id,
      teamId: user.team.id,
      metadata: { orderId, newStatus },
    },
  });

  redirect('/home/dashboard');
}
