import { FolderFeatherIcon, ReceiptIcon } from "@/assets/icons";
import type { ISidebar } from "@/types";
import { LINKS } from "./links";

export const SIDEBAR_ITEMS: ISidebar = {
  Navigation: [
    {
      name: "Invoices",
      url: LINKS.INVOICES,
      icon: <FolderFeatherIcon />,
    },
  ],
  Create: [
    {
      name: "Create Invoice",
      url: LINKS.CREATE.INVOICE,
      icon: <ReceiptIcon />,
    },
  ],
};
