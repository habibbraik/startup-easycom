'use server';

import {  currentUser } from "@/lib/auth";
import { redirect } from 'next/navigation';
import { db } from "@/lib/db";
import { tasks } from "@/shared/tasks";
import { randomUUID } from 'crypto';
import { sendInviteEmail } from "@/lib/mail";

export async function createTeam() {
    const current = await currentUser()


  if (!current?.id) {
    throw new Error('Not authenticated');
  }

  const user = await db.user.findUnique({
    where: { id: current?.id },
  });

  if (!user) {
    throw new Error('User not found');
  }

  // تأكد ما عنده فريق أصلاً
  const existingTeam = await db.team.findUnique({
    where: { ownerId: current?.id },
  });

  if (existingTeam) {
    redirect('/home/teamMembers'); // عنده فريق بالفعل
  }


  // إنشاء الفريق
  const team = await db.team.create({
    data: {
      name: 'My Team',
      owner: {
        connect: { id: current?.id },
      },
    },
  });

  // يمكنك أيضاً إنشاء Role تلقائي لو حبيت:
 const role =  await db.role.create({
    data: {
      name: 'Admin',
      tasks: Array.isArray(tasks) ? tasks.map(task => task.category) : [],
      teamId: team.id,
    },
  });

  if(team && role) {
    redirect('/home/teamMembers');
  }

}

export async function findTeam() {
  const current = await currentUser()


  if (!current?.id) {
    throw new Error('Not authenticated');
  }
  const user = await db.user.findUnique({
    where: { id: current?.id },
  });

  if (!user) {
    throw new Error('User not found');
  }

  // تأكد ما عنده فريق أصلاً
  const existingTeam = await db.team.findUnique({
    where: { ownerId: current?.id },
    include: {
      roles: {
        orderBy: {
          createdAt: 'asc', // أو 'desc' حسب ما يناسبك
        },
      },
    },
  });

  return existingTeam
}

export async function updateTeam({ id, name }: { id: string; name: string; }) {
  const current = await currentUser();

  if (!current?.id) {
    throw new Error('Not authenticated');
  }

  const user = await db.user.findUnique({
    where: { id: current.id },
  });

  if (!user) {
    throw new Error('User not found');
  }

  // Perform the update. You can add additional checks here if needed.
  const updatedTeam = await db.team.update({
    where: { id },
    data: { name }, // update the team name
  });

  return updatedTeam;
}

// import { db } from '@/lib/db';

// export interface RoleInput {
//   name: string;
//   tasks: string[];
// }


// export async function createTeam(teamName: string, roles: RoleInput[]) {
//   try {
//     const team = await db.team.create({
//         data: {
//           name: teamName,
//           roles: {
//             create: [
//               {
//                 name: "admin",
//                 tasks: ["Dashboard", "Settings"]
//               }
//             ]
//           },
//           owner: {
//             connect: {
//               id: existingUserId  // استبدل existingUserId بالمعرّف الفعلي للمستخدم
//             }
//           }
//         },
//         include: { roles: true }
//       });

//     return team;
//   } catch (error) {
//     console.error('Error creating team:', error);
//     throw new Error('Could not create team.');
//   }
// }



// تأكد من المسار الصحيح لدالة الإرسال


export async function inviteEmployee(formData: FormData) {
  const name = formData.get('employeeName')?.toString();
  const email = formData.get('employeeEmail')?.toString();
  const roleId = formData.get('employeeRole')?.toString();

  if (!name || !email || !roleId) {
    throw new Error('Missing required fields');
  }

  const user = await currentUser();
  if (!user) {
    throw new Error('Not authenticated');
  }

  const team = await db.team.findUnique({
    where: { ownerId: user.id },
    include: { roles: true },
  });
  if (!team) {
    throw new Error('Team not found');
  }

  const role = team.roles.find((r) => r.id === roleId)?.name || 'Employee';
  const token = randomUUID();

  await db.teamInvite.create({
    data: {
      email,
      token,
      teamId: team.id,
      role,
    },
  });

  await sendInviteEmail(email, token);
  redirect('/home/teamMembers');
}

export async function createRole(tasks: string[], name: string, teamId: any) {
    try {
      const role = await db.role.create({
        data: {
          name,
          tasks,
          team: {
            connect: {
              id: teamId // تأكد من وجود هذا المتغير
            }
        },
      },
      });
      return role;
    } catch (error) {
      console.error("Error creating role:", error);
      throw error;
    }
  }


export async function updateRole(roleId: string, tasks: string[], name: string, teamId: string) {
    try {
      const updatedRole = await db.role.update({
        where: {
          id: roleId,
        },
        data: {
          name,
          tasks,
          team: {
            connect: {
              id: teamId,
            },
          },
        },
      });
      return updatedRole;
    } catch (error) {
      console.error("Error updating role:", error);
      throw error;
    }
  }



export async function addEmployee(formData: FormData) {
    // Extract data from the form. These names must match the input names.
    const name = formData.get('employeeName')?.toString();
    const email = formData.get('employeeEmail')?.toString();
    const role = formData.get('employeeRole')?.toString();

    // Validate required fields.
    if (!name || !email || !role) {
      throw new Error('Missing required fields');
    }

    // Get the current user.
    const user = await currentUser();
    if (!user) {
      throw new Error('Not authenticated');
    }

    // Find the team for which the user is the owner.
    const team = await db.team.findUnique({
      where: { ownerId: user.id },
    });
    if (!team) {
      throw new Error('Team not found');
    }

    // Create the employee and connect it with the team.
    await db.employee.create({
      data: {
        name,
        email,
        role,
        team: { connect: { id: team.id } },
      },
    });

    // Redirect after a successful creation.
    redirect('/home/teamMembers');
  }