import type { MetadataRoute } from "next";
import { SITE_DESCRIPTION, TAGLINE } from "../lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return { name: TAGLINE, short_name: "smoui", description: SITE_DESCRIPTION, start_url: "/", display: "browser", background_color: "#fcfcfd", theme_color: "#2f3dff" };
}
