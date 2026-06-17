export type Category =
  | "ban_than"
  | "nguoi_than"
  | "cong_dong"
  | "cong_viec";

export type Deed = {
  id: string;
  title: string;
  description: string;
  category: Category;
  categoryLabel: string;
  categoryColorLabel: string;
  icon: string;
  illustrationUrl: string;
  quote?: {
    text: string;
    author: string;
  };
};

export type JournalEntry = {
  id: string;
  deedId: string;
  title: string;
  category: Category;
  icon: string;
  dateLabel: string;
};