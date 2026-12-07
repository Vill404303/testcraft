"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { User } from "@supabase/supabase-js";
import {
  GUILD_TITLES,
  LEVEL_TABLE,
  QA_CHEATSHEETS,
  getLevelFromXp,
  getLevelProgressPercent,
} from "@/data/progression";
import { getSupabaseBrowserClient, isSupabaseConfigured } from "@/lib/supabase/client";

export interface SavedBugReport {
  caseSlug: string;
  bugId: string;
  title: string;
  area: string;
  severity: string;
  priority: string;
  stepsAndNotes: string;
  triageScore: number;
  createdAt: string;
}

export interface ProgressState {
  xp: number;
  coins: number;
  equippedTitle: string;
  unlockedTitles: string[];
  unlockedCheatsheets: string[];
  completedLessons: string[];
  completedBvaLabs: string[];
  foundBugs: string[]; // format: `${caseSlug}:${bugId}`
  bugReports: SavedBugReport[];
  completedAutomation: string[];
  completedApiMissions: string[];
  trialQuestDone: boolean;
}

export interface ToastNotice {
  id: number;
  kind: "xp" | "levelup" | "coin" | "info";
  title: string;
  description: string;
}

const STORAGE_KEY = "testcraft_progress_v1";
const OWNER_KEY = "testcraft_progress_owner_v1";
const THEME_KEY = "testcraft_theme_v1";

const DEFAULT_PROGRESS: ProgressState = {
  xp: 0,
  coins: 0,
  equippedTitle: "apprentice_tester",
  unlockedTitles: ["apprentice_tester"],
  unlockedCheatsheets: [],
  completedLessons: [],
  completedBvaLabs: [],
  foundBugs: [],
  bugReports: [],
  completedAutomation: [],
  completedApiMissions: [],
  trialQuestDone: false,
};

function mergeUnique(a: string[], b: string[]): string[] {
  return Array.from(new Set([...a, ...b]));
}

function mergeProgress(local: ProgressState, remote: Partial<ProgressState>): ProgressState {
  const mergedXp = Math.max(local.xp, remote.xp ?? 0);
  const mergedCoins = Math.max(local.coins, remote.coins ?? 0);
  return {
    xp: mergedXp,
    coins: mergedCoins,
    equippedTitle: remote.equippedTitle || local.equippedTitle || "apprentice_tester",
    unlockedTitles: mergeUnique(local.unlockedTitles, remote.unlockedTitles ?? ["apprentice_tester"]),
    unlockedCheatsheets: mergeUnique(local.unlockedCheatsheets, remote.unlockedCheatsheets ?? []),
    completedLessons: mergeUnique(local.completedLessons, remote.completedLessons ?? []),
    completedBvaLabs: mergeUnique(local.completedBvaLabs, remote.completedBvaLabs ?? []),
    foundBugs: mergeUnique(local.foundBugs, remote.foundBugs ?? []),
    bugReports: local.bugReports,
    completedAutomation: mergeUnique(local.completedAutomation, remote.completedAutomation ?? []),
    completedApiMissions: mergeUnique(local.completedApiMissions, remote.completedApiMissions ?? []),
    trialQuestDone: Boolean(local.trialQuestDone || remote.trialQuestDone),
  };
}

interface ProgressContextValue {
  progress: ProgressState;
  levelInfo: ReturnType<typeof getLevelFromXp>;
  levelPercent: number;
  equippedTitleObj: (typeof GUILD_TITLES)[number];
  theme: "dark" | "light";
  toggleTheme: () => void;
  user: User | null;
  supabaseReady: boolean;
  syncStatus: "guest" | "syncing" | "synced";
  toasts: ToastNotice[];
  dismissToast: (id: number) => void;
  completeTrialQuest: () => boolean;
  completeLesson: (slug: string, xpReward: number) => boolean;
  completeBvaLab: (labId: string, xpReward: number, bonusCoins?: number) => boolean;
  recordBugFound: (report: Omit<SavedBugReport, "createdAt">, xpReward: number, bonusCoins?: number) => boolean;
  toggleAutomationChallenge: (challengeId: string, xpReward: number) => void;
  completeApiMission: (missionId: string, xpReward: number) => boolean;
  buyTitle: (titleId: string) => { ok: boolean; message: string };
  equipTitle: (titleId: string) => void;
  buyCheatsheet: (sheetId: string) => { ok: boolean; message: string };
  signOutUser: () => Promise<void>;
  resetLocalProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState<ProgressState>(DEFAULT_PROGRESS);
  const [hydrated, setHydrated] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [user, setUser] = useState<User | null>(null);
  const [syncStatus, setSyncStatus] = useState<"guest" | "syncing" | "synced">("guest");
  const [toasts, setToasts] = useState<ToastNotice[]>([]);

  const supabaseReady = isSupabaseConfigured();

  const pushToast = (kind: ToastNotice["kind"], title: string, description: string) => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev.slice(-2), { id, kind, title, description }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 5200);
  };

  const dismissToast = (id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Load initial localStorage state & theme
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<ProgressState>;
        setProgress({ ...DEFAULT_PROGRESS, ...parsed });
      }
      const savedTheme = localStorage.getItem(THEME_KEY);
      if (savedTheme === "light" || savedTheme === "dark") {
        setTheme(savedTheme);
        document.documentElement.setAttribute("data-theme", savedTheme);
      } else {
        document.documentElement.setAttribute("data-theme", "dark");
      }
    } catch {
      // Ignore storage errors
    }
    setHydrated(true);
  }, []);

  // Persist to localStorage whenever progress changes (scoped with ownerUserId to prevent cross-account contamination)
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
      if (user) {
        localStorage.setItem(OWNER_KEY, user.id);
      } else {
        localStorage.removeItem(OWNER_KEY);
      }
    } catch {
      // Ignore quota errors
    }
  }, [progress, hydrated, user]);

  // Helper to sync progress to Supabase when authenticated
  const syncToCloud = async (nextState: ProgressState, currentUser: User | null) => {
    if (!currentUser) return;
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;
    setSyncStatus("syncing");
    const { error } = await supabase.from("user_progress").upsert(
      {
        user_id: currentUser.id,
        display_name: currentUser.email?.split("@")[0] ?? "Tester",
        xp: nextState.xp,
        coins: nextState.coins,
        equipped_title: nextState.equippedTitle,
        unlocked_titles: nextState.unlockedTitles,
        unlocked_cheatsheets: nextState.unlockedCheatsheets,
        completed_lessons: nextState.completedLessons,
        completed_bva_labs: nextState.completedBvaLabs,
        found_bugs: nextState.foundBugs,
        completed_automation: nextState.completedAutomation,
        completed_api_missions: nextState.completedApiMissions,
        trial_quest_done: nextState.trialQuestDone,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id" }
    );
    setSyncStatus(error ? "guest" : "synced");
  };

  // Listen for Supabase Auth session & auto-merge localStorage progress on login
  useEffect(() => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;

    const loadAndMergeForUser = async (authUser: User) => {
      setUser(authUser);
      setSyncStatus("syncing");
      const [{ data }, { data: remoteReports }] = await Promise.all([
        supabase
          .from("user_progress")
          .select("*")
          .eq("user_id", authUser.id)
          .maybeSingle(),
        supabase
          .from("bug_reports")
          .select("case_slug, bug_id, title, area, severity, priority, steps_and_notes, triage_score, created_at")
          .eq("user_id", authUser.id)
          .order("created_at", { ascending: false }),
      ]);

      let storedOwner: string | null = null;
      try {
        storedOwner = localStorage.getItem(OWNER_KEY);
      } catch {
        storedOwner = null;
      }

      // Security invariant: only merge localStorage if it belongs to a guest (null) or the exact same user.
      // Never merge another user's cached local state into a different account!
      const allowMergeLocal = !storedOwner || storedOwner === authUser.id;

      const mappedReports: SavedBugReport[] = (remoteReports ?? []).map((r) => ({
        caseSlug: r.case_slug,
        bugId: r.bug_id,
        title: r.title,
        area: r.area,
        severity: r.severity,
        priority: r.priority,
        stepsAndNotes: r.steps_and_notes,
        triageScore: r.triage_score,
        createdAt: r.created_at,
      }));

      setProgress((localCurrent) => {
        const baseLocal = allowMergeLocal ? localCurrent : DEFAULT_PROGRESS;
        const remoteState: Partial<ProgressState> = data
          ? {
              xp: data.xp ?? 0,
              coins: data.coins ?? 0,
              equippedTitle: data.equipped_title ?? "apprentice_tester",
              unlockedTitles: data.unlocked_titles ?? ["apprentice_tester"],
              unlockedCheatsheets: data.unlocked_cheatsheets ?? [],
              completedLessons: data.completed_lessons ?? [],
              completedBvaLabs: data.completed_bva_labs ?? [],
              foundBugs: data.found_bugs ?? [],
              completedAutomation: data.completed_automation ?? [],
              completedApiMissions: data.completed_api_missions ?? [],
              trialQuestDone: Boolean(data.trial_quest_done),
            }
          : {};
        const merged: ProgressState = {
          ...mergeProgress(baseLocal, remoteState),
          bugReports: mappedReports.length > 0 ? mappedReports : baseLocal.bugReports,
        };
        try {
          localStorage.setItem(OWNER_KEY, authUser.id);
        } catch {
          // Ignore
        }
        void syncToCloud(merged, authUser);
        return merged;
      });
    };

    supabase.auth.getUser().then(({ data }) => {
      if (data.user) {
        void loadAndMergeForUser(data.user);
      }
    });

    const { data: sub } = supabase.auth.onAuthStateChange((event, session) => {
      if (session?.user) {
        void loadAndMergeForUser(session.user);
      } else {
        setUser(null);
        setSyncStatus("guest");
        if (event === "SIGNED_OUT") {
          setProgress(DEFAULT_PROGRESS);
          try {
            localStorage.removeItem(STORAGE_KEY);
            localStorage.removeItem(OWNER_KEY);
          } catch {
            // Ignore
          }
        }
      }
    });

    return () => {
      sub.subscription.unsubscribe();
    };
  }, []);

  // Core XP & Level-Up Coin reward calculator
  const applyReward = (
    updater: (prev: ProgressState) => { next: ProgressState; xpGain: number; directCoins?: number; reason: string } | null
  ): boolean => {
    let applied = false;
    setProgress((prev) => {
      const result = updater(prev);
      if (!result) return prev;
      applied = true;

      const oldLevel = getLevelFromXp(prev.xp);
      const newXp = prev.xp + result.xpGain;
      const newLevel = getLevelFromXp(newXp);

      let levelUpCoins = 0;
      if (newLevel.level > oldLevel.level) {
        for (const lvl of LEVEL_TABLE) {
          if (lvl.level > oldLevel.level && lvl.level <= newLevel.level) {
            levelUpCoins += lvl.coinRewardOnReach;
          }
        }
      }

      const totalCoinGain = (result.directCoins ?? 0) + levelUpCoins;
      const finalState: ProgressState = {
        ...result.next,
        xp: newXp,
        coins: prev.coins + totalCoinGain,
      };

      if (levelUpCoins > 0) {
        pushToast(
          "levelup",
          `Level Up! Lv. ${newLevel.level} — ${newLevel.rankName}`,
          `Kamu naik level dan menerima +${levelUpCoins} Guild Gold! Tukarkan di Guild Vault.`
        );
      } else if (result.xpGain > 0) {
        const coinSuffix = result.directCoins ? ` & +${result.directCoins} Gold` : "";
        pushToast("xp", `+${result.xpGain} XP${coinSuffix}`, result.reason);
      }

      void syncToCloud(finalState, user);
      return finalState;
    });
    return applied;
  };

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch {
        // Ignore
      }
      return next;
    });
  };

  const completeTrialQuest = () =>
    applyReward((prev) => {
      if (prev.trialQuestDone) return null;
      return {
        next: { ...prev, trialQuestDone: true },
        xpGain: 50,
        directCoins: 20,
        reason: "Trial Quest selesai! Bug diskon minimum berhasil teridentifikasi.",
      };
    });

  const completeLesson = (slug: string, xpReward: number) =>
    applyReward((prev) => {
      if (prev.completedLessons.includes(slug)) return null;
      return {
        next: { ...prev, completedLessons: [...prev.completedLessons, slug] },
        xpGain: xpReward,
        reason: "Bab Codex QA selesai dipelajari beserta mini kuisnya.",
      };
    });

  const completeBvaLab = (labId: string, xpReward: number, bonusCoins = 15) =>
    applyReward((prev) => {
      if (prev.completedBvaLabs.includes(labId)) return null;
      return {
        next: { ...prev, completedBvaLabs: [...prev.completedBvaLabs, labId] },
        xpGain: xpReward,
        directCoins: bonusCoins,
        reason: "Racikan Test Design (BVA & EP) mencapai coverage penuh!",
      };
    });

  const recordBugFound = (
    report: Omit<SavedBugReport, "createdAt">,
    xpReward: number,
    bonusCoins = 15
  ) => {
    const added = applyReward((prev) => {
      const key = `${report.caseSlug}:${report.bugId}`;
      if (prev.foundBugs.includes(key)) return null;
      const saved: SavedBugReport = { ...report, createdAt: new Date().toISOString() };
      return {
        next: {
          ...prev,
          foundBugs: [...prev.foundBugs, key],
          bugReports: [saved, ...prev.bugReports],
        },
        xpGain: xpReward,
        directCoins: bonusCoins,
        reason: `Bug "${report.title}" tervalidasi!`,
      };
    });

    if (added && user) {
      const supabase = getSupabaseBrowserClient();
      if (supabase) {
        void supabase.from("bug_reports").upsert(
          {
            user_id: user.id,
            case_slug: report.caseSlug,
            bug_id: report.bugId,
            title: report.title,
            area: report.area,
            severity: report.severity,
            priority: report.priority,
            steps_and_notes: report.stepsAndNotes,
            triage_score: report.triageScore,
          },
          { onConflict: "user_id,case_slug,bug_id" }
        );
      }
    }

    return added;
  };

  const toggleAutomationChallenge = (challengeId: string, xpReward: number) => {
    const already = progress.completedAutomation.includes(challengeId);
    if (already) return;
    applyReward((prev) => {
      if (prev.completedAutomation.includes(challengeId)) return null;
      return {
        next: { ...prev, completedAutomation: [...prev.completedAutomation, challengeId] },
        xpGain: xpReward,
        reason: "Tantangan Automation Lab ditandai selesai.",
      };
    });
  };

  const completeApiMission = (missionId: string, xpReward: number) =>
    applyReward((prev) => {
      if (prev.completedApiMissions.includes(missionId)) return null;
      return {
        next: { ...prev, completedApiMissions: [...prev.completedApiMissions, missionId] },
        xpGain: xpReward,
        directCoins: 10,
        reason: "Misi API Sandbox terverifikasi!",
      };
    });

  const buyTitle = (titleId: string): { ok: boolean; message: string } => {
    const item = GUILD_TITLES.find((t) => t.id === titleId);
    if (!item) return { ok: false, message: "Gelar tidak ditemukan." };
    if (progress.unlockedTitles.includes(titleId)) {
      return { ok: false, message: "Gelar ini sudah kamu miliki." };
    }
    const currentLevel = getLevelFromXp(progress.xp).level;
    if (currentLevel < item.minLevel) {
      return { ok: false, message: `Butuh minimal Level ${item.minLevel} untuk membuka gelar ini.` };
    }
    if (progress.coins < item.cost) {
      return { ok: false, message: `Guild Gold belum cukup (butuh ${item.cost} Gold).` };
    }

    setProgress((prev) => {
      const next: ProgressState = {
        ...prev,
        coins: prev.coins - item.cost,
        unlockedTitles: [...prev.unlockedTitles, titleId],
        equippedTitle: titleId,
      };
      void syncToCloud(next, user);
      return next;
    });
    pushToast("coin", `Gelar "${item.name}" Dibuka!`, "Gelar langsung terpasang di profil Guild-mu.");
    return { ok: true, message: "Berhasil membuka & memasang gelar!" };
  };

  const equipTitle = (titleId: string) => {
    if (!progress.unlockedTitles.includes(titleId)) return;
    setProgress((prev) => {
      const next = { ...prev, equippedTitle: titleId };
      void syncToCloud(next, user);
      return next;
    });
    const found = GUILD_TITLES.find((t) => t.id === titleId);
    if (found) {
      pushToast("info", "Gelar Diganti", `Sekarang tampil sebagai "${found.name}".`);
    }
  };

  const buyCheatsheet = (sheetId: string): { ok: boolean; message: string } => {
    const item = QA_CHEATSHEETS.find((c) => c.id === sheetId);
    if (!item) return { ok: false, message: "Cheatsheet tidak ditemukan." };
    if (progress.unlockedCheatsheets.includes(sheetId)) {
      return { ok: false, message: "Cheatsheet ini sudah terbuka." };
    }
    if (progress.coins < item.cost) {
      return { ok: false, message: `Guild Gold belum cukup (butuh ${item.cost} Gold).` };
    }

    setProgress((prev) => {
      const next: ProgressState = {
        ...prev,
        coins: prev.coins - item.cost,
        unlockedCheatsheets: [...prev.unlockedCheatsheets, sheetId],
      };
      void syncToCloud(next, user);
      return next;
    });
    pushToast("coin", "Cheatsheet Terbuka!", `"${item.title}" siap dibaca & di-download.`);
    return { ok: true, message: "Berhasil membuka cheatsheet!" };
  };

  const signOutUser = async () => {
    const supabase = getSupabaseBrowserClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    setUser(null);
    setSyncStatus("guest");
    setProgress(DEFAULT_PROGRESS);
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(OWNER_KEY);
    } catch {
      // Ignore
    }
    pushToast("info", "Berhasil Keluar", "Sesi dan cache lokal akun dibersihkan demi keamanan perangkat.");
  };

  const resetLocalProgress = () => {
    setProgress(DEFAULT_PROGRESS);
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(OWNER_KEY);
    } catch {
      // Ignore
    }
    pushToast("info", "Progress Direset", "Perjalanan Guild dimulai kembali dari Level 1.");
  };

  const levelInfo = useMemo(() => getLevelFromXp(progress.xp), [progress.xp]);
  const levelPercent = useMemo(() => getLevelProgressPercent(progress.xp), [progress.xp]);
  const equippedTitleObj = useMemo(
    () => GUILD_TITLES.find((t) => t.id === progress.equippedTitle) ?? GUILD_TITLES[0],
    [progress.equippedTitle]
  );

  return (
    <ProgressContext.Provider
      value={{
        progress,
        levelInfo,
        levelPercent,
        equippedTitleObj,
        theme,
        toggleTheme,
        user,
        supabaseReady,
        syncStatus,
        toasts,
        dismissToast,
        completeTrialQuest,
        completeLesson,
        completeBvaLab,
        recordBugFound,
        toggleAutomationChallenge,
        completeApiMission,
        buyTitle,
        equipTitle,
        buyCheatsheet,
        signOutUser,
        resetLocalProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress must be used inside ProgressProvider");
  return ctx;
}
