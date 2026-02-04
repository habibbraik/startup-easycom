"use server";

import { db } from "@/lib/db";

export const getPermissions = async (roleId: string) => {
    const role = await db.role.findFirst({
        where: { name: roleId },
        select: { tasks: true },
      });
      return role?.tasks ?? [];
}

// if (!hasPermission(user.role, Permissions.UPDATE_WEBSITE)) {
//   throw new Error('You do not have permission to update the website.');
// }
