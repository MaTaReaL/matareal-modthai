"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowLeft,
  Bug,
  ChevronDown,
  Download,
  ExternalLink,
  FileArchive,
  FileText,
  FolderTree,
  ImagePlus,
  Images,
  Layers,
  MessageCircle,
  Paperclip,
  Pencil,
  Puzzle,
  Send,
  Trash2,
  Wrench,
  X,
} from "lucide-react";
import type { BugReportItem, DevChatAttachment, ModEntry, ModFileEntry } from "@/data/types";
import type { LiveSteamData } from "@/lib/steam";
import { ARCHIVE_TREES } from "@/data/archiveTrees";
import { INSTALL_GUIDES } from "@/data/installGuides";
import { MODS } from "@/data/mods";
import { SITE_CONFIG } from "@/data/site";
import { isAdultMod } from "@/lib/adult";
import { getOrCreateAnalyticsSessionId } from "./SiteAnalyticsTracker";
import { recordLocalModDownload, recordLocalModView } from "@/lib/recommendations";
import { getOrCreateGuestIdentity, type PersistentGuestIdentity } from "@/lib/guestIdentity";
import { formatFileSize, prepareChatAttachment } from "@/lib/chatAttachments";
import { playUiSound } from "@/lib/soundEffects";
import {
  AiModelLogos,
  EngineLogo,
  HostLogo,
  NexusModsLogo,
} from "./BrandIcons";
import { ArchivePreviewModal } from "./ArchivePreviewModal";
import { InstallFolderPreview } from "./InstallFolderPreview";
import { MediaStage } from "./MediaStage";
import { SteamStorePanel } from "./SteamStorePanel";
import { NexusConfirmLink } from "./NexusConfirmLink";
import { AgeVerifyModal } from "./AgeVerifyModal";
import { UserProfileCardTrigger } from "./UserProfileCardTrigger";
import ContextMeter, { type ContextItem } from "./reactbits/ContextMeter";
import StarBorder from "./reactbits/StarBorder";
import BorderGlow from "./reactbits/BorderGlow";
import PulseHeart from "./reactbits/PulseHeart";
import RubberSegment from "./reactbits/RubberSegment";
import GradientText from "./reactbits/GradientText";
import ShinyText from "./reactbits/ShinyText";
import HalftoneReveal from "./reactbits/HalftoneReveal";
import SourceStack, { type SourceStackItem } from "./reactbits/SourceStack";
import SmartPromptBar from "./reactbits/SmartPromptBar";
import FollowButton from "./FollowButton";
import { useUserAuth } from "./UserAuthProvider";

type TabId = "description" | "files" | "images" | "bugs";

interface ModDetailClientProps {
  mod: ModEntry;
  seriesMods?: ModEntry[];
  relatedMods?: ModEntry[];
  initialDownloads: number;
  initialLikes?: number;
  initialLiked?: boolean;
  initialBugs: BugReportItem[];
  steamData: LiveSteamData | null;
  isAdmin?: boolean;
}

/** Highlights file names, folder names, and paths inside install/uninstall text so players spot them instantly */
const INSTALL_TOKEN_REGEX =
  /((?:[A-Za-z]:\\)?(?:[A-Za-z0-9_~.-]+\\)+[A-Za-z0-9_~.*-]*|[A-Za-z0-9_.-]+\.(?:zip|7z|exe|dll|ini|pak|utoc|ucas|ttf|otf|csv|json|bin|lnk|fdata|rdb|txt|md)|\.doorstop_version|\b(?:CitystateMetropolis_TH|MovingOut2_ThaiMod|SOS_ThaiMod|SeaOfSolitude_Data|Mod_Files|ThaiMod(?:_EP[1-5]|_ScratchCreek)?|BepInEx|dotnet|archive|fdata_package|media|PIO|Routine|Denshattack_Proto|GoriCuddlyCarnage|TerribleLizards_Thai_P|terrible_lizards|HopeInTheCity_ThaiMod|HITC_Data|PDW|Content|Paks)\b|~mods)/g;

function renderHighlightedPaths(text: string): React.ReactNode {
  const parts = text.split(INSTALL_TOKEN_REGEX);
  return parts.map((part, i) => {
    if (i % 2 === 1) {
      return (
        <code
          key={i}
          className="inline-block px-1.5 py-0.5 mx-0.5 rounded-md font-mono text-[11px] sm:text-xs font-semibold bg-emerald-500/14 text-emerald-200 border border-emerald-400/30 align-baseline"
        >
          {part}
        </code>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

/** Resize & compress user screenshot client-side so upload + Discord embed + list thumbnail are fast */
async function prepareBugImage(file: File): Promise<{ uploadFile: File; previewDataUrl: string }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("อ่านไฟล์ภาพไม่สำเร็จ"));
    reader.onload = () => {
      const img = new window.Image();
      img.onerror = () => reject(new Error("ไฟล์ภาพไม่ถูกต้อง"));
      img.onload = () => {
        // High-res image for Discord (max 1440px)
        const maxW = 1440;
        const scale = Math.min(1, maxW / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        if (!ctx) return reject(new Error("Canvas unavailable"));
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        // Compact thumbnail for web list (max 480px)
        const thumbScale = Math.min(1, 480 / img.width);
        const thumbCanvas = document.createElement("canvas");
        thumbCanvas.width = Math.round(img.width * thumbScale);
        thumbCanvas.height = Math.round(img.height * thumbScale);
        const tCtx = thumbCanvas.getContext("2d");
        tCtx?.drawImage(img, 0, 0, thumbCanvas.width, thumbCanvas.height);
        const previewDataUrl = thumbCanvas.toDataURL("image/jpeg", 0.72);

        canvas.toBlob(
          (blob) => {
            if (!blob) return reject(new Error("แปลงไฟล์ภาพไม่สำเร็จ"));
            const uploadFile = new File([blob], "bug-screenshot.jpg", {
              type: "image/jpeg",
            });
            resolve({ uploadFile, previewDataUrl });
          },
          "image/jpeg",
          0.84
        );
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function ModDetailClient({
  mod,
  seriesMods = [],
  relatedMods = [],
  initialDownloads,
  initialLikes = 0,
  initialLiked = false,
  initialBugs,
  steamData,
  isAdmin = false,
}: ModDetailClientProps) {
  const [activeTab, setActiveTab] = useState<TabId>("description");
  const [downloads, setDownloads] = useState<number>(initialDownloads);
  const [likes, setLikes] = useState<number>(initialLikes);
  const [liked, setLiked] = useState<boolean>(initialLiked);
  const [liking, setLiking] = useState<boolean>(false);
  const [downloading, setDownloading] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [previewFile, setPreviewFile] = useState<ModFileEntry | null>(null);
  const [optionalFilesOpen, setOptionalFilesOpen] = useState(false);
  const [ageModalOpen, setAgeModalOpen] = useState(false);
  const [pendingAdultDownload, setPendingAdultDownload] = useState<{
    fileId: string;
    mirror: "primary" | "backup";
  } | null>(null);
  const installGuide = INSTALL_GUIDES[mod.slug];
  const { user: googleUser, profile: userProfile, ageVerified18, recordModDownload, recordModUsed } = useUserAuth();
  const [guestIdentity, setGuestIdentity] = useState<PersistentGuestIdentity | null>(null);
  const recordedVisitRef = useRef(false);
  const adultMod = isAdultMod(mod);
  const galleryCensored = adultMod && !ageVerified18;

  useEffect(() => {
    const g = getOrCreateGuestIdentity();
    setGuestIdentity(g);
    // Hydrate per-device ownership (canEdit / canDelete) for bug reports
    fetch(`/api/bugs/${mod.slug}?guestId=${encodeURIComponent(g.guestId)}`, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { bugs?: BugReportItem[] } | null) => {
        if (data?.bugs) setBugs(data.bugs);
      })
      .catch(() => {});
  }, [mod.slug]);

  useEffect(() => {
    recordLocalModView(mod.slug);
    if (!googleUser || recordedVisitRef.current) return;
    recordedVisitRef.current = true;
    void recordModUsed(mod.slug);
  }, [googleUser, mod.slug, recordModUsed]);

  // Bug Report state (Image / Any File + Drag-and-Drop + Owner Edit/Delete)
  const [bugs, setBugs] = useState<BugReportItem[]>(initialBugs);
  const [bugMessage, setBugMessage] = useState("");
  const [bugImageFile, setBugImageFile] = useState<File | null>(null);
  const [bugImagePreview, setBugImagePreview] = useState<string | null>(null);
  const [bugAttachment, setBugAttachment] = useState<DevChatAttachment | null>(null);
  const [bugDragOver, setBugDragOver] = useState(false);
  const [editingBugId, setEditingBugId] = useState<string | null>(null);
  const [editBugMessage, setEditBugMessage] = useState("");
  const [submittingBug, setSubmittingBug] = useState(false);
  const [bugZoomImg, setBugZoomImg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast((prev) => (prev === msg ? null : prev)), 3200);
  };

  const handleCopy = (text: string, key: string, msg: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    playUiSound("copy_ok");
    setCopiedKey(key);
    showToast(msg);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleToggleLike = async () => {
    if (liking) return;
    setLiking(true);
    const prevLiked = liked;
    const prevLikes = likes;
    playUiSound(prevLiked ? "like_off" : "like_on");
    setLiked(!prevLiked);
    setLikes(Math.max(0, prevLikes + (prevLiked ? -1 : 1)));
    try {
      const res = await fetch(`/api/likes/${mod.slug}`, { method: "POST" });
      const data = await res.json();
      if (data?.ok) {
        setLikes(Number(data.likes) || 0);
        setLiked(Boolean(data.liked));
        if (data.liked) showToast(`ถูกใจม็อด ${mod.gameTitle} แล้ว`);
      } else {
        setLiked(prevLiked);
        setLikes(prevLikes);
      }
    } catch {
      setLiked(prevLiked);
      setLikes(prevLikes);
    } finally {
      setLiking(false);
    }
  };

  const executeDownload = async (
    fileId: string,
    mirror: "primary" | "backup" = "primary"
  ) => {
    if (downloading) return;
    const targetFile = mod.files.find((f) => f.id === fileId) || mod.files[0];
    if (!targetFile) {
      playUiSound("error_alert");
      showToast("ไม่พบไฟล์สำหรับดาวน์โหลด");
      return;
    }

    const directUrl =
      mirror === "backup" && targetFile.backupUrl
        ? targetFile.backupUrl
        : targetFile.primaryUrl;

    if (!directUrl) {
      playUiSound("error_alert");
      showToast("ไม่พบลิงก์ดาวน์โหลดสำหรับไฟล์นี้");
      return;
    }

    setDownloading(true);
    playUiSound("download_start");
    recordLocalModDownload(mod.slug);
    void recordModDownload(mod.slug);
    showToast(`เริ่มดาวน์โหลด ${targetFile.fileName}`);

    // Open synchronously inside click gesture so popup blockers & DB hiccups NEVER block downloads
    const opened = window.open(directUrl, "_blank", "noopener,noreferrer");
    if (!opened) {
      window.location.assign(directUrl);
    }

    // Best-effort download counter & analytics
    fetch(`/api/download/${mod.slug}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({
        fileId: targetFile.id,
        mirror,
        sessionId: getOrCreateAnalyticsSessionId(),
      }),
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && data.ok && typeof data.downloads === "number") {
          setDownloads(data.downloads);
        }
      })
      .catch(() => {
        // Silent: download has already started via directUrl
      })
      .finally(() => {
        setTimeout(() => setDownloading(false), 600);
      });
  };

  const handleDownload = async (
    fileId: string,
    mirror: "primary" | "backup" = "primary"
  ) => {
    if (adultMod && !ageVerified18) {
      setPendingAdultDownload({ fileId, mirror });
      setAgeModalOpen(true);
      return;
    }
    await executeDownload(fileId, mirror);
  };

  const handleSelectBugImage = async (file: File | null | undefined) => {
    if (!file) return;
    if (file.type.startsWith("image/")) {
      try {
        const { uploadFile, previewDataUrl } = await prepareBugImage(file);
        playUiSound("file_drop");
        setBugImageFile(uploadFile);
        setBugImagePreview(previewDataUrl);
        setBugAttachment(null);
      } catch {
        playUiSound("error_alert");
        showToast("ไม่สามารถอ่านไฟล์รูปภาพนี้ได้");
      }
      return;
    }

    // Also accept general files (logs, zip, txt, json, pdf up to 2 MB!)
    try {
      const att = await prepareChatAttachment(file);
      playUiSound("file_drop");
      setBugAttachment(att);
      setBugImageFile(null);
      setBugImagePreview(null);
    } catch (err) {
      playUiSound("error_alert");
      showToast(err instanceof Error ? err.message : "ขนาดไฟล์ต้องไม่เกิน 2 MB");
    }
  };

  const handleBugPaste = (e: React.ClipboardEvent) => {
    const items = e.clipboardData?.items;
    if (!items) return;
    for (const item of Array.from(items)) {
      if (item.kind === "file") {
        const f = item.getAsFile();
        if (f) {
          e.preventDefault();
          void handleSelectBugImage(f);
          break;
        }
      }
    }
  };

  const handleBugSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bugMessage.trim() && !bugImageFile && !bugAttachment) {
      playUiSound("error_alert");
      showToast("กรุณาแนบรูปภาพ/ไฟล์ หรือพิมพ์รายละเอียดปัญหาอย่างน้อย 1 อย่าง");
      return;
    }
    setSubmittingBug(true);
    try {
      const form = new FormData();
      if (bugMessage.trim()) form.append("message", bugMessage.trim());
      if (bugImageFile) form.append("image", bugImageFile);
      if (bugImagePreview) form.append("imagePreview", bugImagePreview);
      if (bugAttachment) form.append("attachment", JSON.stringify(bugAttachment));
      const activeGuest = guestIdentity || getOrCreateGuestIdentity();
      if (activeGuest?.guestId) form.append("guestId", activeGuest.guestId);

      const res = await fetch(`/api/bugs/${mod.slug}`, {
        method: "POST",
        body: form,
      });
      const data = await res.json();
      if (!res.ok) {
        playUiSound("error_alert");
        showToast(data.error || "ส่งรายงานไม่สำเร็จ");
        return;
      }
      playUiSound("comment_send");
      setBugs((prev) => [data.report, ...prev]);
      setBugMessage("");
      setBugImageFile(null);
      setBugImagePreview(null);
      setBugAttachment(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      showToast("ส่งรายงานปัญหาเรียบร้อยแล้ว");
    } catch {
      playUiSound("error_alert");
      showToast("เกิดข้อผิดพลาดในการส่งรายงาน");
    } finally {
      setSubmittingBug(false);
    }
  };

  const handleEditBugSave = async (bugId: string) => {
    const activeGuest = guestIdentity || getOrCreateGuestIdentity();
    const res = await fetch(`/api/bugs/${mod.slug}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: bugId,
        message: editBugMessage.trim(),
        guestId: activeGuest?.guestId,
      }),
    });
    const data = await res.json();
    if (!res.ok || !data.report) {
      playUiSound("error_alert");
      showToast(data.error || "แก้ไขรายงานไม่สำเร็จ");
      return;
    }
    playUiSound("edit_save");
    setBugs((prev) => prev.map((x) => (x.id === bugId ? data.report : x)));
    setEditingBugId(null);
    showToast("บันทึกการแก้ไขแล้ว");
  };

  const handleDeleteBug = async (bugId: string) => {
    const activeGuest = guestIdentity || getOrCreateGuestIdentity();
    const params = new URLSearchParams({ id: bugId });
    if (activeGuest?.guestId) params.set("guestId", activeGuest.guestId);
    const res = await fetch(`/api/bugs/${mod.slug}?${params.toString()}`, {
      method: "DELETE",
    });
    if (!res.ok) {
      playUiSound("error_alert");
      showToast("ลบรายการไม่สำเร็จ");
      return;
    }
    playUiSound("delete_item");
    setBugs((prev) => prev.filter((x) => x.id !== bugId));
    showToast("ลบรายการแจ้งปัญหาแล้ว");
  };

  const mainFiles = mod.files.filter((f) => !f.optional);
  const optionalFiles = mod.files.filter((f) => f.optional);
  const primaryFile = mainFiles[0] || mod.files[0];

  const tabs: { id: TabId; label: string; count?: number; icon: React.ReactNode }[] = [
    { id: "description", label: "คำอธิบาย", icon: <FileText className="w-3.5 h-3.5" /> },
    { id: "files", label: "ไฟล์", count: mainFiles.length, icon: <FileArchive className="w-3.5 h-3.5" /> },
    { id: "images", label: "รูปภาพ", count: mod.media.gallery.length, icon: <Images className="w-3.5 h-3.5" /> },
    { id: "bugs", label: "แจ้งบัค", count: bugs.length, icon: <Bug className="w-3.5 h-3.5" /> },
  ];

  return (
    <div className="relative z-10 w-full pb-16">
      {/* v3 SEAMLESS GAME HUB HEADER — artwork dissolves cleanly into global DarkVeil with zero horizontal cut */}
      <section className="relative w-full">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 -bottom-28 pointer-events-none overflow-hidden"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 48%, rgba(0,0,0,0.34) 76%, rgba(0,0,0,0) 100%)",
            maskImage:
              "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 48%, rgba(0,0,0,0.34) 76%, rgba(0,0,0,0) 100%)",
          }}
        >
          <Image
            src={mod.media.cover}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-42 blur-[4px] scale-105"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(5,6,11,0.68) 0%, rgba(5,6,11,0.32) 38%, rgba(5,6,11,0.66) 78%, rgba(5,6,11,0.18) 100%)",
            }}
          />
          <div className="absolute inset-0 slatted-light-beams opacity-55" />
        </div>

        <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 pt-24 sm:pt-28 pb-5 space-y-6">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Link
                href="/mods"
                className="pill-glass-cta inline-flex items-center gap-2 px-4 py-2 text-xs font-medium"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-[#69beff]" />
                <span>กลับคลังม็อด</span>
              </Link>
              <Link
                href="/"
                className="hidden sm:inline-flex items-center px-3.5 py-2 rounded-full text-xs text-[#a8adc7] hover:text-white bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.08] transition"
              >
                หน้าหลัก
              </Link>
            </div>

            <PulseHeart
              liked={liked}
              count={likes}
              onToggle={handleToggleLike}
              disabled={liking}
              size="md"
              label={liked ? "ถูกใจแล้ว" : "ถูกใจม็อดนี้"}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
            <div className="lg:col-span-7 space-y-3.5">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                {mod.modType === "thaifix" && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-bold bg-amber-400 text-black">
                    <Wrench className="w-3 h-3" /> ThaiFix
                  </span>
                )}
                {mod.series && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-medium bg-white/[0.09] text-white border border-white/15">
                    <Layers className="w-3 h-3 text-[#69beff]" />
                    {mod.series.name}
                    {mod.series.badgeLabel ? ` · ${mod.series.badgeLabel}` : ""}
                  </span>
                )}
                {mod.genres.map((g) => (
                  <span key={g} className="text-[#a8adc7]">
                    · {g}
                  </span>
                ))}
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] leading-[1.08]">
                <GradientText colors={["#ffffff", "#69beff", "#a78bfa", "#ffffff"]}>
                  {mod.gameTitle}
                </GradientText>
              </h1>
              <p className="text-sm sm:text-base font-medium">
                <ShinyText text={mod.thaiTitle} speed={4.6} />
              </p>

              {/* Clean metadata strip — elevated glowing version pill, zero redundant "แปลไทย 100%" */}
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 pt-1 text-xs text-[#a8adc7] tabular-nums">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-gradient-to-r from-[#0ea5e9]/90 via-[#2563eb]/85 to-[#7c3aed]/85 border border-sky-200/50 text-white font-extrabold tracking-wide text-[11.5px] leading-none shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_6px_20px_-4px_rgba(56,189,248,0.65)]">
                  <span className="translate-y-[0.5px]">{mod.specs.version}</span>
                </span>
                <span className="text-white/20">·</span>
                <span>{mod.specs.engine.split(" ")[0]}</span>
                <span className="text-white/20">·</span>
                <span>{mod.specs.fileSize}</span>
                <span className="text-white/20">·</span>
                <span className="text-[#69beff] font-medium">{mod.specs.aiModel.split("+")[0].trim()}</span>
                <span className="text-white/20">·</span>
                <FollowButton kind="mod" targetId={mod.slug} size="md" />
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              {mod.media.characterArt ? (
                <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-black/50 ring-1 ring-white/[0.16] shadow-[0_28px_70px_-20px_rgba(0,0,0,0.92)]">
                  <Image
                    src={mod.media.cover}
                    alt={mod.thaiTitle}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 520px"
                    className="object-cover opacity-55"
                  />
                  <HalftoneReveal
                    src={mod.media.characterArt}
                    alt={mod.gameTitle}
                    dotColor="#69beff"
                    className="absolute inset-0 w-full h-full z-10"
                  />
                </div>
              ) : (
                <div className="relative w-full aspect-[1300/372] lg:aspect-video rounded-2xl overflow-hidden bg-black ring-1 ring-white/[0.16] shadow-[0_28px_70px_-20px_rgba(0,0,0,0.92)]">
                  <Image
                    src={mod.media.cover}
                    alt={mod.thaiTitle}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 520px"
                    className="object-cover"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Elastic React Bits RubberSegment Tab Bar */}
          <RubberSegment
            ariaLabel="แท็บข้อมูลม็อด"
            value={activeTab}
            onChange={setActiveTab}
            size="md"
            options={tabs.map((t) => ({
              value: t.id,
              label: t.label,
              icon: <span className="hidden sm:inline-flex">{t.icon}</span>,
              badge: t.count,
            }))}
          />
        </div>
      </section>

      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 pt-5 space-y-6">

      {/* MOBILE / IPAD QUICK DOWNLOAD BAR (Shown ONLY on Description tab so it doesn't clutter Files/Images/Bugs!) */}
      {primaryFile && activeTab === "description" && (
        <div className="lg:hidden glass-panel rounded-2xl p-4 space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-[#94A3B8]">
              <span className="px-2 py-0.5 rounded-md font-bold bg-emerald-500/18 text-emerald-300 border border-emerald-400/35">
                ฟรี
              </span>
              <span>{mod.specs.version}</span>
              <span>•</span>
              <span>{mod.specs.fileSize}</span>
            </div>
            <div className="text-xs text-[#64748B]">
              ดาวน์โหลด{" "}
              <strong className="font-display text-sm text-white tabular-nums">
                {downloads.toLocaleString("en-US")}
              </strong>{" "}
              ครั้ง
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <StarBorder
              as="button"
              type="button"
              disabled={downloading}
              onClick={() => handleDownload(primaryFile.id, "primary")}
              color="#69beff"
              speed="4.2s"
              thickness={1.5}
              radiusClass="rounded-full"
              className="w-full cursor-pointer disabled:opacity-60"
              innerClassName="bg-gradient-to-b from-[#1385eb] to-[#0066c4] hover:from-[#1f93fa] hover:to-[#0070d1] text-white py-3 px-4 text-xs sm:text-sm font-bold gap-2 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>{downloading ? "กำลังเตรียมไฟล์..." : "ดาวน์โหลดฟรี"}</span>
            </StarBorder>

            {primaryFile.backupUrl ? (
              <button
                type="button"
                disabled={downloading}
                onClick={() => handleDownload(primaryFile.id, "backup")}
                className="w-full py-2.5 px-3 rounded-xl text-xs font-semibold bg-white/[0.05] hover:bg-white/[0.1] border border-white/12 text-white inline-flex items-center justify-center gap-2 transition cursor-pointer disabled:opacity-60"
              >
                <HostLogo host={primaryFile.backupHost || "Google Drive"} className="w-4 h-4 shrink-0" />
                <span>ลิงก์สำรอง ({primaryFile.backupHost || "Google Drive"})</span>
              </button>
            ) : null}
          </div>

          {(mainFiles.length > 1 || optionalFiles.length > 0) && (
            <button
              type="button"
              onClick={() => setActiveTab("files")}
              className="w-full py-1 text-[11px] font-semibold text-[#7DD3FC] hover:text-[#38BDF8] text-center cursor-pointer"
            >
              {mainFiles.length > 1
                ? `เลือกดาวน์โหลดไฟล์ทั้งหมด (${mainFiles.length} แบบ) →`
                : `ดูไฟล์ทั้งหมด / เช็คไฟล์ข้างใน (+${optionalFiles.length} ม็อดเสริมไม่บังคับ) →`}
            </button>
          )}
        </div>
      )}

      {/* MAIN 2-COLUMN BODY (Full 12-col width when viewing Showcase Gallery) */}
      <div className="grid lg:grid-cols-12 gap-5 sm:gap-6 items-start">
        {/* LEFT / FULL COLUMN */}
        <div
          className={`${
            activeTab === "images" ? "lg:col-span-12" : "lg:col-span-8"
          } space-y-5 sm:space-y-6 min-w-0`}
        >
          <AnimatePresence mode="wait" initial={false}>
            {activeTab === "description" && (
              <motion.div
                key="tab-description"
                initial={{ opacity: 0, y: 8, filter: "blur(5px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -6, filter: "blur(5px)" }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-6"
              >
                {/* Interactive Wheel-Only MorphSlider Gallery (18+ blurred if unverified) */}
                {mod.media.gallery.length > 0 && (
                  <MediaStage
                    images={mod.media.gallery}
                    censored={galleryCensored}
                    onRequestAgeVerify={() => {
                      setPendingAdultDownload(null);
                      setAgeModalOpen(true);
                    }}
                  />
                )}

                {/* Mod-Specific Description (Formal & Scannable) */}
                <article className="glass-panel rounded-2xl p-4 sm:p-6 space-y-5 sm:space-y-6">
                  <div className="space-y-2">
                    <h2 className="font-display text-base font-bold text-white">
                      รายละเอียดม็อดภาษาไทย {mod.gameTitle}
                    </h2>
                    <p className="text-sm text-[#CBD5E1] leading-relaxed">
                      {mod.overview}
                    </p>
                  </div>

                  <hr className="border-white/[0.07]" />

                  <div className="space-y-2.5">
                    <h2 className="font-display text-sm font-bold text-white">
                      ขอบเขตการแปลและฟีเจอร์
                    </h2>
                    <ul className="space-y-2 text-sm text-[#CBD5E1] list-disc pl-5 marker:text-[#38BDF8]">
                      {mod.features.map((feat, i) => (
                        <li key={i} className="leading-relaxed">
                          {feat}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <hr className="border-white/[0.07]" />

                  <div className="space-y-3">
                    <h2 className="font-display text-sm font-bold text-white">
                      วิธีติดตั้งม็อดไทย {mod.gameTitle}
                    </h2>
                    <ol className="space-y-2.5 text-sm text-[#CBD5E1] list-decimal pl-5 marker:text-[#7DD3FC] marker:font-semibold">
                      {mod.installSteps.map((step, idx) => (
                        <li key={idx} className="leading-relaxed">
                          {renderHighlightedPaths(step)}
                        </li>
                      ))}
                    </ol>

                    {installGuide && (
                      <InstallFolderPreview
                        gameTitle={mod.gameTitle}
                        engine={mod.specs.engine}
                        installPathExample={mod.installPathExample}
                        guide={installGuide}
                      />
                    )}

                    <p className="text-xs text-[#64748B] leading-relaxed">
                      <strong className="text-[#CBD5E1]">การถอนการติดตั้ง:</strong>{" "}
                      {renderHighlightedPaths(mod.uninstallNote)}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/[0.07] flex flex-wrap gap-x-6 gap-y-1.5 text-xs text-[#64748B]">
                    {mod.credits.map((c) => (
                      <div key={c.role}>
                        <span>{c.role}: </span>
                        <strong className="text-white">{c.name}</strong>
                      </div>
                    ))}
                  </div>
                </article>

                {/* React Bits <SourceStack /> — Reference & Verification Sources for EVERY Game */}
                {(() => {
                  const stackItems: SourceStackItem[] = [];
                  const steamStore = mod.stores.find((s) =>
                    s.platform.toLowerCase().includes("steam")
                  );
                  if (steamStore) {
                    stackItems.push({
                      id: "steam",
                      label: "Steam Store",
                      sublabel: mod.gameTitle,
                      href: steamStore.url,
                      badge: "Official",
                      accent: "#66c0f4",
                    });
                  }
                  if (mod.nexusModUrl) {
                    stackItems.push({
                      id: "nexus",
                      label: "Nexus Mods",
                      sublabel: "หน้าม็อดต้นฉบับ (กดค้างยืนยัน)",
                      href: mod.nexusModUrl,
                      badge: "Hold",
                      accent: "#f59e0b",
                      isNexus: true,
                    });
                  }
                  if (primaryFile?.primaryHost) {
                    stackItems.push({
                      id: "primary-host",
                      label: primaryFile.primaryHost,
                      sublabel: primaryFile.fileName,
                      badge: "Primary",
                      accent: "#34d399",
                    });
                  }
                  if (primaryFile?.backupHost) {
                    stackItems.push({
                      id: "backup-host",
                      label: primaryFile.backupHost,
                      sublabel: "ลิงก์สำรอง",
                      badge: "Mirror",
                      accent: "#818cf8",
                    });
                  }
                  stackItems.push({
                    id: "font-credit",
                    label: mod.specs.fontUsed.split("(")[0].trim(),
                    sublabel: `เอนจิน ${mod.specs.engine.split("(")[0].trim()}`,
                    badge: "Font",
                    accent: "#f472b6",
                  });
                  stackItems.push({
                    id: "ai-credit",
                    label: mod.specs.aiModel.split("+")[0].trim(),
                    sublabel: "ผู้จัดทำ MaTaReaL",
                    badge: "QA v3",
                    accent: "#69beff",
                  });
                  return <SourceStack items={stackItems} />;
                })()}

                {/* Live Steam Data + Multi-Platform Stores + PC Specs */}
                <SteamStorePanel stores={mod.stores} steamData={steamData} />

                {/* Related Games in the Same Series / Set */}
                {mod.series && seriesMods.length > 1 && (
                  <section className="glass-panel rounded-2xl p-4 sm:p-5 space-y-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Layers className="w-4 h-4 text-[#7DD3FC]" />
                        <h2 className="font-display text-sm sm:text-base font-bold text-white">
                          เกมในซีรีส์เดียวกัน: {mod.series.name}
                        </h2>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#38BDF8]/18 text-[#BAE6FD] border border-[#38BDF8]/35">
                          {seriesMods.length} เกม
                        </span>
                      </div>
                      {mod.series.thaiName && (
                        <span className="text-xs text-[#64748B]">{mod.series.thaiName}</span>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                      {seriesMods.map((item) => {
                        const isCurrent = item.slug === mod.slug;
                        return (
                          <Link
                            key={item.slug}
                            href={`/mods/${item.slug}`}
                            className={`rounded-xl p-2.5 border flex items-center gap-3 transition ${
                              isCurrent
                                ? "bg-[#38BDF8]/18 border-[#38BDF8]/55 pointer-events-none"
                                : "bg-white/[0.03] hover:bg-white/[0.08] border-white/[0.08] hover:border-[#38BDF8]/40"
                            }`}
                          >
                            <div className="relative w-16 aspect-video rounded-lg overflow-hidden bg-black shrink-0 border border-white/10">
                              <Image
                                src={item.media.cover}
                                alt={item.gameTitle}
                                fill
                                sizes="64px"
                                className="object-cover"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              {item.series?.badgeLabel && (
                                <div className="text-[10px] font-bold text-[#BAE6FD]">
                                  {item.series.badgeLabel}
                                  {isCurrent ? " • กำลังดูอยู่" : ""}
                                </div>
                              )}
                              <div className="text-xs font-semibold text-white truncate">
                                {item.gameTitle.replace(`${mod.series?.name} - `, "")}
                              </div>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </section>
                )}

                {/* Related Thai Mods Internal Links */}
                {relatedMods.length > 0 && (
                  <section className="glass-panel rounded-2xl p-4 sm:p-5 space-y-3">
                    <h2 className="font-display text-sm sm:text-base font-bold text-white">
                      ม็อดภาษาไทยอื่นๆ ที่น่าสนใจ
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {relatedMods.map((item) => (
                        <Link
                          key={item.slug}
                          href={`/mods/${item.slug}`}
                          className="rounded-xl p-2.5 border bg-white/[0.03] hover:bg-white/[0.07] border-white/[0.08] hover:border-[#38BDF8]/40 flex items-center gap-3 transition"
                        >
                          <div className="relative w-20 aspect-video rounded-lg overflow-hidden bg-black shrink-0 border border-white/10">
                            <Image
                              src={item.media.cover}
                              alt={`${item.gameTitle} ม็อดภาษาไทย`}
                              fill
                              sizes="80px"
                              className="object-cover"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="text-xs font-semibold text-white truncate">
                              {item.gameTitle} ม็อดไทย
                            </div>
                            <div className="text-[11px] text-[#94A3B8] truncate">
                              {item.specs.translatedLines} · {item.specs.supportedGamePlatform}
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </section>
                )}
              </motion.div>
            )}

            {activeTab === "files" && (
              <motion.div
                key="tab-files"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="space-y-4"
              >
                {(() => {
                  const renderMainFileCard = (file: (typeof mainFiles)[number]) => {
                    const archiveEntries = ARCHIVE_TREES[file.id] || [];
                    return (
                      <div key={file.id} className="glass-panel rounded-2xl p-5 sm:p-6 flex flex-col gap-4 h-full">
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <h2 className="font-display text-base font-bold text-white">
                                {file.fileName}
                              </h2>
                              <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-[#38BDF8]/18 text-[#7DD3FC] border border-[#38BDF8]/30">
                                {file.label}
                              </span>
                            </div>
                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#64748B]">
                              <span>{file.version}</span>
                              <span>•</span>
                              <span>{file.size}</span>
                              <span>•</span>
                              <span>{file.uploadedAt}</span>
                              {archiveEntries.length > 0 && (
                                <>
                                  <span>•</span>
                                  <span>{archiveEntries.length} ไฟล์ข้างใน</span>
                                </>
                              )}
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              disabled={downloading}
                              onClick={() => handleDownload(file.id, "primary")}
                              className="btn-pink-primary px-4 py-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-2 cursor-pointer disabled:opacity-60"
                            >
                              <HostLogo host={file.primaryHost} className="w-4 h-4 shrink-0" />
                              <span>{file.primaryHost}</span>
                            </button>
                            {file.backupUrl && (
                              <button
                                type="button"
                                disabled={downloading}
                                onClick={() => handleDownload(file.id, "backup")}
                                className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-white/[0.05] hover:bg-white/[0.1] border border-white/12 text-white inline-flex items-center gap-2 transition cursor-pointer"
                              >
                                <HostLogo host={file.backupHost || "Google Drive"} className="w-4 h-4 shrink-0" />
                                <span>{file.backupHost || "Google Drive"}</span>
                              </button>
                            )}
                            {archiveEntries.length > 0 && (
                              <button
                                type="button"
                                onClick={() => setPreviewFile(file)}
                                className="px-3.5 py-2.5 rounded-xl text-xs font-semibold bg-white/[0.04] hover:bg-[#38BDF8]/18 border border-white/12 hover:border-[#38BDF8]/45 text-[#e4deeb] hover:text-white inline-flex items-center gap-1.5 transition cursor-pointer"
                              >
                                <FolderTree className="w-3.5 h-3.5 text-[#7DD3FC] shrink-0" />
                                <span>ดูไฟล์ข้างใน</span>
                              </button>
                            )}
                          </div>
                        </div>

                        <div className="rounded-xl p-4 bg-white/[0.03] border border-white/[0.07] space-y-2 text-xs leading-relaxed flex-1">
                          <p className="text-[#d4ced9]">{renderHighlightedPaths(file.installNote)}</p>
                          {file.knownNotice && (
                            <p className="text-amber-300/90 flex items-start gap-2">
                              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                              <span>{file.knownNotice}</span>
                            </p>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#64748B] font-mono mt-auto pt-1">
                          <span className="truncate">SHA-256: {file.sha256}</span>
                          <button
                            type="button"
                            onClick={() =>
                              handleCopy(file.sha256, `sha-${file.id}`, "คัดลอก SHA-256 แล้ว")
                            }
                            className="font-sans font-semibold text-[#7DD3FC] hover:text-[#38BDF8] cursor-pointer"
                          >
                            {copiedKey === `sha-${file.id}` ? "คัดลอกแล้ว" : "คัดลอก"}
                          </button>
                        </div>
                      </div>
                    );
                  };

                  const hasGroups = mainFiles.some((f) => Boolean(f.group));
                  if (!hasGroups) {
                    return (
                      <div
                        className={
                          mainFiles.length >= 2
                            ? "grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch"
                            : "space-y-4"
                        }
                      >
                        {mainFiles.map(renderMainFileCard)}
                      </div>
                    );
                  }

                  const groupOrder: string[] = [];
                  const grouped = new Map<string, typeof mainFiles>();
                  for (const f of mainFiles) {
                    const key = f.group || "ไฟล์ม็อดหลัก";
                    if (!grouped.has(key)) {
                      grouped.set(key, []);
                      groupOrder.push(key);
                    }
                    grouped.get(key)!.push(f);
                  }

                  return (
                    <div className="space-y-5">
                      {groupOrder.map((gName) => {
                        const list = grouped.get(gName) || [];
                        return (
                          <div key={gName} className="space-y-3">
                            <div className="flex items-center gap-2 text-xs font-bold text-[#bae6fd]">
                              <span className="h-2 w-2 rounded-full bg-[#38BDF8]" />
                              <span>{gName}</span>
                              <span className="text-white/40 font-normal">({list.length} เวอร์ชัน)</span>
                            </div>
                            <div
                              className={
                                list.length >= 2
                                  ? "grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch"
                                  : "space-y-4"
                              }
                            >
                              {list.map(renderMainFileCard)}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  );
                })()}

                {/* OPTIONAL ADD-ON MODS (Collapsed by default with clear "ม็อดเสริม — ไม่ต้องลงก็ได้" notice) */}
                {optionalFiles.length > 0 && (
                  <div className="glass-panel rounded-2xl border border-dashed border-amber-400/30 overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setOptionalFilesOpen((v) => !v)}
                      aria-expanded={optionalFilesOpen}
                      className="w-full px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-white/[0.03] transition cursor-pointer"
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-500/15 text-amber-300 border border-amber-400/35">
                            <Puzzle className="w-3 h-3" />
                            ม็อดเสริม • ไม่ต้องลงก็ได้
                          </span>
                          <span className="font-display text-sm font-bold text-white">
                            ม็อดเสริมเพิ่มเติม ({optionalFiles.length} ไฟล์)
                          </span>
                        </div>
                        <p className="text-[11px] text-[#94A3B8]">
                          แยกจากม็อดภาษาไทยหลัก — หากต้องการเล่นแค่ภาษาไทย ไม่จำเป็นต้องดาวน์โหลดส่วนนี้
                        </p>
                      </div>

                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.05] border border-white/10 text-[11px] font-semibold text-[#CBD5E1] shrink-0">
                        <span>{optionalFilesOpen ? "ย่อ" : "ขยายดู"}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            optionalFilesOpen ? "rotate-180 text-amber-300" : ""
                          }`}
                        />
                      </div>
                    </button>

                    <AnimatePresence initial={false}>
                      {optionalFilesOpen && (
                        <motion.div
                          key="optional-files-body"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2, ease: "easeOut" }}
                          className="overflow-hidden border-t border-white/[0.07]"
                        >
                          <div className="p-4 sm:p-5 space-y-4 bg-black/20">
                            {optionalFiles.map((file) => {
                              const archiveEntries = ARCHIVE_TREES[file.id] || [];
                              return (
                                <div
                                  key={file.id}
                                  className="rounded-xl p-4 sm:p-5 bg-white/[0.025] border border-white/[0.09] space-y-3.5"
                                >
                                  <div className="flex flex-wrap items-start justify-between gap-3">
                                    <div className="space-y-1">
                                      <div className="flex flex-wrap items-center gap-2">
                                        <h3 className="font-display text-sm sm:text-base font-bold text-white">
                                          {file.fileName}
                                        </h3>
                                        <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-500/15 text-amber-300 border border-amber-400/30">
                                          {file.label}
                                        </span>
                                      </div>
                                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#64748B]">
                                        <span>{file.version}</span>
                                        <span>•</span>
                                        <span>{file.size}</span>
                                        <span>•</span>
                                        <span>{file.uploadedAt}</span>
                                        {archiveEntries.length > 0 && (
                                          <>
                                            <span>•</span>
                                            <span>{archiveEntries.length} ไฟล์ข้างใน</span>
                                          </>
                                        )}
                                      </div>
                                    </div>

                                    <div className="flex flex-wrap items-center gap-2">
                                      <button
                                        type="button"
                                        disabled={downloading}
                                        onClick={() => handleDownload(file.id, "primary")}
                                        className="px-4 py-2 rounded-xl text-xs font-bold bg-white/[0.1] hover:bg-white/[0.18] border border-white/18 text-white inline-flex items-center gap-2 transition cursor-pointer disabled:opacity-60"
                                      >
                                        <HostLogo host={file.primaryHost} className="w-4 h-4 shrink-0" />
                                        <span>{file.primaryHost}</span>
                                      </button>
                                      {file.backupUrl && (
                                        <button
                                          type="button"
                                          disabled={downloading}
                                          onClick={() => handleDownload(file.id, "backup")}
                                          className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-white/[0.04] hover:bg-white/[0.1] border border-white/12 text-[#d8d2de] hover:text-white inline-flex items-center gap-2 transition cursor-pointer"
                                        >
                                          <HostLogo host={file.backupHost || "Google Drive"} className="w-4 h-4 shrink-0" />
                                          <span>{file.backupHost || "Google Drive"}</span>
                                        </button>
                                      )}
                                      {archiveEntries.length > 0 && (
                                        <button
                                          type="button"
                                          onClick={() => setPreviewFile(file)}
                                          className="px-3 py-2 rounded-xl text-xs font-semibold bg-white/[0.04] hover:bg-white/[0.1] border border-white/12 text-[#d8d2de] hover:text-white inline-flex items-center gap-1.5 transition cursor-pointer"
                                        >
                                          <FolderTree className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                                          <span>ดูไฟล์ข้างใน</span>
                                        </button>
                                      )}
                                    </div>
                                  </div>

                                  <div className="rounded-xl p-3.5 bg-black/30 border border-white/[0.06] text-xs leading-relaxed text-[#CBD5E1]">
                                    {file.installNote}
                                  </div>

                                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#64748B] font-mono">
                                    <span className="truncate">SHA-256: {file.sha256}</span>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        handleCopy(file.sha256, `sha-${file.id}`, "คัดลอก SHA-256 แล้ว")
                                      }
                                      className="font-sans font-semibold text-amber-300 hover:text-amber-200 cursor-pointer"
                                    >
                                      {copiedKey === `sha-${file.id}` ? "คัดลอกแล้ว" : "คัดลอก"}
                                    </button>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )}
              </motion.div>
            )}

            {activeTab === "images" && (
              <motion.div
                key="tab-images"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
              >
                <MediaStage
                  images={mod.media.gallery}
                  variant="showcase"
                  censored={galleryCensored}
                  onRequestAgeVerify={() => {
                    setPendingAdultDownload(null);
                    setAgeModalOpen(true);
                  }}
                />
              </motion.div>
            )}

            {activeTab === "bugs" && (
              <motion.div
                key="tab-bugs"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="space-y-6"
              >
                {/* ULTRA-SIMPLE BUG FORM: Image + Optional Message Only */}
                <form
                  onSubmit={handleBugSubmit}
                  onPaste={handleBugPaste}
                  className="glass-panel rounded-2xl p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h2 className="font-display text-base font-bold text-white">
                        แจ้งปัญหา / บัค
                      </h2>
                      {googleUser ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/12 text-[11px] text-[#e2e8f0]">
                          {(userProfile.customAvatar || googleUser.picture) && (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={userProfile.customAvatar || googleUser.picture}
                              alt=""
                              className="w-4 h-4 rounded-full object-cover"
                            />
                          )}
                          <span className="font-semibold text-white">
                            {userProfile.displayName || googleUser.name}
                          </span>
                          <span className="text-[10px] text-[#7dd3fc]">· บัญชีจริง</span>
                        </span>
                      ) : guestIdentity ? (
                        <span
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-medium"
                          style={{
                            backgroundColor: `${guestIdentity.color}18`,
                            borderColor: `${guestIdentity.color}45`,
                            color: guestIdentity.color,
                          }}
                          title="ชื่อสุ่มประจำเครื่องของคุณ (ล็อกอิน Google เพื่อใช้ชื่อบัญชีจริง)"
                        >
                          <span aria-hidden="true">{guestIdentity.emoji}</span>
                          <span>{guestIdentity.name}</span>
                        </span>
                      ) : null}
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        window.dispatchEvent(
                          new CustomEvent("matareal-open-chat", {
                            detail: { modSlug: mod.slug },
                          })
                        )
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold bg-[#0070d1]/20 hover:bg-[#0070d1]/35 border border-[#69beff]/40 text-[#bae6fd] hover:text-white transition cursor-pointer active:scale-95"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#69beff] shrink-0" />
                      <span>แชทติดต่อผู้พัฒนาโดยตรง</span>
                    </button>
                  </div>

                  {/* Universal Image & File Picker / Drag-and-Drop / Ctrl+V Zone */}
                  <div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*,.zip,.7z,.rar,.txt,.log,.json,.csv,.pdf,.ini,.cfg"
                      onChange={(e) => void handleSelectBugImage(e.target.files?.[0])}
                      className="hidden"
                    />

                    {bugImagePreview ? (
                      <div className="relative rounded-xl overflow-hidden border border-white/15 bg-black/50">
                        <img
                          src={bugImagePreview}
                          alt="ภาพที่แนบ"
                          className="max-h-64 w-full object-contain"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            setBugImageFile(null);
                            setBugImagePreview(null);
                            if (fileInputRef.current) fileInputRef.current.value = "";
                          }}
                          aria-label="ลบภาพ"
                          className="absolute bottom-2.5 right-2.5 px-3 py-1 rounded-full bg-black/80 hover:bg-rose-600 text-xs font-semibold text-white transition cursor-pointer"
                        >
                          ลบภาพ
                        </button>
                      </div>
                    ) : bugAttachment ? (
                      <div className="flex items-center justify-between gap-3 rounded-xl border border-sky-400/35 bg-sky-500/10 px-4 py-3">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <Paperclip className="w-4 h-4 text-sky-300 shrink-0" />
                          <span className="text-xs font-semibold text-white truncate">
                            {bugAttachment.name}
                          </span>
                          <span className="text-[11px] font-mono text-white/55 shrink-0">
                            {formatFileSize(bugAttachment.size)}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setBugAttachment(null);
                            if (fileInputRef.current) fileInputRef.current.value = "";
                          }}
                          className="px-2.5 py-1 rounded-full bg-black/55 hover:bg-rose-500/70 text-[11px] font-semibold text-rose-200 hover:text-white transition cursor-pointer"
                        >
                          ลบ
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        onDragOver={(e) => {
                          e.preventDefault();
                          setBugDragOver(true);
                        }}
                        onDragLeave={() => setBugDragOver(false)}
                        onDrop={(e) => {
                          e.preventDefault();
                          setBugDragOver(false);
                          void handleSelectBugImage(e.dataTransfer.files?.[0]);
                        }}
                        className={`w-full py-7 px-4 rounded-xl border border-dashed transition flex flex-col items-center justify-center gap-2 text-xs text-[#94A3B8] cursor-pointer ${
                          bugDragOver
                            ? "border-sky-400 bg-sky-500/12 ring-2 ring-sky-400/35"
                            : "border-white/20 hover:border-[#38BDF8]/60 bg-white/[0.02] hover:bg-white/[0.04]"
                        }`}
                      >
                        <ImagePlus className="w-6 h-6 text-[#7DD3FC]" />
                        <span className="font-medium text-white">
                          แนบรูปภาพหรือไฟล์ (คลิกเลือก ลากวาง หรือกด Ctrl+V)
                        </span>
                        <span className="text-[11px] text-[#64748B]">
                          รองรับภาพหน้าจอ, ไฟล์ crash log (.txt/.log/.zip ไม่เกิน 2 MB) ส่งเฉพาะไฟล์ก็ได้
                        </span>
                      </button>
                    )}
                  </div>

                  {/* Next-Gen SmartPromptBar (VoicePill + GhostComplete + MentionDeck + FoldSend/SlingButton) */}
                  <SmartPromptBar
                    value={bugMessage}
                    onChange={setBugMessage}
                    onSubmit={() => {
                      const fakeEvent = { preventDefault: () => {} } as React.FormEvent;
                      void handleBugSubmit(fakeEvent);
                    }}
                    placeholder="รายละเอียดปัญหา (ไม่บังคับ) — พิมพ์ @ เพื่ออ้างอิงไฟล์หรือฉาก, กดไมค์เพื่อพูดไทย..."
                    submitLabel={submittingBug ? "กำลังส่ง..." : "ส่งแจ้งบัค"}
                    submitting={submittingBug}
                    showSubmitButton={!bugImageFile && !bugAttachment}
                    mentions={[
                      { id: "self", label: mod.gameTitle, subtitle: mod.specs.version },
                      ...mod.files.slice(0, 4).map((f) => ({
                        id: f.id,
                        label: f.fileName,
                        subtitle: f.version,
                      })),
                      ...MODS.slice(0, 6).map((m) => ({
                        id: m.slug,
                        label: m.gameTitle,
                        subtitle: "ม็อดไทย",
                      })),
                    ]}
                  />

                  {(bugImageFile || bugAttachment) && (
                    <button
                      type="submit"
                      disabled={submittingBug}
                      className="btn-pink-primary px-6 py-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-2 cursor-pointer disabled:opacity-60"
                    >
                      <Send className="w-3.5 h-3.5" />
                      {submittingBug ? "กำลังส่ง..." : "ส่งแจ้งบัคพร้อมไฟล์แนบ"}
                    </button>
                  )}
                </form>

                {/* Bug Reports List */}
                <div className="space-y-3">
                  <div className="text-xs font-semibold text-[#94A3B8]">
                    รายการที่แจ้ง ({bugs.length})
                  </div>

                  {bugs.length === 0 ? (
                    <div className="glass-panel rounded-2xl p-6 text-center text-xs text-[#64748B]">
                      ยังไม่มีรายการแจ้งปัญหา
                    </div>
                  ) : (
                    bugs.map((bug) => (
                      <div
                        key={bug.id}
                        className="glass-panel rounded-2xl p-4 space-y-3"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono px-2 py-0.5 rounded bg-white/[0.06] text-[#CBD5E1]">
                              {bug.id}
                            </span>
                            <span className="px-2 py-0.5 rounded-full font-semibold bg-[#38BDF8]/15 text-[#7DD3FC] border border-[#38BDF8]/30">
                              {bug.status}
                            </span>
                            {bug.reporterName && (
                              bug.reporterIsGuest || (!bug.reporterUserId && bug.reporterGuestEmoji) ? (
                                <span
                                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border font-medium"
                                  style={{
                                    backgroundColor: `${bug.reporterGuestColor || "#38bdf8"}18`,
                                    borderColor: `${bug.reporterGuestColor || "#38bdf8"}42`,
                                    color: bug.reporterGuestColor || "#7dd3fc",
                                  }}
                                >
                                  <span aria-hidden="true">{bug.reporterGuestEmoji || "🦫"}</span>
                                  <span>{bug.reporterName}</span>
                                </span>
                              ) : (
                                <span className="px-2 py-0.5 rounded-full bg-white/[0.05] border border-white/10 text-[#dce4f7]">
                                  <UserProfileCardTrigger
                                    userId={bug.reporterUserId}
                                    fallbackName={bug.reporterName}
                                    fallbackAvatar={bug.reporterAvatar}
                                  />
                                </span>
                              )
                            )}
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-[#64748B]">
                              {bug.createdAt}
                              {bug.editedAt ? " · แก้ไขแล้ว" : ""}
                            </span>
                            {bug.canEdit && (
                              <button
                                type="button"
                                onClick={() => {
                                  if (editingBugId === bug.id) {
                                    setEditingBugId(null);
                                  } else {
                                    setEditingBugId(bug.id);
                                    setEditBugMessage(bug.message);
                                  }
                                }}
                                title="แก้ไขรายงานปัญหา"
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/[0.06] hover:bg-sky-500/20 border border-white/10 text-[10.5px] text-white/75 hover:text-sky-200 transition cursor-pointer"
                              >
                                <Pencil className="w-3 h-3" />
                                <span>แก้ไข</span>
                              </button>
                            )}
                            {bug.canDelete && !isAdmin && (
                              <button
                                type="button"
                                data-sfx-mute="true"
                                onClick={() => void handleDeleteBug(bug.id)}
                                title="ลบรายงานปัญหา"
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/[0.06] hover:bg-rose-500/20 border border-white/10 text-[10.5px] text-white/75 hover:text-rose-200 transition cursor-pointer"
                              >
                                <Trash2 className="w-3 h-3" />
                                <span>ลบ</span>
                              </button>
                            )}
                          </div>
                        </div>

                        {editingBugId === bug.id ? (
                          <div className="space-y-2 rounded-xl border border-sky-400/35 bg-black/45 p-3">
                            <textarea
                              rows={3}
                              value={editBugMessage}
                              onChange={(e) => setEditBugMessage(e.target.value)}
                              maxLength={1200}
                              className="w-full rounded-lg border border-white/15 bg-black/40 px-3 py-2 text-xs sm:text-sm text-white outline-none focus:border-sky-400/60"
                            />
                            <div className="flex items-center justify-end gap-2">
                              <button
                                type="button"
                                onClick={() => setEditingBugId(null)}
                                className="px-3 py-1 rounded-full bg-white/[0.07] text-xs font-semibold text-white/75 cursor-pointer"
                              >
                                ยกเลิก
                              </button>
                              <button
                                type="button"
                                onClick={() => void handleEditBugSave(bug.id)}
                                className="px-3.5 py-1 rounded-full bg-sky-500 hover:bg-sky-400 text-[#03101e] text-xs font-bold cursor-pointer"
                              >
                                บันทึก
                              </button>
                            </div>
                          </div>
                        ) : (
                          bug.message && (
                            <p className="text-xs sm:text-sm text-[#e3dee8] leading-relaxed whitespace-pre-wrap">
                              {bug.message}
                            </p>
                          )
                        )}

                        {bug.imagePreview && (
                          <button
                            type="button"
                            onClick={() => setBugZoomImg(bug.imagePreview || null)}
                            className="block rounded-xl overflow-hidden border border-white/10 hover:border-[#38BDF8]/50 transition cursor-pointer"
                          >
                            <img
                              src={bug.imagePreview}
                              alt={`ภาพประกอบ ${bug.id}`}
                              className="max-h-52 w-auto object-contain bg-black"
                            />
                          </button>
                        )}

                        {bug.attachment && bug.attachment.kind === "file" && (
                          <a
                            href={bug.attachment.dataUrl}
                            download={bug.attachment.name}
                            data-sfx="download_start"
                            className="inline-flex items-center gap-2 rounded-xl border border-sky-400/30 bg-sky-500/10 hover:bg-sky-500/18 px-3 py-1.5 text-xs text-white transition"
                          >
                            <FileText className="w-3.5 h-3.5 text-sky-300 shrink-0" />
                            <span className="font-medium truncate max-w-[200px]">
                              {bug.attachment.name}
                            </span>
                            <span className="text-[10px] font-mono text-white/55">
                              {formatFileSize(bug.attachment.size)}
                            </span>
                            <Download className="w-3.5 h-3.5 text-sky-300 shrink-0" />
                          </a>
                        )}

                        {isAdmin && (
                          <div className="pt-2.5 border-t border-amber-300/20 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                            <div className="flex flex-wrap items-center gap-1.5">
                              {(["รับเรื่องแล้ว", "กำลังแก้ไข", "แก้ไขแล้ว"] as const).map((st) => (
                                <button
                                  key={st}
                                  type="button"
                                  onClick={async () => {
                                    const res = await fetch(`/api/bugs/${mod.slug}`, {
                                      method: "PATCH",
                                      headers: { "Content-Type": "application/json" },
                                      body: JSON.stringify({ id: bug.id, status: st }),
                                    });
                                    if (res.ok) {
                                      setBugs((prev) =>
                                        prev.map((x) => (x.id === bug.id ? { ...x, status: st } : x))
                                      );
                                      showToast(`อัปเดตสถานะบัคเป็น "${st}"`);
                                    }
                                  }}
                                  className={`px-2.5 py-1 rounded-md font-semibold transition cursor-pointer ${
                                    bug.status === st
                                      ? "bg-emerald-600 text-white"
                                      : "bg-white/[0.06] hover:bg-white/[0.14] text-white/85"
                                  }`}
                                >
                                  {st}
                                </button>
                              ))}
                            </div>
                            <button
                              type="button"
                              onClick={async () => {
                                const res = await fetch(
                                  `/api/bugs/${mod.slug}?id=${encodeURIComponent(bug.id)}`,
                                  { method: "DELETE" }
                                );
                                if (res.ok) {
                                  setBugs((prev) => prev.filter((x) => x.id !== bug.id));
                                  showToast("ลบรายการบัคแล้ว");
                                }
                              }}
                              className="p-1.5 rounded-md bg-white/[0.06] hover:bg-rose-600 text-white/80 hover:text-white transition cursor-pointer"
                              aria-label="ลบบัค"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* RIGHT STICKY SIDEBAR (4 cols): Hidden on Images tab so gallery spans full 1260px showcase width */}
        {activeTab !== "images" && (
          <aside
            className={`lg:col-span-4 lg:sticky lg:top-20 ${
              activeTab === "description" ? "" : "hidden lg:block"
            }`}
          >
          <div className="glass-panel spot-card rounded-2xl p-5 space-y-5">
            {/* Desktop-only Download Counter + Primary Download Buttons (avoids repeating download CTA on Mobile!) */}
            <div className="hidden lg:block space-y-5">
              {/* Real Download Counter */}
              <div className="flex items-baseline justify-between">
                <span className="text-xs text-[#64748B]">ยอดดาวน์โหลด</span>
                <motion.div
                  key={downloads}
                  initial={{ scale: 1.08, color: "#7DD3FC" }}
                  animate={{ scale: 1, color: "#ffffff" }}
                  className="font-display text-2xl font-bold tabular-nums"
                >
                  {downloads.toLocaleString("en-US")}{" "}
                  <span className="text-xs font-normal text-[#64748B]">ครั้ง</span>
                </motion.div>
              </div>

              {/* Download Buttons (Upgraded with BorderGlow!) */}
              {primaryFile && (
                <div className="relative z-10 space-y-2">
                  <BorderGlow
                    as="button"
                    type="button"
                    disabled={downloading}
                    onClick={() => handleDownload(primaryFile.id, "primary")}
                    glowColor="#69beff"
                    secondaryColor="#a78bfa"
                    borderWidth={1.8}
                    alwaysVisible
                    className="w-full cursor-pointer disabled:opacity-60"
                    innerClassName="bg-gradient-to-r from-[#0e7ce8] via-[#1d7ef0] to-[#5b3ef5] hover:brightness-110 text-white py-3 px-4 text-sm font-bold gap-2 transition-all"
                  >
                    <Download className="w-4 h-4" />
                    <span>{downloading ? "กำลังเตรียมไฟล์..." : "ดาวน์โหลดฟรี"}</span>
                  </BorderGlow>

                  {primaryFile.backupUrl && (
                    <button
                      type="button"
                      disabled={downloading}
                      onClick={() => handleDownload(primaryFile.id, "backup")}
                      className="w-full py-2 px-3 rounded-xl text-xs font-semibold bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-[#CBD5E1] hover:text-white inline-flex items-center justify-center gap-2 transition cursor-pointer disabled:opacity-60"
                    >
                      <HostLogo host={primaryFile.backupHost || "Google Drive"} className="w-3.5 h-3.5 shrink-0" />
                      <span>ลิงก์สำรอง ({primaryFile.backupHost || "Google Drive"})</span>
                    </button>
                  )}

                  {mod.nexusModUrl ? (
                    <NexusConfirmLink
                      href={mod.nexusModUrl}
                      title={`${mod.gameTitle} — Nexus Mods`}
                      className="w-full py-2 px-3 rounded-xl text-xs font-semibold bg-[#F5A64B]/12 hover:bg-[#F5A64B]/22 border border-[#F5A64B]/35 text-[#F5A64B] hover:text-[#ffc278] justify-center gap-2 transition"
                    >
                      <NexusModsLogo className="w-3.5 h-3.5 shrink-0" />
                      <span>ไปหน้าม็อดบน Nexus Mods</span>
                      <ExternalLink className="w-3 h-3 opacity-80 shrink-0" />
                    </NexusConfirmLink>
                  ) : (
                    <button
                      type="button"
                      disabled
                      title="ม็อดเกมนี้ไม่สามารถเผยแพร่บน Nexus Mods ได้"
                      className="w-full py-2 px-3 rounded-xl text-xs font-semibold bg-white/[0.03] border border-white/[0.08] text-[#64748B] inline-flex items-center justify-center gap-2 opacity-65 cursor-not-allowed select-none"
                    >
                      <NexusModsLogo className="w-3.5 h-3.5 shrink-0 grayscale opacity-60" />
                      <span>ไม่สามารถลง Nexus ได้</span>
                    </button>
                  )}

                  {(mainFiles.length > 1 || optionalFiles.length > 0) && (
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab("files");
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="w-full py-1.5 text-[11px] font-semibold text-[#7DD3FC] hover:text-[#38BDF8] hover:underline transition cursor-pointer"
                    >
                      {mainFiles.length > 1
                        ? `เลือกดาวน์โหลดไฟล์ทั้งหมด (${mainFiles.length} แบบ) →`
                        : `ดูไฟล์ทั้งหมด / เช็คไฟล์ข้างใน (+${optionalFiles.length} ม็อดเสริม) →`}
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Mobile-only compact Nexus link above specs (no duplicate download buttons!) */}
            <div className="lg:hidden relative z-10">
              {mod.nexusModUrl ? (
                <NexusConfirmLink
                  href={mod.nexusModUrl}
                  title={`${mod.gameTitle} — Nexus Mods`}
                  className="w-full py-2 px-3 rounded-xl text-xs font-semibold bg-[#F5A64B]/12 hover:bg-[#F5A64B]/22 border border-[#F5A64B]/35 text-[#F5A64B] justify-center gap-2 transition"
                >
                  <NexusModsLogo className="w-3.5 h-3.5 shrink-0" />
                  <span>ไปหน้าม็อดบน Nexus Mods</span>
                  <ExternalLink className="w-3 h-3 opacity-80 shrink-0" />
                </NexusConfirmLink>
              ) : (
                <button
                  type="button"
                  disabled
                  title="ม็อดเกมนี้ไม่สามารถเผยแพร่บน Nexus Mods ได้"
                  className="w-full py-2 px-3 rounded-xl text-xs font-semibold bg-white/[0.03] border border-white/[0.08] text-[#64748B] inline-flex items-center justify-center gap-2 opacity-65 cursor-not-allowed select-none"
                >
                  <NexusModsLogo className="w-3.5 h-3.5 shrink-0 grayscale opacity-60" />
                  <span>ไม่สามารถลง Nexus ได้</span>
                </button>
              )}
            </div>

            {/* Formal Specs Table (Required fields with Real Brand Logos — Permanent Clean Multi-Line Standard) */}
            {(() => {
              const splitParen = (raw: string): { primary: string; detail: string | null } => {
                const m = raw.trim().match(/^(.+?)\s*\(([^)]+)\)$/);
                if (m) return { primary: m[1].trim(), detail: m[2].trim() };
                return { primary: raw.trim(), detail: null };
              };
              const splitAiModel = (raw: string): { primary: string; detail: string | null } => {
                const idx = raw.indexOf(" + ");
                if (idx !== -1) {
                  return {
                    primary: raw.slice(0, idx).trim(),
                    detail: `+ ${raw.slice(idx + 3).trim()}`,
                  };
                }
                return splitParen(raw);
              };
              const aiSpec = splitAiModel(mod.specs.aiModel);
              const engineSpec = splitParen(mod.specs.engine);
              const fontSpec = splitParen(mod.specs.fontUsed);
              const sizeParts = mod.specs.fileSize.includes(" / ")
                ? mod.specs.fileSize.split(" / ").map((s) => s.trim())
                : null;

              return (
                <dl className="relative z-10 pt-3 lg:pt-4 border-t border-white/[0.08] divide-y divide-white/[0.06] text-xs">
                  <div className="py-2.5 flex items-baseline justify-between gap-4">
                    <dt className="text-[#64748B] shrink-0 whitespace-nowrap">เวอร์ชัน</dt>
                    <dd className="text-right font-semibold text-white whitespace-nowrap">
                      {mod.specs.version}
                    </dd>
                  </div>

                  <div className="py-2.5 flex items-start justify-between gap-4">
                    <dt className="text-[#64748B] shrink-0 whitespace-nowrap pt-[1px]">AI Model</dt>
                    <dd className="min-w-0 flex flex-col items-end text-right leading-snug">
                      <span className="font-semibold text-[#7DD3FC] [text-wrap:balance]">
                        <span className="inline-flex items-center align-[-2px] mr-1.5 shrink-0 empty:hidden">
                          <AiModelLogos model={mod.specs.aiModel} className="w-3.5 h-3.5" />
                        </span>
                        {aiSpec.primary}
                      </span>
                      {aiSpec.detail && (
                        <span className="mt-0.5 text-[11px] font-medium text-[#BAE6FD]/80 [text-wrap:balance]">
                          {aiSpec.detail}
                        </span>
                      )}
                    </dd>
                  </div>

                  <div className="py-2.5 flex items-start justify-between gap-4">
                    <dt className="text-[#64748B] shrink-0 whitespace-nowrap pt-[1px]">ข้อความที่แปล</dt>
                    <dd className="min-w-0 text-right font-semibold text-white leading-snug [text-wrap:balance]">
                      {mod.specs.translatedLines}
                    </dd>
                  </div>

                  <div className="py-2.5 flex items-start justify-between gap-4">
                    <dt className="text-[#64748B] shrink-0 whitespace-nowrap pt-[1px]">ฟอนต์ที่ใช้</dt>
                    <dd className="min-w-0 flex flex-col items-end text-right leading-snug">
                      <span className="font-semibold text-white [text-wrap:balance]">
                        {fontSpec.primary}
                      </span>
                      {fontSpec.detail && (
                        <span className="mt-0.5 text-[11px] font-medium text-[#9e95a9] [text-wrap:balance]">
                          {fontSpec.detail}
                        </span>
                      )}
                    </dd>
                  </div>

                  <div className="py-2.5 flex items-start justify-between gap-4">
                    <dt className="text-[#64748B] shrink-0 whitespace-nowrap pt-[1px]">เอนจิน</dt>
                    <dd className="min-w-0 flex flex-col items-end text-right leading-snug">
                      <span className="font-semibold text-white [text-wrap:balance]">
                        <span className="inline-flex items-center align-[-2px] mr-1.5 shrink-0 empty:hidden">
                          <EngineLogo engine={mod.specs.engine} className="w-3.5 h-3.5" />
                        </span>
                        {engineSpec.primary}
                      </span>
                      {engineSpec.detail && (
                        <span className="mt-0.5 text-[11px] font-medium text-[#9e95a9] [text-wrap:balance]">
                          {engineSpec.detail}
                        </span>
                      )}
                    </dd>
                  </div>

                  <div className="py-2.5 flex items-start justify-between gap-4">
                    <dt className="text-[#64748B] shrink-0 whitespace-nowrap pt-[1px]">ขนาดไฟล์</dt>
                    <dd className="min-w-0 flex flex-col items-end text-right leading-snug">
                      {sizeParts ? (
                        sizeParts.map((part, i) => (
                          <span
                            key={part}
                            className={
                              i === 0
                                ? "font-semibold text-white whitespace-nowrap"
                                : "mt-0.5 text-[11px] font-medium text-[#c5becd] whitespace-nowrap"
                            }
                          >
                            {part}
                          </span>
                        ))
                      ) : (
                        <span className="font-semibold text-white whitespace-nowrap">
                          {mod.specs.fileSize}
                        </span>
                      )}
                    </dd>
                  </div>

                  <div className="py-2.5 flex items-baseline justify-between gap-4">
                    <dt className="text-[#64748B] shrink-0 whitespace-nowrap">อัปเดตล่าสุด</dt>
                    <dd className="text-right font-semibold text-white whitespace-nowrap">
                      {mod.specs.updatedAt}
                    </dd>
                  </div>
                </dl>
              );
            })()}

            {/* Interactive Mod Composition Breakdown (Official React Bits ContextMeter) */}
            {(() => {
              const numMatch = mod.specs.translatedLines.match(/[\d,]+/);
              const parsedLines = numMatch ? parseInt(numMatch[0].replace(/,/g, ""), 10) : 0;
              const coverage = Math.min(100, Math.max(1, mod.specs.coveragePercent || 100));
              const hasLineCount = Number.isFinite(parsedLines) && parsedLines >= 100;
              const isThaiFix = mod.modType === "thaifix";

              let meterItems: ContextItem[];
              let meterLimit: number;
              let unitLabel: string;

              if (hasLineCount) {
                meterLimit = Math.max(parsedLines, Math.round(parsedLines / (coverage / 100)));
                unitLabel = "ข้อความ";
                if (isThaiFix) {
                  const p1 = Math.round(parsedLines * 0.56);
                  const p2 = Math.round(parsedLines * 0.28);
                  const p3 = Math.max(1, parsedLines - p1 - p2);
                  meterItems = [
                    { label: "แก้สระลอย & วรรณยุกต์", tokens: p1, color: "#69beff" },
                    { label: "แพตช์ฟอนต์ & PUA", tokens: p2, color: "#a78bfa" },
                    { label: "UI & ข้อความระบบ", tokens: p3, color: "#34d399" },
                  ];
                } else {
                  const p1 = Math.round(parsedLines * 0.46);
                  const p2 = Math.round(parsedLines * 0.24);
                  const p3 = Math.round(parsedLines * 0.18);
                  const p4 = Math.max(1, parsedLines - p1 - p2 - p3);
                  meterItems = [
                    { label: "เนื้อเรื่อง & บทสนทนา", tokens: p1, color: "#69beff" },
                    { label: "เมนู & UI ระบบ", tokens: p2, color: "#a78bfa" },
                    { label: "ไอเท็ม & คู่มือ", tokens: p3, color: "#34d399" },
                    { label: "ฟอนต์ & ตรวจทาน QA", tokens: p4, color: "#f59e0b" },
                  ];
                }
              } else {
                meterLimit = 100;
                unitLabel = "%";
                const p1 = Math.round(coverage * 0.45);
                const p2 = Math.round(coverage * 0.30);
                const p3 = Math.max(1, coverage - p1 - p2);
                meterItems = isThaiFix
                  ? [
                      { label: "แก้สระลอย & ตัดคำไทย", tokens: p1, color: "#69beff" },
                      { label: "แพตช์ฟอนต์ไทย", tokens: p2, color: "#a78bfa" },
                      { label: "ระบบเมนูภาษาไทย", tokens: p3, color: "#34d399" },
                    ]
                  : [
                      { label: "เนื้อเรื่อง & บทสนทนา", tokens: p1, color: "#69beff" },
                      { label: "เมนู & UI ระบบ", tokens: p2, color: "#a78bfa" },
                      { label: "ฟอนต์ไทย & QA", tokens: p3, color: "#34d399" },
                    ];
              }

              return (
                <div className="relative z-10 pt-4 border-t border-white/[0.08] space-y-2">
                  <div className="flex items-center justify-between text-[11px] text-[#9fa5c4]">
                    <span className="font-medium">โครงสร้างม็อดภาษาไทย</span>
                    <span className="font-mono text-[#69beff]">{coverage}%</span>
                  </div>
                  <ContextMeter
                    items={meterItems}
                    limit={meterLimit}
                    title={isThaiFix ? "องค์ประกอบ ThaiFix" : "สัดส่วนการแปลไทย"}
                    defaultOpen={true}
                    showRemaining={coverage < 100}
                    segments={40}
                    width="100%"
                    radius={16}
                    surfaceColor="#0b0e1a"
                    color="#f5f5f7"
                    unitLabel={unitLabel}
                    usedSuffix="แปลไทย"
                  />
                </div>
              );
            })()}

            {/* Author & Nexus Link */}
            <div className="relative z-10 pt-4 border-t border-white/[0.08] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="relative w-8 h-8 rounded-full overflow-hidden ring-1 ring-[#38BDF8]/45">
                  <Image
                    src={SITE_CONFIG.logoPath}
                    alt="MaTaReaL"
                    fill
                    sizes="32px"
                    className="object-cover"
                  />
                </div>
                <span className="text-xs font-bold text-white">
                  {SITE_CONFIG.authorName}
                </span>
              </div>

              <NexusConfirmLink
                href={SITE_CONFIG.nexusProfileUrl}
                title="โปรไฟล์ MaTaReaL บน Nexus Mods"
                className="text-right group flex-col items-end"
              >
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5A64B] group-hover:underline transition">
                  <NexusModsLogo className="w-3.5 h-3.5 shrink-0" />
                  <span>Nexus Mods</span>
                  <ExternalLink className="w-3 h-3 opacity-75" />
                </div>
                <div className="text-[10px] text-[#64748B]">ม็อดไทยและม็อดอื่นๆ ของผม</div>
              </NexusConfirmLink>
            </div>
          </div>
        </aside>
        )}
      </div>

      {/* 18+ Golden "ทางสว่าง" Age Verification & NSFW Download Notice Modal */}
      <AgeVerifyModal
        open={ageModalOpen}
        onClose={() => {
          setAgeModalOpen(false);
          setPendingAdultDownload(null);
        }}
        downloadMode={Boolean(pendingAdultDownload)}
        onVerified={() => {
          if (pendingAdultDownload) {
            const target = pendingAdultDownload;
            setPendingAdultDownload(null);
            void executeDownload(target.fileId, target.mirror);
          }
        }}
        onProceedDownloadOnly={
          pendingAdultDownload
            ? () => {
                const target = pendingAdultDownload;
                setPendingAdultDownload(null);
                void executeDownload(target.fileId, target.mirror);
              }
            : undefined
        }
      />

      {/* Archive File Contents Inspector Modal (Nexus-style Preview) */}
      <ArchivePreviewModal
        open={Boolean(previewFile)}
        onClose={() => setPreviewFile(null)}
        fileName={previewFile?.fileName || ""}
        version={previewFile?.version || ""}
        compressedSize={previewFile?.size || ""}
        entries={previewFile ? ARCHIVE_TREES[previewFile.id] || [] : []}
      />

      {/* Bug Image Zoom Modal */}
      <AnimatePresence>
        {bugZoomImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setBugZoomImg(null)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-lg flex items-center justify-center p-4"
          >
            <img
              src={bugZoomImg}
              alt="ภาพขยาย"
              className="max-h-[85vh] max-w-[92vw] rounded-xl border border-white/15 object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-full bg-[#0B0D12]/95 border border-white/15 text-white text-xs font-medium shadow-2xl backdrop-blur-xl"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
      </div>
    </div>
  );
}
