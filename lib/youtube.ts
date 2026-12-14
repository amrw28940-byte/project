import type { Locale } from "@/i18n/routing";

export type YouTubeVideo = { id: string; title: string; thumbnail: string; short: boolean };

export const PLAYLISTS: Record<Locale, string> = {
  ar: "PLW-B_TAk0Cpk",
  en: "PLRRFFroahUcA",
  fr: "PLLgf0GuZ4cWM",
  es: "PLXKFe3uXbOSk",
  de: "PLalzvlgtOtc8",
  it: "PLM1WerAhZFXs",
  ru: "PLcez3kiVUdXc",
};

export const TICKER_LABELS: Record<Locale, { title: string; close: string; all: string }> = {
  ar: { title: "أحدث فيديوهاتنا", close: "إغلاق", all: "كل الفيديوهات على يوتيوب" },
  en: { title: "Latest videos", close: "Close", all: "All videos on YouTube" },
  fr: { title: "Nos dernières vidéos", close: "Fermer", all: "Toutes les vidéos sur YouTube" },
  es: { title: "Nuestros últimos vídeos", close: "Cerrar", all: "Todos los vídeos en YouTube" },
  de: { title: "Neueste Videos", close: "Schließen", all: "Alle Videos auf YouTube" },
  it: { title: "Ultimi video", close: "Chiudi", all: "Tutti i video su YouTube" },
  ru: { title: "Новые видео", close: "Закрыть", all: "Все видео на YouTube" },
};

const decode = (s: string) =>
  s
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");

export async function getPlaylistVideos(locale: Locale): Promise<YouTubeVideo[]> {
  try {
    const res = await fetch(`https://www.youtube.com/feeds/videos.xml?playlist_id=${PLAYLISTS[locale]}`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return [];
    const xml = await res.text();
    return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].flatMap(([, entry]) => {
      const id = entry.match(/<yt:videoId>([\w-]{6,20})<\/yt:videoId>/)?.[1];
      const title = entry.match(/<title>([^<]*)<\/title>/)?.[1];
      if (!id || !title) return [];
      return [{ id, title: decode(title), thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`, short: entry.includes("/shorts/") }];
    });
  } catch {
    return [];
  }
}
