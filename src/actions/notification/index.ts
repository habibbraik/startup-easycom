import { db } from "@/lib/db";

const personnelNotifications = [
    { notification: 'notification of failed login attempts' },
    { notification: 'alert when email or password are changed' },
    { notification: 'Ad performance analysis' },
    { notification: 'The best time to target on this day' },
    { notification: 'End of promotion' },
    { notification: 'Artificial intelligence did not understand' },
    { notification: 'Not all product data is filled in' },
    { notification: 'Not all store data filled in' },
    { notification: 'daily report' },
    { notification: 'number of unconfirmed orders' },
    { notification: 'best selling product' },
    { notification: 'least selling product' },
    { notification: 'New update to the application' },
    { notification: 'Request direct technical support' },
    { notification: 'Notice of technical problem' },
    { notification: 'Your opinion on the application' },
    { notification: 'new order' },
    { notification: 'returned orders' },
    { notification: 'order not confirmed' },
    { notification: 'receiving the order' },
    { notification: 'cancel an order' },
  ];

export const  createNotification = async (userId: string) => {
    for (const item of personnelNotifications) {
        await db.notification.upsert({
          where: {
            // unique constraint to avoid duplicates
            userId_notification: {
              userId,
              notification: item.notification,
            },
          },
          create: {
            userId,
            notification: item.notification,
            enabled: true,
          },
          update: {
            // keep existing enabled state
          },
        });
      }

}


export async function getNotificationPreferences(userId: string) {
    return db.notification.findMany({
      where: { userId },
      orderBy: { createdAt: 'asc' },
    });

  }


  
  export async function updateNotificationPreference(id: string, newState: boolean) {
    return db.notification.update({
      where: { id },
      data: { enabled: newState },
    });
  }

  // lib/notifications.ts

