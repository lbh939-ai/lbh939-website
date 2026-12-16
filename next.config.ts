import type { NextConfig } from "next";

// 정적 사이트(out/)로 내보낸다. Vercel·Cloudflare Pages 어디서나 같은 파일로 뜬다.
// 주소 이동(/link → /links)은 public/_redirects(Cloudflare 규칙)에 있다.
// (Vercel 미리보기 주소 → lbh939.com 이동은 서버 규칙이라 정적 사이트에선 뺐다.)
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
