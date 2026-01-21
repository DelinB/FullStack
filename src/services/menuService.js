import User from "../models/User.js";
import Role from "../models/Role.js";
import Tenant from "../models/Tenant.js";
import Menu from "../models/Menu.js";

export async function getUserMenus({ tenantId, userId }) {

  // ================================
  // 1️⃣ RESOLVE USER PERMISSIONS
  // ================================
  const user = await User.findById(userId).select("roles");

  const roles = await Role.find({
    _id: { $in: user.roles }
  }).select("permissions");

  const permissionSet = new Set(
    roles.flatMap(role => role.permissions)
  );

  // ================================
  // 2️⃣ RESOLVE TENANT FEATURES
  // ================================
  const tenant = await Tenant.findById(tenantId)
    .select("enabledFeatures");

  const featureSet = new Set(tenant.enabledFeatures);

  // ================================
  // 3️⃣ FILTER ALLOWED MENUS (BACKEND)
  // ================================
  const menus = await Menu.find({
    isActive: true,
    requiredPermission: { $in: [...permissionSet] },
    featureKey: { $in: [...featureSet] }
  }).sort({ sortOrder: 1 }).lean();

  // ================================
  // 4️⃣ BUILD TREE (O(n))
  // ================================
  const menuMap = new Map();
  const roots = [];

  for (const menu of menus) {
    menu.children = [];
    menuMap.set(menu._id.toString(), menu);
  }

  for (const menu of menus) {
    if (!menu.parentId) {
      roots.push(menu);
    } else {
      const parent = menuMap.get(menu.parentId.toString());
      if (parent) {
        parent.children.push(menu);
      }
    }
  }

  return roots;
}
