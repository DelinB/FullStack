import { getUserMenus } from "../services/menuService.js";

export const getMenus = async (req, res) => {
  try {
    const { tenantId } = req.params;
    const userId = req.user.id;

    const menus = await getUserMenus({
      tenantId,
      userId
    });

    res.status(200).json(menus);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to load menus" });
  }
};
