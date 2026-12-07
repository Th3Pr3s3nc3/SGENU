import { promises as fs } from "fs";
import path from "path";
import { DEFAULT_SITE_DATA } from "./default-data";
import { SiteData } from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "site-data.json");

let writeQueue: Promise<void> = Promise.resolve();

async function ensureDataFile(): Promise<void> {
  try {
    await fs.access(DATA_FILE);
  } catch {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(DATA_FILE, JSON.stringify(DEFAULT_SITE_DATA, null, 2), "utf8");
  }
}

export async function getSiteData(): Promise<SiteData> {
  await ensureDataFile();
  const raw = await fs.readFile(DATA_FILE, "utf8");
  const parsed = JSON.parse(raw) as Partial<SiteData>;

  return {
    settings: {
      ...DEFAULT_SITE_DATA.settings,
      ...parsed.settings,
      socials: {
        ...DEFAULT_SITE_DATA.settings.socials,
        ...(parsed.settings?.socials ?? {}),
      },
      donationConfig: {
        ...DEFAULT_SITE_DATA.settings.donationConfig,
        ...(parsed.settings?.donationConfig ?? {}),
      },
      hero: {
        ...DEFAULT_SITE_DATA.settings.hero,
        ...(parsed.settings?.hero ?? {}),
      },
      mission: {
        ...DEFAULT_SITE_DATA.settings.mission,
        ...(parsed.settings?.mission ?? {}),
      },
    },
    team: parsed.team ?? DEFAULT_SITE_DATA.team,
    programs: parsed.programs ?? DEFAULT_SITE_DATA.programs,
    events: parsed.events ?? DEFAULT_SITE_DATA.events,
    gallery: parsed.gallery ?? DEFAULT_SITE_DATA.gallery,
    impactStats: parsed.impactStats ?? DEFAULT_SITE_DATA.impactStats,
    testimonials: parsed.testimonials ?? DEFAULT_SITE_DATA.testimonials,
    submissions: parsed.submissions ?? [],
    donations: parsed.donations ?? [],
    subscribers: parsed.subscribers ?? [],
  };
}

export async function updateSiteData(updater: (current: SiteData) => SiteData): Promise<SiteData> {
  let updatedData!: SiteData;
  const task = writeQueue.then(async () => {
    const current = await getSiteData();
    updatedData = updater(current);
    await fs.mkdir(DATA_DIR, { recursive: true });
    const tempFile = `${DATA_FILE}.tmp`;
    await fs.writeFile(tempFile, JSON.stringify(updatedData, null, 2), "utf8");
    await fs.rename(tempFile, DATA_FILE);
  });
  writeQueue = task.catch(() => {});
  await task;
  return updatedData;
}
