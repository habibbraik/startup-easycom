// hasPermission.ts
import { RolePermissions, Permissions } from './permissions';

export function hasPermission(userRole: string, permission: string): boolean {
  // Get the permissions for the given role from our mapping
  const allowedPermissions = RolePermissions[userRole];
  return allowedPermissions?.includes(permission) ?? false;
}
