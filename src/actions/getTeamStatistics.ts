"use server";
// getTeamStatistics.ts (server action)
import { currentUser } from '@/lib/auth';
import { db } from '@/lib/db';

export async function getTeamStatistics() {
  const user = await currentUser();
  if (!user || !user.team) {
    throw new Error('Not authenticated or team not found');
  }

  // All statistics are tied to the teamId so both admin and employees see the same data.
  const statistics = await db.order.aggregate({
    where: { teamId: user.team.id },
    _sum: { total: true },
    _count: true,
  });

  return statistics;
}
