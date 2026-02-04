import { auth } from "@/auth";
import { db } from "./db";

export const currentUser = async () => {
    const session = await auth();

    // تأكد أن البريد الإلكتروني موجود لجلب المستخدم من قاعدة البيانات
    if (!session?.user?.email) return null;

    // جلب المستخدم من قاعدة البيانات مع تضمين علاقة الفريق
    const user = await db.user.findUnique({
      where: { email: session.user.email },
      include: { team: true }, // تضمين بيانات الفريق
    });

    return user;
  };
export const currentRole = async () => {
    const session = await auth();

    return session?.user?.role
}