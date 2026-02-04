"use server";
// updateWebsite.ts (server action)
import { currentUser } from '@/lib/auth';
import { db } from '@/lib/db';
import { redirect } from 'next/navigation';
import { hasPermission } from '@/lib/hasPermission';
import { Permissions } from '@/lib/permissions';

export async function updateWebsite(formData: FormData) {
  const user = await currentUser();
  if (!user) {
    throw new Error('Not authenticated');
  }

  // Check permission—for instance, only ADMIN and EMPLOYEE with UPDATE_WEBSITE permission can update the website
  if (!hasPermission(user.role, Permissions.UPDATE_WEBSITE)) {
    throw new Error('You do not have permission to update the website.');
  }

  // Extract data from formData and perform the update
  const websiteContent = formData.get('content')?.toString();
  // update the website data in the database
  await db.website.update({
    where: { teamId: user.team?.id },
    data: { content: websiteContent },
  });

  redirect('/home/dashboard');
}
