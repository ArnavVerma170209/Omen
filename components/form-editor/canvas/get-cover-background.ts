export default function getCoverBackground(coverImg: string | null) {
  if (!coverImg) {
    return "linear-gradient(135deg, #d8e6e5 0%, #edf1ec 48%, #e8e4dc 100%)";
  }

  return coverImg.includes("gradient(") ? coverImg : `url("${coverImg}")`;
}
