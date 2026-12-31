"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { MusicTrack, PublicGoogleUser, UserProfileData } from "@/data/types";
import { MODS } from "@/data/mods";
import { getUpdatedModFeed } from "@/lib/updates";

const EMPTY_PROFILE: UserProfileData = {
  followedMods: [],
  followedCollections: [],
  downloadedMods: [],
  usedMods: [],
  browserNotifications: false,
  notifyOnModUpdate: true,
  notifyOnCollectionUpdate: true,
  notifyOnRequestStatus: true,
  notifyOnBugStatus: true,
  notifiedUpdateIds: [],
  knownSubmissionStatuses: {},
  bio: "",
  cardAccent: "sapphire",
  ageVerified18: false,
  musicSource: "admin",
  userPlaylist: [],
  autoPlayMusic: false,
  showNameOnRequests: true,
  showNameOnBugs: true,
  updatedAt: "",
};

const LS_AUTOPLAY_PREF = "mt_bgm_autoplay_pref";
const SS_GUEST_AGE_18 = "mt_guest_age_verified_18";

const COLLECTION_SLUGS_MAP: Record<string, (m: (typeof MODS)[number]) => boolean> = {
  "ddlc-proofs": (m) => m.series?.id === "doki-doki-literature-club",
  "fears-to-fathom": (m) => m.series?.id === "fears-to-fathom",
  "popular-vault": (m) => Boolean(m.featured),
  "night-reels": (m) => m.genres.includes("สยองขวัญ"),
};

interface UserAuthContextValue {
  user: PublicGoogleUser | null;
  displayName: string;
  displayAvatar?: string;
  profile: UserProfileData;
  ageVerified18: boolean;
  configured: boolean;
  loading: boolean;
  signInWithGoogle: (nextPath?: string) => void;
  signOut: () => Promise<void>;
  refreshUser: () => Promise<void>;
  confirmAgeVerified18: () => Promise<void>;
  resetAgeVerified18: () => Promise<void>;
  toggleFollowMod: (slug: string) => Promise<{ ok: boolean; followed?: boolean; requiresAuth?: boolean }>;
  toggleFollowCollection: (
    collectionId: string
  ) => Promise<{ ok: boolean; followed?: boolean; requiresAuth?: boolean }>;
  recordModDownload: (slug: string) => Promise<void>;
  recordModUsed: (slug: string) => Promise<void>;
  updateProfileSettings: (patch: {
    browserNotifications?: boolean;
    notifyOnModUpdate?: boolean;
    notifyOnCollectionUpdate?: boolean;
    notifyOnRequestStatus?: boolean;
    notifyOnBugStatus?: boolean;
    displayName?: string;
    bio?: string;
    customAvatar?: string;
    cardAccent?: UserProfileData["cardAccent"];
    ageVerified18?: boolean;
    musicSource?: "admin" | "user";
    userPlaylist?: MusicTrack[];
    autoPlayMusic?: boolean;
    showNameOnRequests?: boolean;
    showNameOnBugs?: boolean;
  }) => Promise<void>;
  requestBrowserNotificationPermission: () => Promise<NotificationPermission | "unsupported">;
}

const UserAuthContext = createContext<UserAuthContextValue>({
  user: null,
  displayName: "",
  displayAvatar: undefined,
  profile: EMPTY_PROFILE,
  ageVerified18: false,
  configured: false,
  loading: false,
  signInWithGoogle: () => {},
  signOut: async () => {},
  refreshUser: async () => {},
  confirmAgeVerified18: async () => {},
  resetAgeVerified18: async () => {},
  toggleFollowMod: async () => ({ ok: false, requiresAuth: true }),
  toggleFollowCollection: async () => ({ ok: false, requiresAuth: true }),
  recordModDownload: async () => {},
  recordModUsed: async () => {},
  updateProfileSettings: async () => {},
  requestBrowserNotificationPermission: async () => "unsupported",
});

interface UserAuthProviderProps {
  initialUser?: PublicGoogleUser | null;
  configured: boolean;
  children: ReactNode;
}

export function UserAuthProvider({
  initialUser = null,
  configured: initialConfigured,
  children,
}: UserAuthProviderProps) {
  const [user, setUser] = useState<PublicGoogleUser | null>(initialUser);
  const [profile, setProfile] = useState<UserProfileData>(EMPTY_PROFILE);
  const [configured, setConfigured] = useState<boolean>(initialConfigured);
  const [loading, setLoading] = useState(false);
  const [guestAge18, setGuestAge18] = useState(false);
  const checkedUpdatesRef = useRef(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(SS_GUEST_AGE_18) === "1") {
        setGuestAge18(true);
      }
    } catch {
      // ignore
    }
  }, []);

  const loadProfile = useCallback(async () => {
    try {
      const res = await fetch("/api/user/profile", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as { ok?: boolean; profile?: UserProfileData };
      if (data.ok && data.profile) setProfile(data.profile);
    } catch {
      // ignore
    }
  }, []);

  const refreshUser = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/me", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as {
        configured?: boolean;
        user?: PublicGoogleUser | null;
      };
      if (typeof data.configured === "boolean") setConfigured(data.configured);
      const nextUser = data.user ?? null;
      setUser(nextUser);
      if (nextUser) {
        await loadProfile();
      } else {
        setProfile(EMPTY_PROFILE);
      }
    } catch {
      // Non-blocking optional auth
    }
  }, [loadProfile]);

  useEffect(() => {
    if (!initialUser) {
      void refreshUser();
    } else {
      void loadProfile();
    }
  }, [initialUser, refreshUser, loadProfile]);

  const requestBrowserNotificationPermission = useCallback(async (): Promise<
    NotificationPermission | "unsupported"
  > => {
    if (typeof window === "undefined" || !("Notification" in window)) {
      return "unsupported";
    }
    let perm: NotificationPermission = Notification.permission;
    if (perm === "default") {
      try {
        perm = await Notification.requestPermission();
      } catch {
        return "denied";
      }
    }
    if (perm === "granted") {
      try {
        new Notification("MaTaReaL ม็อดไทย", {
          body: "เปิดแจ้งเตือนอัปเดตม็อดและคอลเล็กชันที่ติดตามเรียบร้อยแล้ว",
          icon: "/brand/icon-192.png",
        });
      } catch {
        // ignore notification errors on restricted browsers
      }
      if (user) {
        try {
          const res = await fetch("/api/user/profile", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ action: "update_settings", browserNotifications: true }),
          });
          const data = (await res.json()) as { ok?: boolean; profile?: UserProfileData };
          if (data.ok && data.profile) setProfile(data.profile);
        } catch {
          // ignore
        }
      }
    }
    return perm;
  }, [user]);

  // Trigger real Browser Notifications when followed mods/collections have new updates!
  useEffect(() => {
    if (!user || checkedUpdatesRef.current) return;
    if (typeof window === "undefined" || !("Notification" in window)) return;
    if (Notification.permission !== "granted" || !profile.browserNotifications) return;

    const totalFollowed = profile.followedMods.length + profile.followedCollections.length;
    if (totalFollowed === 0) return;

    checkedUpdatesRef.current = true;
    const feed = getUpdatedModFeed(MODS);
    const alreadyNotified = new Set(profile.notifiedUpdateIds);
    const newlyNotifiedIds: string[] = [];

    for (const item of feed) {
      if (alreadyNotified.has(item.update.id)) continue;
      const modEntry = MODS.find((m) => m.slug === item.slug);
      if (!modEntry) continue;

      const matchesMod =
        profile.notifyOnModUpdate && profile.followedMods.includes(item.slug);
      const matchesCol =
        profile.notifyOnCollectionUpdate &&
        profile.followedCollections.some((cid) => COLLECTION_SLUGS_MAP[cid]?.(modEntry));

      if (matchesMod || matchesCol) {
        newlyNotifiedIds.push(item.update.id);
        try {
          const n = new Notification(`อัปเดตม็อดไทย: ${item.gameTitle} ${item.update.version}`, {
            body: item.update.summary,
            icon: "/brand/icon-192.png",
          });
          n.onclick = () => {
            window.focus();
            window.location.href = `/mods/${item.slug}`;
          };
        } catch {
          // ignore
        }
      }
    }

    if (newlyNotifiedIds.length > 0) {
      void fetch("/api/user/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "update_settings",
          notifiedUpdateIds: newlyNotifiedIds,
        }),
      });
    }
  }, [user, profile]);

  const signInWithGoogle = useCallback((nextPath?: string) => {
    const target =
      nextPath ||
      (typeof window !== "undefined"
        ? `${window.location.pathname}${window.location.search}`
        : "/");
    window.location.href = `/api/auth/google?next=${encodeURIComponent(target)}`;
  }, []);

  const signOut = useCallback(async () => {
    setLoading(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      setUser(null);
      setProfile(EMPTY_PROFILE);
      checkedUpdatesRef.current = false;
    } finally {
      setLoading(false);
    }
  }, []);

  const maybePromptNotificationsOnFirstFollow = useCallback(
    async (wasEmpty: boolean) => {
      if (!wasEmpty) return;
      if (typeof window === "undefined" || !("Notification" in window)) return;
      if (Notification.permission === "default") {
        await requestBrowserNotificationPermission();
      }
    },
    [requestBrowserNotificationPermission]
  );

  const toggleFollowMod = useCallback(
    async (slug: string) => {
      if (!user) return { ok: false, requiresAuth: true };
      const hadAnyFollow =
        profile.followedMods.length + profile.followedCollections.length > 0;
      try {
        const res = await fetch("/api/user/profile", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "toggle_follow_mod", slug }),
        });
        const data = (await res.json()) as {
          ok?: boolean;
          followed?: boolean;
          profile?: UserProfileData;
        };
        if (data.ok && data.profile) {
          setProfile(data.profile);
          if (data.followed) {
            await maybePromptNotificationsOnFirstFollow(!hadAnyFollow);
          }
          return { ok: true, followed: data.followed };
        }
      } catch {
        // ignore
      }
      return { ok: false };
    },
    [user, profile, maybePromptNotificationsOnFirstFollow]
  );

  const toggleFollowCollection = useCallback(
    async (collectionId: string) => {
      if (!user) return { ok: false, requiresAuth: true };
      const hadAnyFollow =
        profile.followedMods.length + profile.followedCollections.length > 0;
      try {
        const res = await fetch("/api/user/profile", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "toggle_follow_collection", collectionId }),
        });
        const data = (await res.json()) as {
          ok?: boolean;
          followed?: boolean;
          profile?: UserProfileData;
        };
        if (data.ok && data.profile) {
          setProfile(data.profile);
          if (data.followed) {
            await maybePromptNotificationsOnFirstFollow(!hadAnyFollow);
          }
          return { ok: true, followed: data.followed };
        }
      } catch {
        // ignore
      }
      return { ok: false };
    },
    [user, profile, maybePromptNotificationsOnFirstFollow]
  );

  const recordModDownload = useCallback(
    async (slug: string) => {
      if (!user) return;
      try {
        const res = await fetch("/api/user/profile", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "record_download", slug }),
        });
        const data = (await res.json()) as { ok?: boolean; profile?: UserProfileData };
        if (data.ok && data.profile) setProfile(data.profile);
      } catch {
        // ignore
      }
    },
    [user]
  );

  const recordModUsed = useCallback(
    async (slug: string) => {
      if (!user) return;
      try {
        const res = await fetch("/api/user/profile", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "record_used", slug }),
        });
        const data = (await res.json()) as { ok?: boolean; profile?: UserProfileData };
        if (data.ok && data.profile) setProfile(data.profile);
      } catch {
        // ignore
      }
    },
    [user]
  );

  // Sync autoPlayMusic & personal playlist preference ONLY after real profile has loaded
  useEffect(() => {
    if (loading) return;
    if (!user) {
      window.dispatchEvent(
        new CustomEvent("matareal-user-music", {
          detail: { source: "admin", tracks: [] },
        })
      );
      return;
    }
    try {
      localStorage.setItem(LS_AUTOPLAY_PREF, profile.autoPlayMusic ? "1" : "0");
    } catch {
      // ignore
    }
    window.dispatchEvent(
      new CustomEvent("matareal-user-prefs", {
        detail: { autoPlayMusic: profile.autoPlayMusic },
      })
    );
    window.dispatchEvent(
      new CustomEvent("matareal-user-music", {
        detail: {
          source:
            profile.musicSource === "user" && (profile.userPlaylist?.length || 0) > 0
              ? "user"
              : "admin",
          tracks: profile.userPlaylist || [],
        },
      })
    );
  }, [loading, user, profile.autoPlayMusic, profile.musicSource, profile.userPlaylist]);

  const updateProfileSettings = useCallback(
    async (patch: {
      browserNotifications?: boolean;
      notifyOnModUpdate?: boolean;
      notifyOnCollectionUpdate?: boolean;
      notifyOnRequestStatus?: boolean;
      notifyOnBugStatus?: boolean;
      displayName?: string;
      bio?: string;
      customAvatar?: string;
      cardAccent?: UserProfileData["cardAccent"];
      ageVerified18?: boolean;
      musicSource?: "admin" | "user";
      userPlaylist?: MusicTrack[];
      autoPlayMusic?: boolean;
      showNameOnRequests?: boolean;
      showNameOnBugs?: boolean;
    }) => {
      if (!user) return;
      try {
        const res = await fetch("/api/user/profile", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "update_settings", ...patch }),
        });
        const data = (await res.json()) as { ok?: boolean; profile?: UserProfileData };
        if (data.ok && data.profile) setProfile(data.profile);
      } catch {
        // ignore
      }
    },
    [user]
  );

  const confirmAgeVerified18 = useCallback(async () => {
    setGuestAge18(true);
    try {
      sessionStorage.setItem(SS_GUEST_AGE_18, "1");
    } catch {
      // ignore
    }
    if (user) {
      await updateProfileSettings({ ageVerified18: true });
    }
  }, [user, updateProfileSettings]);

  const resetAgeVerified18 = useCallback(async () => {
    setGuestAge18(false);
    try {
      sessionStorage.removeItem(SS_GUEST_AGE_18);
    } catch {
      // ignore
    }
    if (user) {
      await updateProfileSettings({ ageVerified18: false });
    }
  }, [user, updateProfileSettings]);

  const ageVerified18 = user ? Boolean(profile.ageVerified18) : guestAge18;
  const displayName = profile.displayName || user?.name || "";
  const displayAvatar = profile.customAvatar || user?.picture;

  const value = useMemo(
    () => ({
      user,
      displayName,
      displayAvatar,
      profile,
      ageVerified18,
      configured,
      loading,
      signInWithGoogle,
      signOut,
      refreshUser,
      confirmAgeVerified18,
      resetAgeVerified18,
      toggleFollowMod,
      toggleFollowCollection,
      recordModDownload,
      recordModUsed,
      updateProfileSettings,
      requestBrowserNotificationPermission,
    }),
    [
      user,
      displayName,
      displayAvatar,
      profile,
      ageVerified18,
      configured,
      loading,
      signInWithGoogle,
      signOut,
      refreshUser,
      confirmAgeVerified18,
      resetAgeVerified18,
      toggleFollowMod,
      toggleFollowCollection,
      recordModDownload,
      recordModUsed,
      updateProfileSettings,
      requestBrowserNotificationPermission,
    ]
  );

  return (
    <UserAuthContext.Provider value={value}>{children}</UserAuthContext.Provider>
  );
}

export function useUserAuth() {
  return useContext(UserAuthContext);
}
