const demos = [
  { id: 'cursor-sprite', href: 'https://cursor.jannchie.com' },
  { id: 'junrei', href: 'https://junrei.jannchie.com' },
  { id: 'manga-filter', href: 'https://jannchie.github.io/manga-filter/' },
  { id: 'jannchie-icons', href: 'https://icons.jannchie.com' },
  { id: 'my-home', href: 'https://home.jannchie.com' },
  { id: 'telemetry-hud', href: 'https://github.com/Jannchie/telemetry-hud' },
  { id: 'cartographer', href: 'https://jannchie.github.io/cartographer/' },
  { id: 'shader-gradient', href: 'https://jannchie.github.io/shader-gradient' },
  { id: 'arthash', href: 'https://arthash.jannchie.com' },
  { id: 'danbooru-tag-index', href: 'https://di.jannchie.com' },
  { id: 'danbooru-tags-tree', href: 'https://github.com/Jannchie/danbooru-tags-tree' },
  { id: 'cake47', href: 'https://cake47.art' },
  { id: 'anichart', href: 'https://github.com/Jannchie/anichart.js' },
  { id: 'furi', href: 'https://furi.jannchie.com' },
  { id: 'gemini-chat', href: 'https://github.com/Jannchie/gemini-chat-ui' },
  { id: 'blueprint', href: 'https://github.com/Jannchie/blueprint' },
  { id: 'vzad', href: 'https://github.com/Jannchie/vzad' },
  { id: 'gitcm', href: 'https://github.com/Jannchie/gitcm' },
  { id: 'ios-sheet', href: 'https://github.com/Jannchie/vue-ios-sheet' },
  { id: 'vue-wf', href: 'https://github.com/Jannchie/vue-wf' },
  { id: 'houki', href: 'https://github.com/Jannchie/houki' },
]

export function useDemos() {
  return demos.map(({ id, href }) => ({
    title: `demo-${id}-title`,
    desc: `demo-${id}-desc`,
    href,
    link: `/videos/demo-${id}.mp4`,
  }))
}
