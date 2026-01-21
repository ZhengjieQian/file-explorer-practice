import { TreeNode } from "./types";

export const fileSystemData: TreeNode[] = [
  {
    id: "1",
    name: "Documents",
    children: [
      {
        id: "2",
        name: "Work",
        children: [
          { id: "3", name: "Report.doc" },
          { id: "4", name: "Q4_Budget.xls" },
        ],
      },
      { id: "5", name: "Resume.pdf" },
    ],
  },
  {
    id: "6",
    name: "Photos",
    children: [
      { id: "7", name: "Vacation", children: [] },
      { id: "8", name: "Profile.png" },
    ],
  },
];
