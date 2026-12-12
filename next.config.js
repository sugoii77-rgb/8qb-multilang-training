/** @type {import('next').NextConfig} */
// OneQ가 /8qb 아래로 이 앱을 중계합니다 (OneQ에 로그인한 포레시아 직원만). 직접 접근은 middleware.ts가 막습니다.
const nextConfig = {
  reactStrictMode: true,
  basePath: "/8qb"
};

module.exports = nextConfig;
