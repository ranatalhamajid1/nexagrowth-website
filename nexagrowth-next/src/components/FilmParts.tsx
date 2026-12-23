import React from "react";
import type { Theme } from "./ThemeProvider";

/** Every 3D film exists twice, lit for day mode and for night mode, in /public/scenes/day and /public/scenes/night. */
const dir = (theme: Theme) => `/scenes/${theme === "light" ? "day" : "night"}`;
const AV1 = 'video/mp4; codecs="av01.0.08M.08"';

/** Small, sharp AV1 first, then H.264 for browsers without it. `wide` is used when `media` matches. */
export function FilmSources({ theme, name, wide, media }: { theme: Theme; name: string; wide?: string; media?: string }) {
  const at = dir(theme);
  return (
    <>
      {wide && <source src={`${at}/${wide}.av1.mp4`} type={AV1} media={media} />}
      <source src={`${at}/${name}.av1.mp4`} type={AV1} />
      {wide && <source src={`${at}/${wide}.mp4`} type="video/mp4" media={media} />}
      <source src={`${at}/${name}.mp4`} type="video/mp4" />
    </>
  );
}

/**
 * Both stills are in the HTML and CSS shows the one that matches the theme, so the first paint is right
 * before any script runs. The day still is lazy: while hidden it is never downloaded.
 */
export function FilmStill({ name, alt, width, height, wide, media, eager = false }: {
  name: string; alt: string; width: number; height: number; wide?: string; media?: string; eager?: boolean;
}) {
  return (["dark", "light"] as const).map((theme) => (
    <picture key={theme} className={theme === "dark" ? "on-night" : "on-day"}>
      {wide && <source media={media} srcSet={`${dir(theme)}/${wide}.avif`} width={1920} height={1080} />}
      <img src={`${dir(theme)}/${name}.avif`} alt={alt} width={width} height={height} decoding="async"
        {...(eager && theme === "dark" ? { fetchPriority: "high" as const } : { loading: "lazy" as const })} />
    </picture>
  ));
}
