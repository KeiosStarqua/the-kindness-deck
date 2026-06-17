import type { Category } from "./types/deed";

export type CategoryConfig = {
  label: string;
  colorLabel: string;
  token: "primary" | "secondary" | "tertiary" | "surface-tint";
  icon: string;
};

export const CATEGORIES: Record<Category, CategoryConfig> = {
  ban_than: {
    label: "Bản thân",
    colorLabel: "Màu Xanh lá - Bản thân",
    token: "primary",
    icon: "self_improvement",
  },
  nguoi_than: {
    label: "Người thân",
    colorLabel: "Màu Hồng - Người thân",
    token: "secondary",
    icon: "diversity_1",
  },
  cong_dong: {
    label: "Cộng đồng",
    colorLabel: "Màu Xanh dương - Cộng đồng",
    token: "tertiary",
    icon: "groups",
  },
  cong_viec: {
    label: "Công việc",
    colorLabel: "Màu Vàng - Công việc",
    token: "surface-tint",
    icon: "work",
  },
};

export const FILTER_OPTIONS: Array<{ value: Category | "all"; label: string }> =
  [
    { value: "all", label: "Tất cả" },
    { value: "ban_than", label: "Bản thân" },
    { value: "nguoi_than", label: "Người thân" },
    { value: "cong_dong", label: "Cộng đồng" },
    { value: "cong_viec", label: "Công việc" },
  ];