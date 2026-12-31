import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: `นโยบายความเป็นส่วนตัว | ${SITE_CONFIG.nameTh}`,
  description: `นโยบายความเป็นส่วนตัวและการใช้ข้อมูลบัญชี Google (แบบไม่บังคับ) ของเว็บไซต์ ${SITE_CONFIG.nameTh}`,
  alternates: { canonical: `${SITE_CONFIG.siteUrl}/privacy` },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-28 sm:pt-32 pb-24 space-y-6">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs text-[#a8adc7] hover:text-white bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.1] transition"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>กลับหน้าหลัก</span>
      </Link>

      <article className="rounded-[26px] bg-[#080c19]/90 backdrop-blur-2xl border border-white/[0.12] p-6 sm:p-8 space-y-6 text-sm text-[#cbd5e1] leading-relaxed">
        <div className="flex items-center gap-3 pb-4 border-b border-white/[0.08]">
          <span className="w-10 h-10 rounded-2xl bg-emerald-500/15 border border-emerald-400/35 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5 text-emerald-300" />
          </span>
          <div>
            <h1 className="font-display text-xl sm:text-2xl font-bold text-white">
              นโยบายความเป็นส่วนตัว (Privacy Policy)
            </h1>
            <p className="text-xs text-[#94a3b8]">
              {SITE_CONFIG.nameTh} ({SITE_CONFIG.siteUrl})
            </p>
          </div>
        </div>

        <section className="space-y-2">
          <h2 className="font-display text-base font-bold text-white">
            1. การเข้าสู่ระบบด้วย Google (ไม่บังคับ)
          </h2>
          <p>
            ผู้ใช้งานสามารถดาวน์โหลดและใช้งานม็อดภาษาไทยทั้งหมดได้ฟรีโดยไม่จำเป็นต้องเข้าสู่ระบบ
            หากผู้ใช้งานเลือกเข้าสู่ระบบด้วย Google เว็บไซต์จะขอเข้าถึงเฉพาะข้อมูลพื้นฐาน ได้แก่{" "}
            <strong className="text-white">ชื่อที่แสดง อีเมล และรูปโปรไฟล์</strong> (scope:{" "}
            <code className="font-mono text-xs text-[#7dd3fc]">openid email profile</code>) เท่านั้น
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-base font-bold text-white">
            2. วัตถุประสงค์ในการใช้ข้อมูล
          </h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>บันทึกและซิงค์รายการม็อดและคอลเล็กชันที่คุณกดติดตาม รวมถึงประวัติดาวน์โหลดในหน้าบัญชีของคุณ</li>
            <li>แสดงชื่อและรูปโปรไฟล์ของคุณบนรายการเสนอทำม็อด (เฉพาะคำขอที่คุณส่งขณะเข้าสู่ระบบ)</li>
            <li>ส่งการแจ้งเตือนผ่านเบราว์เซอร์เมื่อม็อดหรือคอลเล็กชันที่คุณติดตามออกอัปเดตเวอร์ชันใหม่ (เฉพาะเมื่อคุณกดอนุญาต)</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-base font-bold text-white">
            3. การจัดเก็บและคุ้มครองข้อมูล
          </h2>
          <p>
            เว็บไซต์ใช้คุกกี้แบบเข้ารหัส (HTTP-only Signed Session Cookie) สำหรับยืนยันเซสชัน
            ไม่มีการขาย แลกเปลี่ยน หรือเปิดเผยข้อมูลส่วนตัวแก่บุคคลที่สาม
            ผู้ใช้งานสามารถออกจากระบบได้ทุกเมื่อจากเมนูโปรไฟล์มุมขวาบน
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-base font-bold text-white">4. ช่องทางติดต่อ</h2>
          <p>
            หากมีคำถามหรือต้องการลบข้อมูลบัญชี สามารถติดต่อผู้พัฒนาได้ที่เพจ{" "}
            <a
              href={SITE_CONFIG.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#7dd3fc] hover:underline"
            >
              Facebook ({SITE_CONFIG.facebookName})
            </a>
          </p>
        </section>
      </article>
    </div>
  );
}
