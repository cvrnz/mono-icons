// Every icon in Mono Icons, and which files and folders get it.
//
// File icons are a 22 px rounded tile on the 24 px grid, carrying either a
// letter mark (`label`, outlined in letters.json) or a stroke glyph (`glyph`).
// Folder icons are a folder of the same width with the glyph at half size.

export const palette = {
  blue: '#3D8BDB', cyan: '#2BAFC4', teal: '#26A98B', green: '#5BAE4C', olive: '#A9B83A',
  amber: '#E5B83B', orange: '#E8793E', rust: '#DE6B48', red: '#E15A5A', pink: '#DB5C9A',
  magenta: '#B562D9', violet: '#8C67E0', indigo: '#5D71DD', slate: '#7B8798', mist: '#98A2B3',
};

// Light tiles take a dark mark: white on them doesn't read.
export const darkInkOn = [palette.amber, palette.olive];
export const darkInk = '#2E2610';

// 24 x 24 stroke glyphs, drawn at 1.9 px with round caps and joins.
export const glyphs = {
  code: 'M9 8l-4 4 4 4M15 8l4 4-4 4',
  hash: 'M10.5 6l-2 12M15.5 6l-2 12M6.5 9.5h12M5.5 14.5h12',
  braces: 'M9.5 6H9a2 2 0 0 0-2 2v2a2 2 0 0 1-2 2 2 2 0 0 1 2 2v2a2 2 0 0 0 2 2h.5M14.5 6h.5a2 2 0 0 1 2 2v2a2 2 0 0 0 2 2 2 2 0 0 0-2 2v2a2 2 0 0 1-2 2h-.5',
  md: 'M5.5 16V8l3.25 4L12 8v8M16.5 8v7.5M14 13l2.5 2.5L19 13',
  prompt: 'M6.5 8l4 4-4 4M13 16.5h5',
  stack: 'M5.5 12h4.3v4.5H5.5zM9.8 12h4.4v4.5H9.8zM14.2 12h4.3v4.5h-4.3zM9.8 7.5h4.4V12H9.8z',
  branch: 'M8 5.5v13M16 8.5c0 4-8 3-8 7M18 6.5a2 2 0 1 1-4 0 2 2 0 0 1 4 0',
  box: 'M5 8.5L12 5l7 3.5v7L12 19l-7-3.5zM5 8.5l7 3.5 7-3.5M12 12v7',
  key: 'M18 9a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM12.9 11.1L6 18M8 16l2 2M10 14l1.5 1.5',
  lock: 'M8.5 11V9a3.5 3.5 0 0 1 7 0v2M7 11h10v7H7z',
  image: 'M5.5 6.5h13v11h-13zM5.5 15l4-4 3.5 3.5 2-2 3.5 3.5M15.5 9.5v.01',
  pen: 'M6 18C6 11 11 6 18 6M4.5 16.5h3v3h-3zM16.5 4.5h3v3h-3z',
  flask: 'M10 5h4M10.5 5v5L6 18h12l-4.5-8V5M8 14.5h8',
  sliders: 'M6 8h12M6 16h12M10 5.5v5M14 13.5v5',
  book: 'M12 7.5c-2-1.5-4.5-1.5-6.5-1v11c2-.5 4.5-.5 6.5 1 2-1.5 4.5-1.5 6.5-1v-11c-2-.5-4.5-.5-6.5 1zM12 7.5v11',
  lines: 'M7 8h10M7 12h10M7 16h6',
  grid: 'M6.5 6.5H11V11H6.5zM13 6.5h4.5V11H13zM6.5 13H11v4.5H6.5zM13 13h4.5v4.5H13z',
  out: 'M12 6v9M8 11l4 4 4-4M7 18.5h10',
  zip: 'M12 5v1.5M12 8.5V10M12 12v1.5M10 15.5h4V19h-4z',
  note: 'M10 17V7l8-1.5v9.5M10 17a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM18 15a2 2 0 1 1-4 0 2 2 0 0 1 4 0z',
  play: 'M9 7.5v9l7.5-4.5z',
  seal: 'M16 10a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM9.5 13.5L8.5 19l3.5-2 3.5 2-1-5.5',
  db: 'M18 7c0 1.1-2.7 2-6 2s-6-.9-6-2 2.7-2 6-2 6 .9 6 2zM6 7v10c0 1.1 2.7 2 6 2s6-.9 6-2V7M6 12c0 1.1 2.7 2 6 2s6-.9 6-2',
  doc: 'M8 5h5.5L17 8.5V19H8zM13 5v4h4',
  wrench: 'M14.5 5.5a3.5 3.5 0 0 0-3.2 4.9L5.8 15.9a1.5 1.5 0 0 0 2.1 2.1l5.5-5.5a3.5 3.5 0 0 0 4.9-3.2l-2.2 2.2-2.1-.5-.5-2.1z',
  globe: 'M19 12a7 7 0 1 1-14 0 7 7 0 0 1 14 0zM5 12h14M12 5c2 2 3 4.3 3 7s-1 5-3 7c-2-2-3-4.3-3-7s1-5 3-7z',
};

const p = palette;
const g = glyphs;

// File icons. `ext` are file extensions (no leading dot; compound ones like
// "test.ts" win over "ts"), `names` are exact file names (lower case),
// `langs` are VS Code language ids, used when nothing else matches.
export const files = {
  ts: { color: p.blue, label: 'TS', ext: ['ts', 'mts', 'cts'], langs: ['typescript'] },
  dts: { color: p.slate, label: 'TS', ext: ['d.ts', 'd.mts', 'd.cts'] },
  js: { color: p.amber, label: 'JS', ext: ['js', 'mjs', 'cjs'], langs: ['javascript'] },
  tsx: { color: p.cyan, label: 'TSX', ext: ['tsx'], langs: ['typescriptreact'] },
  jsx: { color: p.amber, label: 'JSX', ext: ['jsx'], langs: ['javascriptreact'] },
  py: { color: p.indigo, label: 'PY', ext: ['py', 'pyi', 'pyw', 'ipynb'], langs: ['python'] },
  rs: { color: p.rust, label: 'RS', ext: ['rs'], langs: ['rust'] },
  go: { color: p.cyan, label: 'GO', ext: ['go'], names: ['go.mod', 'go.sum'], langs: ['go'] },
  kt: { color: p.magenta, label: 'KT', ext: ['kt', 'kts'], langs: ['kotlin'] },
  c: { color: p.indigo, label: 'C', ext: ['c', 'h'], langs: ['c'] },
  cpp: { color: p.blue, label: 'C++', ext: ['cpp', 'cc', 'cxx', 'hpp', 'hh', 'hxx'], langs: ['cpp'] },
  cs: { color: p.violet, label: 'C#', ext: ['cs', 'csx'], langs: ['csharp'] },
  java: { color: p.orange, label: 'JV', ext: ['java', 'jar', 'class'], langs: ['java'] },
  rb: { color: p.red, label: 'RB', ext: ['rb', 'erb', 'rake', 'gemspec'], names: ['gemfile', 'rakefile'], langs: ['ruby'] },
  php: { color: p.indigo, label: 'PHP', ext: ['php'], langs: ['php'] },
  swift: { color: p.rust, label: 'SW', ext: ['swift'], langs: ['swift'] },
  lua: { color: p.blue, label: 'LUA', ext: ['lua'], langs: ['lua'] },
  vue: { color: p.green, label: 'VUE', ext: ['vue'], langs: ['vue'] },
  svelte: { color: p.rust, label: 'SV', ext: ['svelte'], langs: ['svelte'] },
  dart: { color: p.cyan, label: 'DT', ext: ['dart'], langs: ['dart'] },
  html: { color: p.orange, glyph: g.code, ext: ['html', 'htm', 'xhtml'], langs: ['html'] },
  xml: { color: p.orange, glyph: g.code, ext: ['xml', 'xsd', 'xsl', 'plist'], langs: ['xml'] },
  css: { color: p.violet, glyph: g.hash, ext: ['css'], langs: ['css'] },
  scss: { color: p.pink, glyph: g.hash, ext: ['scss', 'sass', 'less', 'styl'], langs: ['scss', 'sass', 'less'] },
  json: { color: p.amber, glyph: g.braces, ext: ['json', 'jsonc', 'json5'], langs: ['json', 'jsonc'] },
  md: { color: p.blue, glyph: g.md, ext: ['md', 'mdx', 'markdown'], langs: ['markdown'] },
  yml: { color: p.magenta, label: 'YML', ext: ['yml', 'yaml'], langs: ['yaml'] },
  toml: { color: p.slate, glyph: g.sliders, ext: ['toml', 'ini', 'cfg', 'conf', 'properties'], langs: ['toml', 'ini'] },
  sh: {
    color: p.teal, glyph: g.prompt, ext: ['sh', 'bash', 'zsh', 'fish', 'ps1', 'bat', 'cmd'],
    names: ['.bashrc', '.zshrc', '.zprofile', '.bash_profile', '.profile'], langs: ['shellscript', 'powershell', 'bat'],
  },
  docker: {
    color: p.blue, glyph: g.stack, ext: ['dockerfile'],
    names: ['dockerfile', 'containerfile', '.dockerignore', 'docker-compose.yml', 'docker-compose.yaml', 'compose.yml', 'compose.yaml'],
    langs: ['dockerfile', 'dockercompose'],
  },
  git: { color: p.red, glyph: g.branch, names: ['.gitignore', '.gitattributes', '.gitmodules', '.gitkeep', '.mailmap'], langs: ['ignore', 'git-commit', 'git-rebase'] },
  pkg: { color: p.green, glyph: g.box, names: ['package.json', 'cargo.toml', 'pyproject.toml', 'composer.json', 'pubspec.yaml', 'deno.json'] },
  env: { color: p.olive, glyph: g.key, ext: ['env'], names: ['.env', '.env.local', '.env.development', '.env.production', '.env.test', '.env.example'], langs: ['dotenv'] },
  lock: {
    color: p.slate, glyph: g.lock, ext: ['lock', 'lockb'],
    names: ['package-lock.json', 'pnpm-lock.yaml', 'yarn.lock', 'bun.lockb', 'bun.lock', 'cargo.lock', 'gemfile.lock', 'poetry.lock', 'composer.lock', 'flake.lock'],
  },
  image: { color: p.pink, glyph: g.image, ext: ['png', 'jpg', 'jpeg', 'gif', 'webp', 'avif', 'bmp', 'ico', 'icns', 'heic', 'tiff'] },
  svg: { color: p.amber, glyph: g.pen, ext: ['svg'] },
  font: { color: p.violet, label: 'Aa', ext: ['ttf', 'otf', 'woff', 'woff2', 'eot'] },
  audio: { color: p.magenta, glyph: g.note, ext: ['mp3', 'wav', 'flac', 'ogg', 'm4a', 'aac', 'aiff', 'mid', 'midi'] },
  video: { color: p.pink, glyph: g.play, ext: ['mp4', 'mov', 'webm', 'mkv', 'avi', 'm4v'] },
  zip: { color: p.slate, glyph: g.zip, ext: ['zip', 'tar', 'gz', 'tgz', 'bz2', 'xz', '7z', 'rar', 'dmg', 'vsix'] },
  pdf: { color: p.red, glyph: g.doc, ext: ['pdf'] },
  sql: { color: p.teal, glyph: g.db, ext: ['sql', 'sqlite', 'db', 'prisma'], langs: ['sql'] },
  test: {
    color: p.teal, glyph: g.flask,
    ext: ['test.ts', 'test.tsx', 'test.js', 'test.jsx', 'test.mjs', 'spec.ts', 'spec.tsx', 'spec.js', 'spec.jsx', 'spec.mjs', 'test.py'],
  },
  config: {
    color: p.slate, glyph: g.sliders,
    ext: ['config.js', 'config.mjs', 'config.cjs', 'config.ts', 'config.mts', 'config.json'],
    names: [
      'tsconfig.json', 'jsconfig.json', '.editorconfig', '.prettierrc', '.prettierrc.json', '.prettierignore',
      '.eslintrc', '.eslintrc.json', '.eslintrc.js', '.eslintignore', '.npmrc', '.nvmrc', '.node-version',
      'makefile', 'justfile', 'vercel.json', 'netlify.toml', 'turbo.json', 'pnpm-workspace.yaml', '.vscodeignore',
    ],
    langs: ['makefile'],
  },
  readme: { color: p.indigo, glyph: g.book, names: ['readme.md', 'readme', 'readme.txt', 'changelog.md', 'contributing.md'] },
  license: { color: p.amber, glyph: g.seal, names: ['license', 'license.md', 'license.txt', 'licence', 'copying'] },
  text: { color: p.mist, glyph: g.lines, ext: ['txt', 'log', 'csv', 'tsv', 'rtf'], langs: ['plaintext', 'log'] },
};

// The icon for any file nothing above matches.
export const defaultFile = 'text';

// Folder icons. `names` are folder names (lower case).
export const folders = {
  src: { color: p.blue, glyph: g.code, names: ['src', 'source', 'sources', 'app', 'packages'] },
  components: { color: p.cyan, glyph: g.grid, names: ['components', 'component', 'ui', 'widgets', 'views', 'pages', 'routes'] },
  assets: { color: p.pink, glyph: g.image, names: ['assets', 'images', 'img', 'icons', 'media', 'public', 'static', 'fonts'] },
  tests: { color: p.teal, glyph: g.flask, names: ['tests', 'test', '__tests__', 'spec', 'specs', 'e2e', 'fixtures'] },
  github: { color: p.violet, glyph: g.branch, names: ['.github', '.gitlab', '.git', '.husky'] },
  modules: { color: p.green, glyph: g.box, names: ['node_modules', 'vendor', '.venv', 'venv', 'site-packages', '.pnpm-store'] },
  config: { color: p.slate, glyph: g.sliders, names: ['config', 'configs', '.vscode', '.idea', '.config', 'settings', '.claude'] },
  dist: { color: p.orange, glyph: g.out, names: ['dist', 'build', 'out', 'target', 'release', '.next', '.output', 'bin'] },
  docs: { color: p.indigo, glyph: g.lines, names: ['docs', 'doc', 'documentation', 'notes'] },
  lib: { color: p.violet, glyph: g.stack, names: ['lib', 'libs', 'shared', 'core', 'common'] },
  scripts: { color: p.teal, glyph: g.prompt, names: ['scripts', 'script', 'tools', 'tasks'] },
  styles: { color: p.pink, glyph: g.hash, names: ['styles', 'style', 'css', 'scss', 'theme', 'themes'] },
  api: { color: p.amber, glyph: g.globe, names: ['api', 'server', 'backend', 'services', 'service'] },
  utils: { color: p.cyan, glyph: g.wrench, names: ['utils', 'util', 'helpers', 'helper', 'hooks'] },
  data: { color: p.teal, glyph: g.db, names: ['data', 'db', 'database', 'migrations', 'prisma', 'supabase'] },
  default: { color: p.mist, glyph: '', names: [] },
};
