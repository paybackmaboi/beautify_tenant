// Permissions utility
const checkPermission = (userRole, requiredRole) => {
  if (!userRole || !requiredRole) return false;
  
  const roleHierarchy = {
    admin: 3,
    landlord: 2,
    tenant: 1,
  };

  return roleHierarchy[userRole] >= roleHierarchy[requiredRole];
};

const hasPermission = (user, permission) => {
  if (!user || !user.permissions) return false;
  return user.permissions.includes(permission);
};

export { checkPermission, hasPermission };
