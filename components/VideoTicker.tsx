import type { Locale } from "@/i18n/routing";
import { PLAYLISTS, TICKER_LABELS, getPlaylistVideos } from "@/lib/youtube";
import VideoTickerClient from "./VideoTickerClient";

export default async function VideoTicker({ locale }: { locale: Locale }) {
  const videos = await getPlaylistVideos(locale);
  if (videos.length === 0) return null;
  return (
    <VideoTickerClient
      videos={videos}
      labels={TICKER_LABELS[locale]}
      playlistUrl={`https://www.youtube.com/playlist?list=${PLAYLISTS[locale]}`}
    />
  );
}
