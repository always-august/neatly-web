// 정적 사이트 빌드: site/ 를 그대로 dist/ 로 복사한다. (번들러 없음)
// GitHub Pages 배포는 tools/deploy-pages.sh 가 dist/ 를 gh-pages 브랜치로 올린다.
import { cpSync, rmSync, existsSync, readFileSync } from 'node:fs';

rmSync('dist', { recursive: true, force: true });
cpSync('site', 'dist', { recursive: true, filter: src => !src.endsWith('.DS_Store') });

// index.html 이 참조하는 로컬 파일이 빠지지 않았는지 확인
const html = readFileSync('dist/index.html', 'utf8');
const missing = [...html.matchAll(/(?:src|href)="(?!https?:|#|data:)([^"?#]+)/g)]
  .map(m => m[1])
  .filter(p => !existsSync(`dist/${p}`));
if (missing.length) {
  console.error('빠진 파일:', missing.join(', '));
  process.exit(1);
}
console.log('dist/ 준비 완료');
