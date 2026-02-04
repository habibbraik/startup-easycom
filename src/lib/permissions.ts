// permissions.ts
export const Permissions = {
    VIEW_STATISTICS: 'VIEW_STATISTICS',
    UPDATE_WEBSITE: 'UPDATE_WEBSITE',
    CONFIRM_ORDERS: 'CONFIRM_ORDERS',
    // etc.
  };


  export const RolePermissions = {
    ADMIN: [
      Permissions.VIEW_STATISTICS,
      Permissions.UPDATE_WEBSITE,
      Permissions.CONFIRM_ORDERS,
      // more admin-level permissions
    ],
    EMPLOYEE: [
      Permissions.VIEW_STATISTICS,
      // maybe limited update rights or order confirmation only
      Permissions.CONFIRM_ORDERS,
    ],
  };
