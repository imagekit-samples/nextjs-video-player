"use client";

import "@videojs/react/video/skin.css";
import { VideoPlayer, VideoSkin } from "@videojs/react/video";
import { HlsJsVideo } from "@videojs/react/media/hlsjs-video";
import { DashVideo } from "@videojs/react/media/dash-video";

type VideoJsPlayerProps = {
  src: string;
  protocol: "hls" | "dash";
};

export default function VideoJsPlayer({ src, protocol }: VideoJsPlayerProps) {
  const Media = protocol === "hls" ? HlsJsVideo : DashVideo;

  return (
    <VideoPlayer>
      <VideoSkin style={{ width: "100%", aspectRatio: "16 / 9" }}>
        <Media src={src} playsInline />
      </VideoSkin>
    </VideoPlayer>
  );
}
