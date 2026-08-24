/**
 * Кусь — конфігурація Next.js для статичного експорту на GitHub Pages.
 *
 * ВАЖЛИВО: якщо сайт публікується як ПРОЄКТНИЙ репозиторій
 * (https://<user>.github.io/<repo>/), а не як user/organization
 * сторінка (https://<user>.github.io/), тоді потрібно вказати
 * назву репозиторію нижче в змінній REPO_NAME.
 *
 * Якщо репозиторій називається саме "kus-store" — нічого міняти не треба.
 * Якщо інша назва — зміни REPO_NAME або задай env GITHUB_REPOSITORY
 * (це вже робить GitHub Actions workflow автоматично).
 */

const REPO_NAME = process.env.GITHUB_REPOSITORY
  ? process.env.GITHUB_REPOSITORY.split('/')[1]
  : 'kus-store';

const isProd = process.env.NODE_ENV === 'production';
const isUserPage = REPO_NAME.endsWith('.github.io');
const basePath = isProd && !isUserPage ? `/${REPO_NAME}` : '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath,
  assetPrefix: basePath ? `${basePath}/` : undefined,
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  reactStrictMode: true,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
