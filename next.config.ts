import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Vercel 이 기본으로 주는 미리보기 주소(lbh939-website.vercel.app)는 같은 내용을
      // 그대로 200으로 내보내 검색엔진에 중복 페이지로 잡힌다. 정식 도메인으로 308 이동.
      // host 조건을 정확히 이 호스트로만 걸어 미리보기 배포(*.vercel.app)·localhost 는 깨지지 않는다.
      {
        source: "/:path*",
        has: [{ type: "host", value: "lbh939-website.vercel.app" }],
        destination: "https://lbh939.com/:path*",
        permanent: true,
      },
      // 인스타 링크 페이지 주소를 s 없이 잘못 쳐도 /links 로 보낸다.
      { source: "/link", destination: "/links", permanent: true },
    ];
  },
};

export default nextConfig;
