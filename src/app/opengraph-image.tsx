import { ogImage, ogSize } from "@/lib/og";

export const alt = "Shubhankar Tiwari";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({
    kicker: "Columbia M.S. in AI · ex-Bank of America",
    title: "Shubhankar Tiwari",
    subtitle: "ML evaluation and reliability, backed by four years of backend engineering.",
  });
}
