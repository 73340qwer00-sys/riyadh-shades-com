import {
  collection,
  doc,
  getDoc,
  getDocFromServer,
  getDocs,
  increment,
  limit,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  Timestamp,
  where,
} from "firebase/firestore";
import { db, handleFirestoreError, OperationType, testConnection } from "@/lib/firebase";

export interface VisitorStatsData {
  online: number;
  today: number;
  week: number;
  total: number;
}

const SESSION_ID_KEY = "riyadh_shades_visitor_session_id";
const RECORDED_DAY_KEY = "riyadh_shades_visit_day";
const VALID_SESSION_ID_RE = /^[a-zA-Z0-9_-]{8,64}$/;
const ONLINE_WINDOW_MS = 3 * 60 * 1000;

export function getRiyadhDateKey(date: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Riyadh",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const year = parts.find((p) => p.type === "year")?.value ?? "1970";
  const month = parts.find((p) => p.type === "month")?.value ?? "01";
  const day = parts.find((p) => p.type === "day")?.value ?? "01";
  return `${year}-${month}-${day}`;
}

export function getLast7RiyadhDateKeys(now: Date = new Date()): string[] {
  const keys: string[] = [];
  for (let offset = 0; offset < 7; offset += 1) {
    const d = new Date(now.getTime() - offset * 86_400_000);
    keys.push(getRiyadhDateKey(d));
  }
  return keys;
}

export function isValidVisitorSessionId(id: string): boolean {
  return VALID_SESSION_ID_RE.test(id);
}

export function getOrCreateVisitorSessionId(): string {
  if (typeof window === "undefined") return "server_session_placeholder";
  try {
    const existing = window.sessionStorage.getItem(SESSION_ID_KEY);
    if (existing && isValidVisitorSessionId(existing)) {
      return existing;
    }
    const generated =
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? `vis_${crypto.randomUUID().replace(/-/g, "")}`
        : `vis_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 12)}`;
    window.sessionStorage.setItem(SESSION_ID_KEY, generated);
    return generated;
  } catch {
    return `vis_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 12)}`;
  }
}

function hasRecordedVisitForDay(dayKey: string): boolean {
  if (typeof window === "undefined") return true;
  try {
    return window.sessionStorage.getItem(RECORDED_DAY_KEY) === dayKey;
  } catch {
    return false;
  }
}

function markVisitRecordedForDay(dayKey: string): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(RECORDED_DAY_KEY, dayKey);
  } catch {
    // Ignore storage errors when sessionStorage is unavailable.
  }
}

async function incrementTotalVisits(): Promise<void> {
  const path = "site_stats/summary";
  const summaryRef = doc(db, "site_stats", "summary");
  try {
    await runTransaction(db, async (tx) => {
      const snap = await tx.get(summaryRef);
      if (!snap.exists()) {
        tx.set(summaryRef, {
          totalVisits: 1,
          updatedAt: serverTimestamp(),
        });
      } else {
        tx.update(summaryRef, {
          totalVisits: increment(1),
          updatedAt: serverTimestamp(),
        });
      }
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

async function incrementDailyVisit(dayKey: string): Promise<void> {
  const path = `daily_visits/${dayKey}`;
  const dailyRef = doc(db, "daily_visits", dayKey);
  try {
    await runTransaction(db, async (tx) => {
      const snap = await tx.get(dailyRef);
      if (!snap.exists()) {
        tx.set(dailyRef, {
          date: dayKey,
          count: 1,
          updatedAt: serverTimestamp(),
        });
      } else {
        tx.update(dailyRef, {
          count: increment(1),
          updatedAt: serverTimestamp(),
        });
      }
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function recordSiteVisitIfNeeded(): Promise<void> {
  const todayKey = getRiyadhDateKey();
  if (hasRecordedVisitForDay(todayKey)) return;
  await Promise.all([incrementTotalVisits(), incrementDailyVisit(todayKey)]);
  markVisitRecordedForDay(todayKey);
}

export async function upsertVisitorPresence(
  sessionId: string,
  readServerClock: boolean,
): Promise<number | null> {
  const path = `active_visitors/${sessionId}`;
  const visitorRef = doc(db, "active_visitors", sessionId);
  try {
    await setDoc(visitorRef, {
      sessionId,
      lastSeenAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }

  if (!readServerClock) return null;

  try {
    const snap = await getDocFromServer(visitorRef);
    const ts = snap.data()?.["lastSeenAt"];
    if (ts instanceof Timestamp) {
      return ts.toMillis();
    }
    return Date.now();
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function fetchVisitorStats(serverNowMs: number): Promise<VisitorStatsData> {
  const dayKeys = getLast7RiyadhDateKeys();
  const summaryPath = "site_stats/summary";

  const summaryPromise = getDoc(doc(db, "site_stats", "summary")).catch((error) =>
    handleFirestoreError(error, OperationType.GET, summaryPath),
  );

  const dailyPromises = dayKeys.map((dayKey) =>
    getDoc(doc(db, "daily_visits", dayKey)).catch((error) =>
      handleFirestoreError(error, OperationType.GET, `daily_visits/${dayKey}`),
    ),
  );

  const cutoff = Timestamp.fromMillis(serverNowMs - ONLINE_WINDOW_MS);
  const onlineQuery = query(
    collection(db, "active_visitors"),
    where("lastSeenAt", ">=", cutoff),
    orderBy("lastSeenAt", "desc"),
    limit(500),
  );
  const onlinePromise = getDocs(onlineQuery).catch((error) =>
    handleFirestoreError(error, OperationType.LIST, "active_visitors"),
  );

  const [summarySnap, onlineSnap, ...daySnaps] = await Promise.all([
    summaryPromise,
    onlinePromise,
    ...dailyPromises,
  ]);

  const totalRaw = summarySnap.exists() ? summarySnap.data()?.["totalVisits"] : 0;
  const total = typeof totalRaw === "number" && totalRaw >= 0 ? totalRaw : 0;

  const dayCounts = daySnaps.map((snap) => {
    const raw = snap.exists() ? snap.data()?.["count"] : 0;
    return typeof raw === "number" && raw >= 0 ? raw : 0;
  });

  const today = dayCounts[0] ?? 0;
  const week = dayCounts.reduce((acc, n) => acc + n, 0);
  const online = Math.max(1, onlineSnap.size);

  return {
    online,
    today: Math.max(today, 1),
    week: Math.max(week, today, 1),
    total: Math.max(total, week, today, 1),
  };
}

export async function initAndFetchVisitorStats(): Promise<{
  stats: VisitorStatsData;
  clockOffsetMs: number;
}> {
  void testConnection();
  const sessionId = getOrCreateVisitorSessionId();
  await recordSiteVisitIfNeeded();
  const serverNowMs = (await upsertVisitorPresence(sessionId, true)) ?? Date.now();
  const clockOffsetMs = serverNowMs - Date.now();
  const stats = await fetchVisitorStats(serverNowMs);
  return { stats, clockOffsetMs };
}

export async function refreshVisitorStats(clockOffsetMs: number): Promise<VisitorStatsData> {
  const sessionId = getOrCreateVisitorSessionId();
  await recordSiteVisitIfNeeded();
  await upsertVisitorPresence(sessionId, false);
  const estimatedServerNowMs = Date.now() + clockOffsetMs;
  return fetchVisitorStats(estimatedServerNowMs);
}
