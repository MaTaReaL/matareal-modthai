"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ClipboardEvent,
  type DragEvent,
  type FormEvent,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Download,
  FileText,
  Film,
  Flame,
  Heart,
  ImagePlus,
  Link2,
  Loader2,
  MessageCircle,
  Paperclip,
  Pencil,
  Pin,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Trash2,
} from "lucide-react";
import type { BoardCategory, BoardPostMedia, DevChatAttachment } from "@/data/types";
import type { ClientBoardPost } from "@/app/api/board/route";
import { useUserAuth } from "@/components/UserAuthProvider";
import { UserProfileCardTrigger } from "@/components/UserProfileCardTrigger";
import { GradientText } from "@/components/reactbits/GradientText";
import { getOrCreateGuestIdentity, type PersistentGuestIdentity } from "@/lib/guestIdentity";
import { formatFileSize, prepareChatAttachment } from "@/lib/chatAttachments";
import { playUiSound } from "@/lib/soundEffects";

const CATEGORIES: BoardCategory[] = [
  "พูดคุยทั่วไป",
  "อวดภาพ / ม็อด",
  "คลิป / ไฮไลต์",
  "ถาม-ตอบ",
];

const CATEGORY_STYLE: Record<BoardCategory, string> = {
  พูดคุยทั่วไป: "border-sky-400/30 bg-sky-500/12 text-sky-200",
  "อวดภาพ / ม็อด": "border-violet-400/35 bg-violet-500/15 text-violet-200",
  "คลิป / ไฮไลต์": "border-fuchsia-400/35 bg-fuchsia-500/15 text-fuchsia-200",
  "ถาม-ตอบ": "border-amber-400/35 bg-amber-500/14 text-amber-200",
};

const MAX_VIDEO_BYTES = 4 * 1024 * 1024; // 4 MB direct clip upload cap

function formatRelativeThai(iso: string): string {
  const ts = new Date(iso).getTime();
  if (!Number.isFinite(ts)) return "";
  const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
  if (diffSec < 45) return "เมื่อสักครู่";
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)} นาทีที่แล้ว`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)} ชม. ที่แล้ว`;
  if (diffSec < 86400 * 7) return `${Math.floor(diffSec / 86400)} วันที่แล้ว`;
  return new Date(iso).toLocaleDateString("th-TH", {
    day: "numeric",
    month: "short",
    year: "2-digit",
  });
}

function parseClientVideoLink(rawUrl: string): BoardPostMedia | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return null;
    const host = parsed.hostname.replace(/^www\./i, "").toLowerCase();

    if (/\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(parsed.pathname)) {
      return {
        id: `tmp_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        kind: "video",
        url: parsed.toString(),
        originalUrl: trimmed,
      };
    }

    let ytId = "";
    if (host === "youtu.be") {
      ytId = parsed.pathname.slice(1).split("/")[0] || "";
    } else if (host === "youtube.com" || host === "m.youtube.com") {
      if (parsed.pathname === "/watch") ytId = parsed.searchParams.get("v") || "";
      else if (parsed.pathname.startsWith("/shorts/")) ytId = parsed.pathname.split("/")[2] || "";
      else if (parsed.pathname.startsWith("/embed/")) ytId = parsed.pathname.split("/")[2] || "";
      else if (parsed.pathname.startsWith("/live/")) ytId = parsed.pathname.split("/")[2] || "";
    }
    if (ytId && /^[a-zA-Z0-9_-]{6,16}$/.test(ytId)) {
      return {
        id: `tmp_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        kind: "embed",
        url: `https://www.youtube-nocookie.com/embed/${ytId}`,
        originalUrl: trimmed,
      };
    }

    if (host === "streamable.com") {
      const code = parsed.pathname.replace(/^\/e\//, "/").slice(1).split("/")[0];
      if (code && /^[a-zA-Z0-9_-]{4,16}$/.test(code)) {
        return {
          id: `tmp_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          kind: "embed",
          url: `https://streamable.com/e/${code}`,
          originalUrl: trimmed,
        };
      }
    }

    return null;
  } catch {
    return null;
  }
}

function readBlobAsDataUrl(file: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("อ่านไฟล์ไม่สำเร็จ"));
    reader.readAsDataURL(file);
  });
}

function renderTextWithLinks(text: string) {
  const parts = text.split(/(https?:\/\/[^\s]+)/g);
  return parts.map((part, i) => {
    if (/^https?:\/\//i.test(part)) {
      return (
        <a
          key={i}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sky-300 underline decoration-sky-400/40 underline-offset-2 hover:text-sky-200 break-all"
        >
          {part}
        </a>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

interface CommunityBoardClientProps {
  initialPosts: ClientBoardPost[];
  initialIsAdmin: boolean;
}

export function CommunityBoardClient({
  initialPosts,
  initialIsAdmin,
}: CommunityBoardClientProps) {
  const { user, profile } = useUserAuth();
  const [guest, setGuest] = useState<PersistentGuestIdentity | null>(null);
  const [posts, setPosts] = useState<ClientBoardPost[]>(initialPosts);
  const [isAdmin, setIsAdmin] = useState(initialIsAdmin);

  // Composer state
  const [category, setCategory] = useState<BoardCategory>("พูดคุยทั่วไป");
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [media, setMedia] = useState<BoardPostMedia[]>([]);
  const [showLinkInput, setShowLinkInput] = useState(false);
  const [videoLinkInput, setVideoLinkInput] = useState("");
  const [composerBusy, setComposerBusy] = useState(false);
  const [composerError, setComposerError] = useState<string | null>(null);
  const [draggingOver, setDraggingOver] = useState(false);

  // Feed filters
  const [filterCat, setFilterCat] = useState<BoardCategory | "ทั้งหมด">("ทั้งหมด");
  const [sortBy, setSortBy] = useState<"latest" | "popular">("latest");
  const [search, setSearch] = useState("");

  // Per-post UI states
  const [openComments, setOpenComments] = useState<Record<string, boolean>>({});
  const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>({});
  const [commentAttachments, setCommentAttachments] = useState<
    Record<string, DevChatAttachment | undefined>
  >({});
  const [commentDragOver, setCommentDragOver] = useState<Record<string, boolean>>({});
  const [commentBusy, setCommentBusy] = useState<Record<string, boolean>>({});
  const [likeSpark, setLikeSpark] = useState<Record<string, number>>({});
  const [lightboxUrl, setLightboxUrl] = useState<string | null>(null);

  // Owner Inline Edit states (posts & comments)
  const [editingPostId, setEditingPostId] = useState<string | null>(null);
  const [editPostTitle, setEditPostTitle] = useState("");
  const [editPostText, setEditPostText] = useState("");
  const [editPostCat, setEditPostCat] = useState<BoardCategory>("พูดคุยทั่วไป");
  const [editSaving, setEditSaving] = useState(false);

  const [editingCommentKey, setEditingCommentKey] = useState<string | null>(null);
  const [editCommentText, setEditCommentText] = useState("");

  const imageInputRef = useRef<HTMLInputElement | null>(null);
  const videoInputRef = useRef<HTMLInputElement | null>(null);
  const generalFileInputRef = useRef<HTMLInputElement | null>(null);
  const commentFileRefs = useRef<Record<string, HTMLInputElement | null>>({});

  useEffect(() => {
    setGuest(getOrCreateGuestIdentity());
  }, []);

  const refreshPosts = useCallback(async (guestId?: string) => {
    try {
      const qs = guestId ? `?guestId=${encodeURIComponent(guestId)}` : "";
      const res = await fetch(`/api/board${qs}`, { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as {
        ok?: boolean;
        isAdmin?: boolean;
        posts?: ClientBoardPost[];
      };
      if (data.ok && Array.isArray(data.posts)) {
        setPosts(data.posts);
        if (typeof data.isAdmin === "boolean") setIsAdmin(data.isAdmin);
      }
    } catch {
      // ignore network error
    }
  }, []);

  useEffect(() => {
    if (!guest && !user) return;
    void refreshPosts(guest?.guestId);
  }, [guest, user, refreshPosts]);

  useEffect(() => {
    if (!lightboxUrl) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        playUiSound("modal_close");
        setLightboxUrl(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxUrl]);

  const activeName = user
    ? profile.displayName || user.name || "สมาชิก"
    : guest?.name || "กำลังสุ่มชื่อประจำเครื่อง...";
  const activeAvatar = user ? profile.customAvatar || user.picture : undefined;

  /** Supports direct drop/pick of images, short video clips, AND general files (.zip, .txt, .log, .json, .pdf, etc.) */
  const handleAddFiles = async (files: FileList | File[]) => {
    setComposerError(null);
    const list = Array.from(files);
    if (!list.length) return;

    const remaining = Math.max(0, 4 - media.length);
    if (remaining <= 0) {
      playUiSound("error_alert");
      setComposerError("แนบได้สูงสุด 4 รูป/คลิป/ไฟล์ ต่อโพสต์ครับ");
      return;
    }

    const nextItems: BoardPostMedia[] = [];
    for (const file of list.slice(0, remaining)) {
      if (file.type.startsWith("video/")) {
        if (file.size > MAX_VIDEO_BYTES) {
          playUiSound("error_alert");
          setComposerError(
            "คลิปอัปโหลดตรงรองรับไม่เกิน 4 MB (ถ้าคลิปยาวแนะนำแปะลิงก์ YouTube ได้เลยครับ)"
          );
          continue;
        }
        try {
          const dataUrl = await readBlobAsDataUrl(file);
          nextItems.push({
            id: `tmp_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
            kind: "video",
            name: file.name,
            mimeType: file.type,
            size: file.size,
            url: dataUrl,
          });
        } catch {
          playUiSound("error_alert");
          setComposerError("อ่านไฟล์คลิปไม่สำเร็จ");
        }
      } else {
        // Images (auto-compressed) OR any other file up to 2 MB!
        try {
          const att = await prepareChatAttachment(file);
          nextItems.push({
            id: `tmp_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
            kind: att.kind === "image" ? "image" : "file",
            name: att.name,
            mimeType: att.mimeType,
            size: att.size,
            url: att.dataUrl,
          });
        } catch (err) {
          playUiSound("error_alert");
          setComposerError(err instanceof Error ? err.message : "แนบไฟล์ไม่สำเร็จ");
        }
      }
    }

    if (nextItems.length > 0) {
      playUiSound("file_drop");
      setMedia((prev) => [...prev, ...nextItems].slice(0, 4));
    }
  };

  const handlePasteComposer = async (e: ClipboardEvent<HTMLTextAreaElement>) => {
    const items = Array.from(e.clipboardData?.items || []);
    const pastedFiles: File[] = [];
    for (const item of items) {
      if (item.kind === "file") {
        const f = item.getAsFile();
        if (f) pastedFiles.push(f);
      }
    }
    if (pastedFiles.length > 0) {
      e.preventDefault();
      await handleAddFiles(pastedFiles);
    }
  };

  const handleDropComposer = async (e: DragEvent<HTMLFormElement>) => {
    e.preventDefault();
    setDraggingOver(false);
    if (e.dataTransfer?.files?.length) {
      await handleAddFiles(e.dataTransfer.files);
    }
  };

  const handleAddVideoLink = () => {
    setComposerError(null);
    if (media.length >= 4) {
      playUiSound("error_alert");
      setComposerError("แนบได้สูงสุด 4 รูป/คลิป/ไฟล์ ต่อโพสต์ครับ");
      return;
    }
    const parsed = parseClientVideoLink(videoLinkInput);
    if (!parsed) {
      playUiSound("error_alert");
      setComposerError("รองรับลิงก์ YouTube / Shorts / Streamable หรือลิงก์ไฟล์ .mp4 / .webm โดยตรงครับ");
      return;
    }
    playUiSound("file_drop");
    setMedia((prev) => [...prev, parsed].slice(0, 4));
    setVideoLinkInput("");
    setShowLinkInput(false);
  };

  const handleCreatePost = async (e: FormEvent) => {
    e.preventDefault();
    if (composerBusy) return;
    setComposerError(null);

    if (!text.trim() && !title.trim() && media.length === 0) {
      playUiSound("error_alert");
      setComposerError("พิมพ์ข้อความหรือแนบรูป/คลิป/ไฟล์ก่อนโพสต์ครับ");
      return;
    }

    setComposerBusy(true);
    try {
      const res = await fetch("/api/board", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "create_post",
          guestId: guest?.guestId,
          category,
          title: title.trim() || undefined,
          text: text.trim(),
          media,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        post?: ClientBoardPost;
        error?: string;
      };
      if (!res.ok || !data.ok || !data.post) {
        playUiSound("error_alert");
        setComposerError(data.error || "โพสต์ไม่สำเร็จ ลองใหม่อีกครั้ง");
        return;
      }
      playUiSound("post_publish");
      setPosts((prev) => {
        const pinned = prev.filter((p) => p.pinned);
        const normal = prev.filter((p) => !p.pinned);
        return [...pinned, data.post!, ...normal];
      });
      setTitle("");
      setText("");
      setMedia([]);
      setVideoLinkInput("");
      setShowLinkInput(false);
    } catch {
      playUiSound("error_alert");
      setComposerError("เชื่อมต่อไม่สำเร็จ ลองใหม่อีกครั้ง");
    } finally {
      setComposerBusy(false);
    }
  };

  const startEditPost = (post: ClientBoardPost) => {
    setEditingPostId(post.id);
    setEditPostTitle(post.title || "");
    setEditPostText(post.text);
    setEditPostCat(post.category);
  };

  const handleSaveEditPost = async (postId: string) => {
    if (editSaving) return;
    setEditSaving(true);
    try {
      const res = await fetch("/api/board", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "edit_post",
          postId,
          guestId: guest?.guestId,
          title: editPostTitle.trim(),
          text: editPostText.trim(),
          category: editPostCat,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; post?: ClientBoardPost };
      if (res.ok && data.ok && data.post) {
        playUiSound("edit_save");
        setPosts((prev) => prev.map((p) => (p.id === postId ? data.post! : p)));
        setEditingPostId(null);
      } else {
        playUiSound("error_alert");
      }
    } finally {
      setEditSaving(false);
    }
  };

  const handleToggleLike = async (postId: string) => {
    const target = posts.find((p) => p.id === postId);
    if (!target) return;

    const optimisticLiked = !target.likedByMe;
    playUiSound(optimisticLiked ? "like_on" : "like_off");
    if (optimisticLiked) {
      setLikeSpark((prev) => ({ ...prev, [postId]: Date.now() }));
    }

    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              likedByMe: optimisticLiked,
              likes: Math.max(0, p.likes + (optimisticLiked ? 1 : -1)),
            }
          : p
      )
    );

    try {
      const res = await fetch("/api/board", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "toggle_like",
          postId,
          guestId: guest?.guestId,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        likes?: number;
        likedByMe?: boolean;
      };
      if (res.ok && data.ok && typeof data.likes === "number") {
        setPosts((prev) =>
          prev.map((p) =>
            p.id === postId
              ? { ...p, likes: data.likes!, likedByMe: Boolean(data.likedByMe) }
              : p
          )
        );
      }
    } catch {
      void refreshPosts(guest?.guestId);
    }
  };

  const handleSubmitComment = async (postId: string) => {
    if (commentBusy[postId]) return;
    const draft = (commentDrafts[postId] || "").trim();
    const att = commentAttachments[postId];
    if (!draft && !att) return;

    setCommentBusy((prev) => ({ ...prev, [postId]: true }));
    try {
      const res = await fetch("/api/board", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "add_comment",
          postId,
          guestId: guest?.guestId,
          text: draft,
          image: att?.kind === "image" ? att.dataUrl : undefined,
          attachment: att?.kind === "file" ? att : undefined,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; post?: ClientBoardPost };
      if (res.ok && data.ok && data.post) {
        playUiSound("comment_send");
        setPosts((prev) => prev.map((p) => (p.id === postId ? data.post! : p)));
        setCommentDrafts((prev) => ({ ...prev, [postId]: "" }));
        setCommentAttachments((prev) => ({ ...prev, [postId]: undefined }));
        setOpenComments((prev) => ({ ...prev, [postId]: true }));
      } else {
        playUiSound("error_alert");
      }
    } finally {
      setCommentBusy((prev) => ({ ...prev, [postId]: false }));
    }
  };

  const handleSaveEditComment = async (postId: string, commentId: string) => {
    if (!editCommentText.trim()) return;
    const res = await fetch("/api/board", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "edit_comment",
        postId,
        commentId,
        guestId: guest?.guestId,
        text: editCommentText.trim(),
      }),
    });
    const data = (await res.json()) as { ok?: boolean; post?: ClientBoardPost };
    if (res.ok && data.ok && data.post) {
      playUiSound("edit_save");
      setPosts((prev) => prev.map((p) => (p.id === postId ? data.post! : p)));
      setEditingCommentKey(null);
      setEditCommentText("");
    }
  };

  const handleAttachCommentFile = async (postId: string, file: File) => {
    try {
      const att = await prepareChatAttachment(file);
      playUiSound("file_drop");
      setCommentAttachments((prev) => ({ ...prev, [postId]: att }));
    } catch {
      playUiSound("error_alert");
    }
  };

  const handleTogglePin = async (postId: string) => {
    const res = await fetch("/api/board", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "toggle_pin", postId }),
    });
    const data = (await res.json()) as { ok?: boolean; post?: ClientBoardPost };
    if (res.ok && data.ok && data.post) {
      playUiSound("pin_toggle");
      setPosts((prev) => {
        const next = prev.map((p) => (p.id === postId ? data.post! : p));
        return [...next].sort((a, b) => {
          if (Boolean(a.pinned) !== Boolean(b.pinned)) return a.pinned ? -1 : 1;
          return b.createdAt.localeCompare(a.createdAt);
        });
      });
    }
  };

  const handleDeletePost = async (postId: string) => {
    const res = await fetch("/api/board", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "delete_post", postId, guestId: guest?.guestId }),
    });
    if (res.ok) {
      playUiSound("delete_item");
      setPosts((prev) => prev.filter((p) => p.id !== postId));
    }
  };

  const handleDeleteComment = async (postId: string, commentId: string) => {
    const res = await fetch("/api/board", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "delete_comment",
        postId,
        commentId,
        guestId: guest?.guestId,
      }),
    });
    const data = (await res.json()) as { ok?: boolean; post?: ClientBoardPost };
    if (res.ok && data.ok && data.post) {
      playUiSound("delete_item");
      setPosts((prev) => prev.map((p) => (p.id === postId ? data.post! : p)));
    }
  };

  const visiblePosts = useMemo(() => {
    const q = search.trim().toLowerCase();
    const filtered = posts.filter((p) => {
      if (filterCat !== "ทั้งหมด" && p.category !== filterCat) return false;
      if (!q) return true;
      return (
        (p.title || "").toLowerCase().includes(q) ||
        p.text.toLowerCase().includes(q) ||
        p.authorName.toLowerCase().includes(q)
      );
    });
    if (sortBy === "popular") {
      return [...filtered].sort((a, b) => {
        if (Boolean(a.pinned) !== Boolean(b.pinned)) return a.pinned ? -1 : 1;
        if (b.likes !== a.likes) return b.likes - a.likes;
        return b.createdAt.localeCompare(a.createdAt);
      });
    }
    return filtered;
  }, [posts, filterCat, search, sortBy]);

  return (
    <div className="relative z-10 mx-auto w-full max-w-[920px] px-4 sm:px-6 pt-28 pb-36">
      {/* Page Heading */}
      <header className="mb-7">
        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-indigo-300/80 mb-1.5">
          COMMUNITY BOARD
        </p>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <GradientText
              colors={["#e0e7ff", "#7dd3fc", "#a78bfa", "#ffffff"]}
              className="text-3xl sm:text-4xl font-extrabold tracking-tight"
            >
              เว็บบอร์ดชุมชน
            </GradientText>
            <p className="mt-1.5 text-sm text-white/65">
              โพสต์พูดคุย อวดภาพม็อด แชร์คลิป ลากวางไฟล์ กดไลค์ หรือคอมเมนต์แลกเปลี่ยนกันได้เต็มที่
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-[#080d22]/75 px-3.5 py-1.5 text-xs font-medium text-white/75 backdrop-blur-xl">
            <Sparkles className="h-3.5 w-3.5 text-indigo-300" />
            <span className="translate-y-[1px]">{posts.length} โพสต์ในบอร์ด</span>
          </div>
        </div>
      </header>

      {/* Freeform Post Composer (Direct Drag-and-Drop Images / Videos / Any File) */}
      <form
        onSubmit={handleCreatePost}
        onDragOver={(e) => {
          e.preventDefault();
          if (!draggingOver) setDraggingOver(true);
        }}
        onDragLeave={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setDraggingOver(false);
          }
        }}
        onDrop={handleDropComposer}
        className={`relative mb-7 rounded-[28px] border bg-[#070b1d]/76 p-5 sm:p-6 backdrop-blur-2xl shadow-[0_24px_65px_rgba(0,0,0,0.52)] transition ${
          draggingOver
            ? "border-sky-400/80 ring-2 ring-sky-400/40"
            : "border-white/[0.12]"
        }`}
      >
        {/* Glowing Drag-and-Drop Overlay */}
        <AnimatePresence>
          {draggingOver && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="pointer-events-none absolute inset-2 z-30 flex flex-col items-center justify-center gap-2 rounded-[22px] border-2 border-dashed border-sky-400/80 bg-[#080e28]/90 backdrop-blur-md"
            >
              <Paperclip className="h-8 w-8 text-sky-300 animate-bounce" />
              <p className="text-sm font-bold text-white">ปล่อยไฟล์เพื่อแนบทันที</p>
              <p className="text-xs text-sky-200/80">
                รองรับรูปภาพ · คลิป (.mp4/.webm ไม่เกิน 4 MB) · ไฟล์อื่นๆ (ไม่เกิน 2 MB)
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Active Identity Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3 min-w-0">
            {user ? (
              <div className="relative shrink-0">
                <div className="h-10 w-10 rounded-full overflow-hidden border border-white/20 bg-white/10">
                  {activeAvatar ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={activeAvatar}
                      alt={activeName}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="h-full w-full flex items-center justify-center text-sm font-bold text-white/80">
                      {activeName.slice(0, 1).toUpperCase()}
                    </div>
                  )}
                </div>
                <span className="pointer-events-none absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-emerald-400 ring-2 ring-[#070b1d] shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
              </div>
            ) : (
              <div
                className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-lg"
                style={{
                  borderColor: `${guest?.color || "#6366f1"}66`,
                  backgroundColor: `${guest?.color || "#6366f1"}22`,
                }}
              >
                <span>{guest?.emoji || "👾"}</span>
                <span className="pointer-events-none absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-emerald-400 ring-2 ring-[#070b1d]" />
              </div>
            )}
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-white truncate">{activeName}</span>
                {isAdmin && user && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-sky-500/25 to-violet-500/25 border border-sky-400/35 px-2 py-0.5 text-[10px] font-bold text-sky-200">
                    <ShieldCheck className="h-3 w-3" />
                    <span className="translate-y-[0.5px]">ADMIN</span>
                  </span>
                )}
              </div>
              <p className="text-[11px] text-white/45">
                {user
                  ? "โพสต์ด้วยบัญชีสมาชิกของคุณ · แก้ไขหรือลบโพสต์ตัวเองได้ตลอดเวลา"
                  : "ชื่อประจำเครื่องนี้ · แก้ไขหรือลบโพสต์ของตัวเองได้ตลอดเวลา"}
              </p>
            </div>
          </div>

          {/* Category Selector */}
          <div className="flex flex-wrap items-center gap-1.5">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  data-sfx="filter_chip"
                  onClick={() => setCategory(cat)}
                  className={`inline-flex items-center justify-center rounded-full border px-3 py-1.5 text-xs font-semibold leading-none transition cursor-pointer ${
                    active
                      ? "border-indigo-400/70 bg-gradient-to-r from-blue-600/80 to-indigo-600/80 text-white shadow-[0_0_16px_rgba(79,70,229,0.45)]"
                      : "border-white/[0.1] bg-white/[0.04] text-white/65 hover:text-white hover:bg-white/[0.08]"
                  }`}
                >
                  <span className="translate-y-[1px]">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Optional Title + Body */}
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={120}
          placeholder="หัวข้อโพสต์ (ไม่ใส่ก็ได้)"
          className="mb-2.5 w-full rounded-2xl border border-white/[0.09] bg-black/35 px-4 py-2.5 text-sm font-semibold text-white placeholder:text-white/35 outline-none transition focus:border-indigo-400/60"
        />
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          onPaste={handlePasteComposer}
          rows={3}
          maxLength={3000}
          placeholder="อยากคุยเรื่องอะไร แชร์ภาพแคปเกม คลิป หรือไฟล์ต่างๆ พิมพ์ได้เลย... (ลากวางไฟล์ หรือกด Ctrl+V ได้ทันที)"
          className="w-full resize-y min-h-[96px] rounded-2xl border border-white/[0.09] bg-black/35 px-4 py-3 text-sm leading-relaxed text-white placeholder:text-white/38 outline-none transition focus:border-indigo-400/60"
        />

        {/* Video URL Input Tray */}
        <AnimatePresence>
          {showLinkInput && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="mt-3 flex flex-wrap sm:flex-nowrap items-center gap-2 rounded-2xl border border-indigo-400/25 bg-indigo-950/35 p-2.5">
                <Link2 className="h-4 w-4 text-indigo-300 shrink-0 ml-1" />
                <input
                  type="url"
                  value={videoLinkInput}
                  onChange={(e) => setVideoLinkInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddVideoLink();
                    }
                  }}
                  placeholder="วางลิงก์ YouTube / Shorts / Streamable หรือลิงก์ .mp4"
                  className="flex-1 min-w-0 bg-transparent text-xs sm:text-sm text-white placeholder:text-white/40 outline-none"
                />
                <button
                  type="button"
                  onClick={handleAddVideoLink}
                  className="inline-flex items-center justify-center rounded-xl bg-indigo-500/80 hover:bg-indigo-500 px-3.5 py-1.5 text-xs font-semibold text-white leading-none transition cursor-pointer"
                >
                  <span className="translate-y-[1px]">เพิ่มคลิป</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Attached Media Preview Grid */}
        {media.length > 0 && (
          <div className="mt-3.5 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {media.map((m) => (
              <div
                key={m.id}
                className="group relative aspect-video rounded-2xl overflow-hidden border border-white/15 bg-black/55"
              >
                {m.kind === "image" && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={m.url}
                    alt={m.name || "preview"}
                    className="h-full w-full object-cover"
                  />
                )}
                {m.kind === "video" && (
                  <video src={m.url} className="h-full w-full object-cover" muted playsInline />
                )}
                {m.kind === "embed" && (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-1 bg-indigo-950/65 px-2 text-center">
                    <Film className="h-5 w-5 text-sky-300" />
                    <span className="text-[10px] font-medium text-white/75 line-clamp-1">
                      คลิปฝังพร้อมเล่น
                    </span>
                  </div>
                )}
                {m.kind === "file" && (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-1 bg-slate-900/85 px-2.5 text-center">
                    <FileText className="h-5 w-5 text-sky-300" />
                    <span className="text-[10px] font-semibold text-white/90 line-clamp-1 break-all">
                      {m.name || "ไฟล์แนบ"}
                    </span>
                    {m.size ? (
                      <span className="text-[9.5px] font-mono text-white/50">
                        {formatFileSize(m.size)}
                      </span>
                    ) : null}
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => {
                    playUiSound("delete_item");
                    setMedia((prev) => prev.filter((item) => item.id !== m.id));
                  }}
                  className="absolute bottom-1.5 right-1.5 rounded-full bg-black/75 border border-white/20 px-2.5 py-1 text-[10px] font-semibold text-rose-200 hover:bg-rose-500/80 hover:text-white transition cursor-pointer"
                >
                  ลบ
                </button>
              </div>
            ))}
          </div>
        )}

        {composerError && (
          <p className="mt-3 text-xs font-medium text-rose-300">{composerError}</p>
        )}

        {/* Composer Action Toolbar */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/[0.08]">
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={imageInputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => {
                if (e.target.files) void handleAddFiles(e.target.files);
                e.target.value = "";
              }}
            />
            <input
              ref={videoInputRef}
              type="file"
              accept="video/mp4,video/webm,video/quicktime"
              className="hidden"
              onChange={(e) => {
                if (e.target.files) void handleAddFiles(e.target.files);
                e.target.value = "";
              }}
            />
            <input
              ref={generalFileInputRef}
              type="file"
              multiple
              className="hidden"
              onChange={(e) => {
                if (e.target.files) void handleAddFiles(e.target.files);
                e.target.value = "";
              }}
            />

            <button
              type="button"
              onClick={() => imageInputRef.current?.click()}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/[0.12] bg-white/[0.05] hover:bg-white/[0.11] px-3.5 py-2 text-xs font-semibold text-white/85 leading-none transition cursor-pointer"
            >
              <ImagePlus className="h-3.5 w-3.5 text-sky-300" />
              <span className="translate-y-[1px]">แนบรูป</span>
            </button>

            <button
              type="button"
              onClick={() => videoInputRef.current?.click()}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/[0.12] bg-white/[0.05] hover:bg-white/[0.11] px-3.5 py-2 text-xs font-semibold text-white/85 leading-none transition cursor-pointer"
            >
              <Film className="h-3.5 w-3.5 text-fuchsia-300" />
              <span className="translate-y-[1px]">อัปคลิป</span>
            </button>

            <button
              type="button"
              onClick={() => generalFileInputRef.current?.click()}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/[0.12] bg-white/[0.05] hover:bg-white/[0.11] px-3.5 py-2 text-xs font-semibold text-white/85 leading-none transition cursor-pointer"
            >
              <Paperclip className="h-3.5 w-3.5 text-emerald-300" />
              <span className="translate-y-[1px]">แนบไฟล์</span>
            </button>

            <button
              type="button"
              onClick={() => setShowLinkInput((v) => !v)}
              className={`inline-flex items-center justify-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold leading-none transition cursor-pointer ${
                showLinkInput
                  ? "border-indigo-400/60 bg-indigo-500/25 text-indigo-100"
                  : "border-white/[0.12] bg-white/[0.05] hover:bg-white/[0.11] text-white/85"
              }`}
            >
              <Link2 className="h-3.5 w-3.5 text-indigo-300" />
              <span className="translate-y-[1px]">แปะลิงก์ YouTube</span>
            </button>

            {media.length > 0 && (
              <span className="text-[11px] text-white/45 ml-1">{media.length}/4 สื่อ</span>
            )}
          </div>

          <motion.button
            type="submit"
            disabled={composerBusy}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#2563eb] via-[#4f46e5] to-[#7c3aed] px-6 py-2.5 text-sm font-bold text-white leading-none shadow-[0_8px_28px_rgba(79,70,229,0.5)] hover:brightness-110 disabled:opacity-50 transition cursor-pointer"
          >
            {composerBusy ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-3.5 w-3.5" />
            )}
            <span className="translate-y-[1px]">
              {composerBusy ? "กำลังโพสต์..." : "โพสต์เลย"}
            </span>
          </motion.button>
        </div>
      </form>

      {/* Filter & Sort Bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-[22px] border border-white/[0.1] bg-[#070b1d]/70 p-3 backdrop-blur-xl">
        <div className="flex flex-wrap items-center gap-1.5">
          {(["ทั้งหมด", ...CATEGORIES] as const).map((cat) => {
            const active = filterCat === cat;
            return (
              <button
                key={cat}
                type="button"
                data-sfx="filter_chip"
                onClick={() => setFilterCat(cat)}
                className={`inline-flex items-center justify-center rounded-full px-3.5 py-1.5 text-xs font-semibold leading-none transition cursor-pointer ${
                  active
                    ? "bg-white text-slate-950 shadow-[0_4px_16px_rgba(255,255,255,0.22)]"
                    : "bg-white/[0.05] text-white/70 hover:bg-white/[0.1] hover:text-white"
                }`}
              >
                <span className="translate-y-[1px]">{cat}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-white/40" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="ค้นหาในบอร์ด..."
              className="w-40 sm:w-48 rounded-full border border-white/[0.1] bg-black/40 pl-8 pr-3 py-1.5 text-xs text-white placeholder:text-white/40 outline-none focus:border-indigo-400/60"
            />
          </div>

          <div className="inline-flex rounded-full border border-white/[0.1] bg-black/40 p-0.5">
            <button
              type="button"
              data-sfx="filter_chip"
              onClick={() => setSortBy("latest")}
              className={`inline-flex items-center justify-center rounded-full px-3 py-1 text-[11px] font-semibold leading-none transition cursor-pointer ${
                sortBy === "latest"
                  ? "bg-indigo-500 text-white"
                  : "text-white/60 hover:text-white"
              }`}
            >
              <span className="translate-y-[1px]">ล่าสุด</span>
            </button>
            <button
              type="button"
              data-sfx="filter_chip"
              onClick={() => setSortBy("popular")}
              className={`inline-flex items-center justify-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold leading-none transition cursor-pointer ${
                sortBy === "popular"
                  ? "bg-indigo-500 text-white"
                  : "text-white/60 hover:text-white"
              }`}
            >
              <Flame className="h-3 w-3" />
              <span className="translate-y-[1px]">ยอดนิยม</span>
            </button>
          </div>
        </div>
      </div>

      {/* Posts Feed */}
      <div className="space-y-5">
        {visiblePosts.length === 0 ? (
          <div className="rounded-[28px] border border-white/[0.1] bg-[#070b1d]/70 py-16 px-6 text-center backdrop-blur-xl">
            <p className="text-base font-bold text-white/85">ยังไม่มีโพสต์ในหมวดนี้</p>
            <p className="mt-1 text-xs text-white/50">
              เริ่มเปิดประเด็นแรกด้านบนได้เลย — พิมพ์คุย แชร์รูป แปะคลิป หรือลากวางไฟล์ก็ได้หมด
            </p>
          </div>
        ) : (
          visiblePosts.map((post) => {
            const commentsExpanded = openComments[post.id] ?? post.comments.length > 0;
            const sparkKey = likeSpark[post.id] || 0;
            const isEditingThisPost = editingPostId === post.id;
            const visualMedia = post.media.filter((m) => m.kind !== "file");
            const fileMedia = post.media.filter((m) => m.kind === "file");

            return (
              <motion.article
                key={post.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-[28px] border border-white/[0.11] bg-[#070b1d]/76 p-5 sm:p-6 backdrop-blur-2xl shadow-[0_20px_55px_rgba(0,0,0,0.48)]"
              >
                {/* Post Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    {!post.authorIsGuest && post.authorUserId ? (
                      <UserProfileCardTrigger
                        userId={post.authorUserId}
                        fallbackName={post.authorName}
                        fallbackAvatar={post.authorAvatar}
                      >
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-full overflow-hidden border border-white/20 bg-white/10 shrink-0">
                            {post.authorAvatar ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={post.authorAvatar}
                                alt={post.authorName}
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <div className="h-full w-full flex items-center justify-center text-sm font-bold text-white/80">
                                {post.authorName.slice(0, 1).toUpperCase()}
                              </div>
                            )}
                          </div>
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="text-sm font-bold text-white hover:text-sky-300 transition">
                                {post.authorName}
                              </span>
                              {post.isAdmin && (
                                <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-sky-500/25 to-violet-500/25 border border-sky-400/35 px-2 py-0.5 text-[10px] font-bold text-sky-200">
                                  <ShieldCheck className="h-3 w-3" />
                                  <span className="translate-y-[0.5px]">ADMIN</span>
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-white/45">
                              {formatRelativeThai(post.createdAt)}
                              {post.editedAt ? " · แก้ไขแล้ว" : ""}
                            </p>
                          </div>
                        </div>
                      </UserProfileCardTrigger>
                    ) : (
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-lg"
                          style={{
                            borderColor: `${post.authorGuestColor || "#6366f1"}66`,
                            backgroundColor: `${post.authorGuestColor || "#6366f1"}22`,
                          }}
                        >
                          {post.authorGuestEmoji || "👾"}
                        </div>
                        <div className="min-w-0">
                          <span className="text-sm font-bold text-white/95 block truncate">
                            {post.authorName}
                          </span>
                          <p className="text-[11px] text-white/45">
                            {formatRelativeThai(post.createdAt)}
                            {post.editedAt ? " · แก้ไขแล้ว" : ""}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Badges & Owner/Admin Controls */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    {post.pinned && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/40 bg-amber-500/15 px-2.5 py-1 text-[11px] font-bold text-amber-200 leading-none">
                        <Pin className="h-3 w-3" />
                        <span className="translate-y-[1px]">ปักหมุด</span>
                      </span>
                    )}
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-semibold leading-none ${
                        CATEGORY_STYLE[post.category] || CATEGORY_STYLE["พูดคุยทั่วไป"]
                      }`}
                    >
                      <span className="translate-y-[1px]">{post.category}</span>
                    </span>

                    {isAdmin && (
                      <button
                        type="button"
                        data-sfx-mute="true"
                        onClick={() => void handleTogglePin(post.id)}
                        title={post.pinned ? "เลิกปักหมุด" : "ปักหมุดโพสต์"}
                        className={`flex h-7 w-7 items-center justify-center rounded-full border transition cursor-pointer ${
                          post.pinned
                            ? "border-amber-400/50 bg-amber-500/20 text-amber-200"
                            : "border-white/10 bg-white/[0.04] text-white/55 hover:text-white"
                        }`}
                      >
                        <Pin className="h-3.5 w-3.5" />
                      </button>
                    )}

                    {post.canEdit && (
                      <button
                        type="button"
                        onClick={() =>
                          isEditingThisPost ? setEditingPostId(null) : startEditPost(post)
                        }
                        title="แก้ไขโพสต์"
                        className={`flex h-7 w-7 items-center justify-center rounded-full border transition cursor-pointer ${
                          isEditingThisPost
                            ? "border-sky-400/60 bg-sky-500/20 text-sky-200"
                            : "border-white/10 bg-white/[0.04] text-white/50 hover:border-sky-400/45 hover:bg-sky-500/18 hover:text-sky-200"
                        }`}
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                    )}

                    {post.canDelete && (
                      <button
                        type="button"
                        data-sfx-mute="true"
                        onClick={() => void handleDeletePost(post.id)}
                        title="ลบโพสต์"
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/50 hover:border-rose-400/40 hover:bg-rose-500/20 hover:text-rose-200 transition cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Post Content OR Inline Edit Form */}
                {isEditingThisPost ? (
                  <div className="mt-4 space-y-2.5 rounded-2xl border border-sky-400/30 bg-black/40 p-3.5">
                    <div className="flex flex-wrap gap-1.5">
                      {CATEGORIES.map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setEditPostCat(cat)}
                          className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border transition cursor-pointer ${
                            editPostCat === cat
                              ? "border-sky-400/70 bg-sky-500/25 text-white"
                              : "border-white/10 bg-white/[0.04] text-white/60"
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                    <input
                      type="text"
                      value={editPostTitle}
                      onChange={(e) => setEditPostTitle(e.target.value)}
                      placeholder="หัวข้อโพสต์ (ไม่ใส่ก็ได้)"
                      maxLength={120}
                      className="w-full rounded-xl border border-white/12 bg-black/40 px-3 py-2 text-sm font-semibold text-white outline-none focus:border-sky-400/60"
                    />
                    <textarea
                      rows={3}
                      value={editPostText}
                      onChange={(e) => setEditPostText(e.target.value)}
                      maxLength={3000}
                      className="w-full rounded-xl border border-white/12 bg-black/40 px-3 py-2 text-sm text-white outline-none focus:border-sky-400/60"
                    />
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingPostId(null)}
                        className="px-3.5 py-1.5 rounded-full bg-white/[0.06] text-xs font-semibold text-white/75 hover:text-white cursor-pointer"
                      >
                        ยกเลิก
                      </button>
                      <button
                        type="button"
                        disabled={editSaving}
                        onClick={() => void handleSaveEditPost(post.id)}
                        className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-sky-500 hover:bg-sky-400 text-[#04101d] text-xs font-bold cursor-pointer disabled:opacity-50"
                      >
                        <Check className="h-3.5 w-3.5" />
                        <span>{editSaving ? "กำลังบันทึก..." : "บันทึกการแก้ไข"}</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="mt-4">
                    {post.title && (
                      <h2 className="text-base sm:text-lg font-bold text-white leading-snug mb-1.5">
                        {post.title}
                      </h2>
                    )}
                    {post.text && (
                      <p className="whitespace-pre-wrap break-words text-sm sm:text-[15px] leading-relaxed text-white/88">
                        {renderTextWithLinks(post.text)}
                      </p>
                    )}
                  </div>
                )}

                {/* Visual Media Showcase */}
                {visualMedia.length > 0 && (
                  <div
                    className={`mt-4 grid gap-2.5 ${
                      visualMedia.length === 1 ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2"
                    }`}
                  >
                    {visualMedia.map((m) => (
                      <div
                        key={m.id}
                        className="overflow-hidden rounded-2xl border border-white/[0.1] bg-black/55"
                      >
                        {m.kind === "image" && (
                          <button
                            type="button"
                            onClick={() => {
                              playUiSound("modal_open");
                              setLightboxUrl(m.url);
                            }}
                            className="block w-full cursor-zoom-in group"
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={m.url}
                              alt={m.name || "board image"}
                              className={`w-full transition duration-300 group-hover:scale-[1.015] ${
                                visualMedia.length === 1
                                  ? "max-h-[540px] object-contain bg-black/40"
                                  : "aspect-video object-contain bg-black/40"
                              }`}
                            />
                          </button>
                        )}
                        {m.kind === "video" && (
                          <video
                            src={m.url}
                            controls
                            playsInline
                            preload="metadata"
                            className="w-full max-h-[500px] bg-black"
                          />
                        )}
                        {m.kind === "embed" && (
                          <div className="relative aspect-video w-full bg-black">
                            <iframe
                              src={m.url}
                              title="Embedded video"
                              className="absolute inset-0 h-full w-full"
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen
                            />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {/* Downloadable Attached General Files */}
                {fileMedia.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {fileMedia.map((f) => (
                      <a
                        key={f.id}
                        href={f.url}
                        download={f.name || "file"}
                        data-sfx="download_start"
                        className="inline-flex items-center gap-2.5 rounded-2xl border border-sky-400/30 bg-sky-500/10 hover:bg-sky-500/18 px-3.5 py-2 text-xs text-white transition"
                      >
                        <FileText className="h-4 w-4 text-sky-300 shrink-0" />
                        <span className="font-semibold max-w-[220px] truncate">
                          {f.name || "ไฟล์แนบ"}
                        </span>
                        {f.size ? (
                          <span className="text-[10.5px] font-mono text-white/55">
                            {formatFileSize(f.size)}
                          </span>
                        ) : null}
                        <Download className="h-3.5 w-3.5 text-sky-300 shrink-0" />
                      </a>
                    ))}
                  </div>
                )}

                {/* Action Footer (Like & Comments) */}
                <div className="mt-4 flex items-center gap-2.5 pt-3.5 border-t border-white/[0.08]">
                  <motion.button
                    type="button"
                    data-sfx-mute="true"
                    whileTap={{ scale: 0.9 }}
                    onClick={() => void handleToggleLike(post.id)}
                    className={`relative inline-flex items-center justify-center gap-2 rounded-full border px-4 py-2 text-xs font-bold leading-none transition cursor-pointer ${
                      post.likedByMe
                        ? "border-rose-400/55 bg-gradient-to-r from-rose-500/25 to-pink-500/25 text-rose-200 shadow-[0_0_18px_rgba(244,63,94,0.3)]"
                        : "border-white/[0.12] bg-white/[0.04] text-white/75 hover:bg-white/[0.09] hover:text-white"
                    }`}
                  >
                    <motion.span
                      key={post.likedByMe ? `liked-${sparkKey}` : "idle"}
                      initial={post.likedByMe ? { scale: 1.45 } : false}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 520, damping: 18 }}
                      className="inline-flex"
                    >
                      <Heart
                        className={`h-3.5 w-3.5 ${
                          post.likedByMe ? "fill-rose-400 text-rose-400" : ""
                        }`}
                      />
                    </motion.span>
                    <span className="translate-y-[1px]">
                      {post.likes > 0 ? post.likes : "ถูกใจ"}
                    </span>

                    <AnimatePresence>
                      {sparkKey > 0 && Date.now() - sparkKey < 850 && (
                        <motion.span
                          key={sparkKey}
                          initial={{ opacity: 1, y: 0, scale: 0.8 }}
                          animate={{ opacity: 0, y: -22, scale: 1.15 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.55 }}
                          className="pointer-events-none absolute -top-2 right-2 text-[11px] font-black text-rose-300"
                        >
                          +1
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.button>

                  <button
                    type="button"
                    onClick={() =>
                      setOpenComments((prev) => ({
                        ...prev,
                        [post.id]: !commentsExpanded,
                      }))
                    }
                    className={`inline-flex items-center justify-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold leading-none transition cursor-pointer ${
                      commentsExpanded
                        ? "border-indigo-400/40 bg-indigo-500/18 text-indigo-100"
                        : "border-white/[0.12] bg-white/[0.04] text-white/75 hover:bg-white/[0.09] hover:text-white"
                    }`}
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span className="translate-y-[1px]">
                      {post.comments.length > 0
                        ? `${post.comments.length} คอมเมนต์`
                        : "คอมเมนต์"}
                    </span>
                  </button>
                </div>

                {/* Comments Drawer */}
                <AnimatePresence initial={false}>
                  {commentsExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.24 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-4 space-y-3 pt-3.5 border-t border-white/[0.07]">
                        {post.comments.map((cmt) => {
                          const cKey = `${post.id}:${cmt.id}`;
                          const isEditingCmt = editingCommentKey === cKey;
                          return (
                            <div
                              key={cmt.id}
                              className="flex items-start gap-2.5 rounded-2xl border border-white/[0.07] bg-black/30 px-3.5 py-2.5"
                            >
                              {!cmt.authorIsGuest && cmt.authorAvatar ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                  src={cmt.authorAvatar}
                                  alt={cmt.authorName}
                                  className="mt-0.5 h-7 w-7 rounded-full object-cover border border-white/15 shrink-0"
                                />
                              ) : (
                                <div
                                  className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs"
                                  style={{
                                    borderColor: `${cmt.authorGuestColor || "#6366f1"}66`,
                                    backgroundColor: `${cmt.authorGuestColor || "#6366f1"}22`,
                                  }}
                                >
                                  {cmt.authorGuestEmoji || "👾"}
                                </div>
                              )}

                              <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <div className="flex items-center gap-1.5 min-w-0">
                                    <span className="text-xs font-bold text-white/95 truncate">
                                      {cmt.authorName}
                                    </span>
                                    {cmt.isAdmin && (
                                      <span className="rounded-full bg-sky-500/20 border border-sky-400/35 px-1.5 py-0.5 text-[9px] font-bold text-sky-200 leading-none">
                                        ADMIN
                                      </span>
                                    )}
                                    <span className="text-[10px] text-white/40">
                                      {formatRelativeThai(cmt.createdAt)}
                                      {cmt.editedAt ? " · แก้ไขแล้ว" : ""}
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-1.5">
                                    {cmt.canEdit && (
                                      <button
                                        type="button"
                                        onClick={() => {
                                          if (isEditingCmt) {
                                            setEditingCommentKey(null);
                                          } else {
                                            setEditingCommentKey(cKey);
                                            setEditCommentText(cmt.text);
                                          }
                                        }}
                                        title="แก้ไขคอมเมนต์"
                                        className="text-white/35 hover:text-sky-300 transition cursor-pointer"
                                      >
                                        <Pencil className="h-3 w-3" />
                                      </button>
                                    )}
                                    {cmt.canDelete && (
                                      <button
                                        type="button"
                                        data-sfx-mute="true"
                                        onClick={() => void handleDeleteComment(post.id, cmt.id)}
                                        title="ลบคอมเมนต์"
                                        className="text-white/35 hover:text-rose-300 transition cursor-pointer"
                                      >
                                        <Trash2 className="h-3 w-3" />
                                      </button>
                                    )}
                                  </div>
                                </div>

                                {isEditingCmt ? (
                                  <div className="mt-1.5 flex items-center gap-1.5">
                                    <input
                                      type="text"
                                      value={editCommentText}
                                      onChange={(e) => setEditCommentText(e.target.value)}
                                      onKeyDown={(e) => {
                                        if (e.key === "Enter") {
                                          e.preventDefault();
                                          void handleSaveEditComment(post.id, cmt.id);
                                        }
                                      }}
                                      className="flex-1 rounded-xl border border-sky-400/45 bg-black/50 px-3 py-1 text-xs text-white outline-none"
                                    />
                                    <button
                                      type="button"
                                      onClick={() => void handleSaveEditComment(post.id, cmt.id)}
                                      className="px-2.5 py-1 rounded-lg bg-sky-500 text-[#03101e] text-[11px] font-bold cursor-pointer"
                                    >
                                      บันทึก
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setEditingCommentKey(null)}
                                      className="px-2 py-1 rounded-lg bg-white/10 text-[11px] text-white/75 cursor-pointer"
                                    >
                                      ยกเลิก
                                    </button>
                                  </div>
                                ) : (
                                  cmt.text && (
                                    <p className="mt-1 whitespace-pre-wrap break-words text-xs sm:text-[13px] leading-relaxed text-white/85">
                                      {renderTextWithLinks(cmt.text)}
                                    </p>
                                  )
                                )}

                                {cmt.image && (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      playUiSound("modal_open");
                                      setLightboxUrl(cmt.image!);
                                    }}
                                    className="mt-2 block overflow-hidden rounded-xl border border-white/15 cursor-zoom-in"
                                  >
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                      src={cmt.image}
                                      alt="comment attachment"
                                      className="max-h-56 max-w-full object-contain bg-black/40"
                                    />
                                  </button>
                                )}

                                {cmt.attachment && cmt.attachment.kind === "file" && (
                                  <a
                                    href={cmt.attachment.dataUrl}
                                    download={cmt.attachment.name}
                                    data-sfx="download_start"
                                    className="mt-2 inline-flex items-center gap-2 rounded-xl border border-sky-400/30 bg-sky-500/10 hover:bg-sky-500/18 px-3 py-1.5 text-[11.5px] text-white transition"
                                  >
                                    <FileText className="h-3.5 w-3.5 text-sky-300 shrink-0" />
                                    <span className="font-medium truncate max-w-[180px]">
                                      {cmt.attachment.name}
                                    </span>
                                    <span className="text-[10px] font-mono text-white/50">
                                      {formatFileSize(cmt.attachment.size)}
                                    </span>
                                    <Download className="h-3 w-3 text-sky-300 shrink-0" />
                                  </a>
                                )}
                              </div>
                            </div>
                          );
                        })}

                        {/* Comment Input Row (Supports Drag-and-Drop Image or Any File!) */}
                        <div
                          onDragOver={(e) => {
                            e.preventDefault();
                            setCommentDragOver((prev) => ({ ...prev, [post.id]: true }));
                          }}
                          onDragLeave={() =>
                            setCommentDragOver((prev) => ({ ...prev, [post.id]: false }))
                          }
                          onDrop={(e) => {
                            e.preventDefault();
                            setCommentDragOver((prev) => ({ ...prev, [post.id]: false }));
                            const file = e.dataTransfer?.files?.[0];
                            if (file) void handleAttachCommentFile(post.id, file);
                          }}
                          className={`space-y-2 rounded-2xl transition ${
                            commentDragOver[post.id]
                              ? "ring-2 ring-sky-400/60 bg-sky-500/10 p-1.5"
                              : ""
                          }`}
                        >
                          {commentAttachments[post.id] && (
                            <div className="relative inline-flex items-center gap-2 overflow-hidden rounded-xl border border-white/15 bg-black/50 p-1.5 pr-12">
                              {commentAttachments[post.id]!.kind === "image" ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                  src={commentAttachments[post.id]!.dataUrl}
                                  alt="comment preview"
                                  className="h-20 w-auto rounded-lg object-contain"
                                />
                              ) : (
                                <div className="flex items-center gap-2 px-2 py-1 text-xs text-white">
                                  <FileText className="h-4 w-4 text-sky-300" />
                                  <span className="truncate max-w-[180px]">
                                    {commentAttachments[post.id]!.name}
                                  </span>
                                </div>
                              )}
                              <button
                                type="button"
                                onClick={() =>
                                  setCommentAttachments((prev) => ({
                                    ...prev,
                                    [post.id]: undefined,
                                  }))
                                }
                                className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-full bg-black/80 px-2 py-0.5 text-[10px] font-semibold text-rose-200 hover:bg-rose-500/80 hover:text-white cursor-pointer"
                              >
                                ลบ
                              </button>
                            </div>
                          )}

                          <div className="flex items-center gap-2">
                            <input
                              ref={(el) => {
                                commentFileRefs.current[post.id] = el;
                              }}
                              type="file"
                              className="hidden"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) void handleAttachCommentFile(post.id, file);
                                e.target.value = "";
                              }}
                            />
                            <button
                              type="button"
                              onClick={() => commentFileRefs.current[post.id]?.click()}
                              title="แนบรูปหรือไฟล์ในคอมเมนต์ (ลากวางก็ได้)"
                              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.05] text-white/70 hover:bg-white/[0.12] hover:text-sky-300 transition cursor-pointer"
                            >
                              <Paperclip className="h-4 w-4" />
                            </button>

                            <input
                              type="text"
                              value={commentDrafts[post.id] || ""}
                              onChange={(e) =>
                                setCommentDrafts((prev) => ({
                                  ...prev,
                                  [post.id]: e.target.value,
                                }))
                              }
                              onPaste={(e) => {
                                const items = Array.from(e.clipboardData?.items || []);
                                for (const item of items) {
                                  if (item.kind === "file") {
                                    const f = item.getAsFile();
                                    if (f) {
                                      e.preventDefault();
                                      void handleAttachCommentFile(post.id, f);
                                      break;
                                    }
                                  }
                                }
                              }}
                              onKeyDown={(e) => {
                                if (e.key === "Enter" && !e.shiftKey) {
                                  e.preventDefault();
                                  void handleSubmitComment(post.id);
                                }
                              }}
                              maxLength={1200}
                              placeholder="เขียนคอมเมนต์... (ลากวางไฟล์ หรือกด Ctrl+V วางรูปได้)"
                              className="h-9 flex-1 min-w-0 rounded-full border border-white/[0.11] bg-black/40 px-4 text-xs sm:text-sm text-white placeholder:text-white/38 outline-none focus:border-indigo-400/60"
                            />

                            <button
                              type="button"
                              data-sfx-mute="true"
                              disabled={
                                Boolean(commentBusy[post.id]) ||
                                (!(commentDrafts[post.id] || "").trim() &&
                                  !commentAttachments[post.id])
                              }
                              onClick={() => void handleSubmitComment(post.id)}
                              className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-full bg-indigo-500/90 hover:bg-indigo-500 px-4 text-xs font-bold text-white leading-none disabled:opacity-40 transition cursor-pointer"
                            >
                              {commentBusy[post.id] ? (
                                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                              ) : (
                                <Send className="h-3.5 w-3.5" />
                              )}
                              <span className="translate-y-[1px]">ส่ง</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })
        )}
      </div>

      {/* Clean Fullscreen Image Lightbox (click backdrop or press Esc to close — no X button) */}
      <AnimatePresence>
        {lightboxUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              playUiSound("modal_close");
              setLightboxUrl(null);
            }}
            className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-black/88 p-4 sm:p-8 backdrop-blur-xl cursor-zoom-out"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <motion.img
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              src={lightboxUrl}
              alt="Full preview"
              onClick={(e) => e.stopPropagation()}
              className="max-h-[84vh] max-w-[92vw] rounded-2xl object-contain shadow-[0_24px_80px_rgba(0,0,0,0.75)] cursor-default"
            />
            <span className="mt-4 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs text-white/75 backdrop-blur-md">
              คลิกพื้นที่ว่างหรือกด Esc เพื่อปิด
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
