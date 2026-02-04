"use server";

import { db } from "@/lib/db";

export const getInviteRole = async (email: string, teamId: string) => {
  const invite = await db.teamInvite.findFirst({
    where: {
      email,
      teamId,
    },
    select: {
      role: true,
    },
  });

  return invite?.role ?? null;
};
