import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site";
import { AccountDashboardClient } from "@/components/AccountDashboardClient";

export const metadata: Metadata = {
  title: `บัญชีของฉัน | ${SITE_CONFIG.nameTh}`,
  description: "ศูนย์รวมข้อมูลผู้ใช้งาน ม็อดที่ติดตาม คอลเล็กชันที่ติดตาม ประวัติดาวน์โหลด และการแจ้งเตือนอัปเดต",
  robots: { index: false, follow: false },
};

export default function AccountPage() {
  return <AccountDashboardClient />;
}
