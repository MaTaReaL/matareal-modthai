import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, FileCheck2 } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: `ข้อกำหนดการใช้งาน | ${SITE_CONFIG.nameTh}`,
  description: `ข้อกำหนดและเงื่อนไขการใช้งานเว็บไซต์และม็อดภาษาไทยฟรีของ ${SITE_CONFIG.nameTh}`,
  alternates: { canonical: `${SITE_CONFIG.siteUrl}/terms` },
};

export default function TermsOfServicePage() {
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
          <span className="w-10 h-10 rounded-2xl bg-[#69beff]/15 border border-[#69beff]/35 flex items-center justify-center shrink-0">
            <FileCheck2 className="w-5 h-5 text-[#7dd3fc]" />
          </span>
          <div>
            <h1 className="font-display text-xl sm:text-2xl font-bold text-white">
              ข้อกำหนดการใช้งาน (Terms of Service)
            </h1>
            <p className="text-xs text-[#94a3b8]">
              {SITE_CONFIG.nameTh} ({SITE_CONFIG.siteUrl})
            </p>
          </div>
        </div>

        <section className="space-y-2">
          <h2 className="font-display text-base font-bold text-white">
            1. ลักษณะการให้บริการและการเผยแพร่ฟรี
          </h2>
          <p>
            ม็อดแปลภาษาไทยและ ThaiFix ทั้งหมดบนเว็บไซต์ {SITE_CONFIG.nameTh} จัดทำโดย{" "}
            <strong className="text-white">{SITE_CONFIG.authorName}</strong> เพื่อแจกจ่ายฟรีแก่ชุมชนผู้เล่น
            โดยไม่แสวงหาผลกำไร ไม่มีค่าใช้จ่าย และห้ามนำไปจำหน่ายต่อหรืออัปโหลดซ้ำโดยไม่ได้รับอนุญาต
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-base font-bold text-white">
            2. การสนับสนุนตัวเกมลิขสิทธิ์แท้
          </h2>
          <p>
            ม็อดทุกตัวออกแบบและทดสอบสำหรับตัวเกมลิขสิทธิ์แท้ (เช่น Steam, Epic Games, GOG และ Xbox Game Pass)
            ผู้พัฒนาไม่สนับสนุนตัวเกมละเมิดลิขสิทธิ์ และไม่สามารถรับประกันการทำงานกับตัวเกมที่ไม่ใช่ของแท้ได้
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-base font-bold text-white">
            3. การใช้งานบอร์ดเสนอเกม แจ้งบัค และบัญชี Google
          </h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>การเข้าสู่ระบบด้วย Google เป็นทางเลือกเพิ่มเติม ไม่บังคับสำหรับการดาวน์โหลด</li>
            <li>ขอความร่วมมือใช้ถ้อยคำสุภาพ ไม่ส่งสแปมหรือเนื้อหาไม่เหมาะสมในบอร์ดเสนอเกมและระบบแจ้งบัค</li>
            <li>ผู้ดูแลระบบขอสงวนสิทธิ์ในการลบหรือปรับสถานะคำขอที่ไม่เหมาะสมโดยไม่ต้องแจ้งล่วงหน้า</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-base font-bold text-white">
            4. ข้อจำกัดความรับผิดชอบ
          </h2>
          <p>
            ผู้ใช้งานควรสำรองไฟล์เกมหรือเซฟเกมก่อนติดตั้งม็อดตามคำแนะนำในแต่ละหน้าเกม
            เครื่องหมายการค้า ชื่อเกม และภาพประกอบต้นฉบับทั้งหมดเป็นลิขสิทธิ์ของเจ้าของผลงานแต่ละราย
          </p>
        </section>

        <section className="pt-2 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3 text-xs text-[#94a3b8]">
          <span>อ่านเพิ่มเติม: <Link href="/privacy" className="text-[#7dd3fc] hover:underline">นโยบายความเป็นส่วนตัว</Link></span>
          <a
            href={SITE_CONFIG.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#7dd3fc] hover:underline"
          >
            ติดต่อผู้พัฒนา ({SITE_CONFIG.facebookName})
          </a>
        </section>
      </article>
    </div>
  );
}
