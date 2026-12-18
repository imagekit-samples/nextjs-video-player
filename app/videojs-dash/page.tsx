import { Suspense } from "react";
import VideoJsPlayer from "@/components/VideoJsPlayer";

export default function Page() {
  return (
    <main style={{ width: "100%", maxWidth: 720, margin: "0 auto", padding: "2rem 1rem" }}>
      <h1>Video.js with DASH</h1>
      <Suspense fallback={<div style={{ aspectRatio: "16 / 9" }} />}>
        <VideoJsPlayer
          src="https://ik.imagekit.io/ikmedia/sample-video.mp4/ik-master.mpd?tr=sr-240_360_480_720"
          protocol="dash"
        />
      </Suspense>
    </main>
  );
}
