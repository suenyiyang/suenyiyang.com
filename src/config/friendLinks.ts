export interface FriendLink {
  name: string;
  href: string;
  description?: string;
}

/** Friend links, rendered as a quiet two-column list on /links. */
export const friendLinks: FriendLink[] = [
  { name: "KKirito", href: "https://ljqkkirito16.top/" },
  {
    name: "Zara Zhang",
    href: "https://zarazhang.com",
    description: "前 Lark 大佬，有 design 和 taste 的 builder",
  },
  {
    name: "Miles's Digital Garden",
    href: "https://imiles.me",
    description: "全栈开发者的数字花园，记录前端工程、系统思考与设计",
  },
  {
    name: "白宦成",
    href: "https://www.ixiqin.com",
    description: "前轻服务大佬，独立开发者，软件工程师",
  },
  {
    name: "Rufus",
    href: "https://ziy.bio",
    description: "新加坡在读学生，喜欢折腾底层系统和量化交易，热衷 Vibe Coding，偶尔 Vibe Research",
  },
  {
    name: "Joye Blog",
    href: "https://joyehuang.me/",
    description: "Stay hungry, stay foolish（一位正在墨尔本大学读书的大佬）",
  },
];
