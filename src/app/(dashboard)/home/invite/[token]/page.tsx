// /app/invite/[token]/page.tsx
import { db } from '@/lib/db';
import { currentUser } from '@/lib/auth';
import { redirect } from 'next/navigation';

interface PageProps {
  params: Promise<{ token: string }>;
}
export default async function AcceptInvitePage({ params }: PageProps) {
  // انتظار params لاستخراج قيمة token
  const { token } = await params;
  console.log(token, "params");
  const user = await currentUser();

if (!user) {
  redirect(`/auth/register?callbackUrl=/invite/${token}`)
}

const invite = await db.teamInvite.findUnique({
  where: { token:token },
});
// let invite = null
if (!invite || invite.accepted) {
  return <div>هذه الدعوة غير صالحة أو تم قبولها سابقًا.</div>;
}

// تحديث دور المستخدم إلى 'EMPLOYEE' إن لم يكن بالفعل (يمكنك تعديل الحقل المناسب)
if (user.role !== 'EMPLOYEE') {
  await db.user.update({
    where: { id: user.id },
    data: { role: 'EMPLOYEE',
      team: { connect: { id: invite.teamId } },
     },
  });
}

// تحقق هل المستخدم مسجل بالفعل كموظف في نفس الفريق
const existing = await db.employee.findFirst({
  where: {
    email: user.email!,
    teamId: invite.teamId,
  },
});

if (!existing) {
  await db.employee.create({
    data: {
      name: user.name ?? 'New Member',
      email: user.email!,
      role: invite.role, // يمكنك تعديل هذا بناءً على بيانات الدعوة
      team: { connect: { id: invite.teamId } },
    },
  });

  await db.teamInvite.update({
    where: { token: token },
    data: { accepted: true },
  });
}

redirect('/home/teamMembers'); // إعادة التوجيه إلى لوحة الفريق أو أعضاء الفريق
}
