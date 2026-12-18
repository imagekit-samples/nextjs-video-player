"use client";

import { Video, buildSrc } from "@imagekit/next";

const urlEndpoint = process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT!;

export default function VideoElement() {
  const poster = buildSrc({
    urlEndpoint,
    src: "/example_video.mp4/ik-thumbnail.jpg",
    transformation: [{ startOffset: 7.5, width: 200, height: 200 }],
  });

  return (
    <Video
      src="/example_video.mp4"
      transformation={[{ width: 200, height: 200 }]}
      poster={poster}
      width={200}
      height={200}
      controls
      autoPlay
      muted
      playsInline
    />
  );
}
