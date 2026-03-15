import {
  ShoppingCart,
  Utensils,
  Zap,
  Home,
  Heart,
  Gamepad2,
  BookOpen,
  Fuel,
  Plane,
  Gift,
  DollarSign,
  Smartphone,
  Activity,
} from "lucide-react";

export const categoryIcons = {
  Food: Utensils,
  Groceries: ShoppingCart,
  Transportation: Fuel,
  Entertainment: Gamepad2,
  Healthcare: Heart,
  Education: BookOpen,
  Shopping: ShoppingCart,
  Travel: Plane,
  Utilities: Zap,
  Housing: Home,
  Gifts: Gift,
  Other: DollarSign,
  Phone: Smartphone,
  Fitness: Activity,
};

export const getCategoryIcon = (category) => {
  return categoryIcons[category] || DollarSign;
};
