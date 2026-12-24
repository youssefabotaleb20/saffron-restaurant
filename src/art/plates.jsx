import { seeded } from '../lib/motion'

// Nine dishes seen from above, drawn on a 400 x 400 plate centred on (0,0).
// Each dish is a list of parts; Plate serves them one after another.

const scatter = (seed, count, radius, draw) => {
  const random = seeded(seed)
  return Array.from({ length: count }, (_, i) => {
    const a = random() * Math.PI * 2
    const r = Math.sqrt(random()) * radius
    return draw(Math.cos(a) * r, Math.sin(a) * r, random() * 360, i, random())
  })
}
const ring = (count, radius, draw, from = 0) => Array.from({ length: count }, (_, i) => {
  const a = from + (i / count) * Math.PI * 2
  return draw(Math.cos(a) * radius, Math.sin(a) * radius, (a * 180) / Math.PI, i)
})
const At = ({ x = 0, y = 0, r = 0, s = 1, children }) => (
  <g transform={`translate(${x.toFixed?.(1) ?? x} ${y.toFixed?.(1) ?? y}) rotate(${r}) scale(${s})`}>{children}</g>
)

const Leaf = ({ fill = '#4C8B3B', vein = '#A9D07F' }) => (
  <>
    <path d="M0 26 C-20 14 -20 -14 0 -30 C20 -14 20 14 0 26Z" fill={fill} />
    <path d="M0 24 V-20 M0 8 L-9 0 M0 8 L9 0 M0 -4 L-7 -11 M0 -4 L7 -11" stroke={vein} strokeWidth="2" fill="none" strokeLinecap="round" />
  </>
)
const Rocket = ({ fill = '#3F7F3A' }) => (
  <>
    <path d="M0 44 C-4 28 -5 22 -16 18 C-8 14 -8 8 -18 2 C-8 0 -8 -6 -15 -14 C-6 -14 -8 -30 0 -40 C8 -30 6 -14 15 -14 C8 -6 8 0 18 2 C8 8 8 14 16 18 C5 22 4 28 0 44Z" fill={fill} />
    <path d="M0 50 V-28" stroke="#B7DB93" strokeWidth="2.4" strokeLinecap="round" />
  </>
)
const Thread = () => (
  <path d="M-15 5 C-6 -7 4 7 16 -6 M12 -9 L17 -5 M16 -12 L16 -5" stroke="#C92614" strokeWidth="3.2" fill="none" strokeLinecap="round" />
)
const Tomato = ({ fill, inner }) => (
  <>
    <circle r="19" fill={fill} />
    <circle r="14" fill={inner} />
    {ring(3, 7, (x, y, a) => (
      <At key={a} x={x} y={y} r={a}>
        <ellipse rx="5.6" ry="4.6" fill={fill} />
        <circle cx="-1" cy="-1.5" r="1.3" fill="#FFF0B8" /><circle cx="2" cy="1.5" r="1.3" fill="#FFF0B8" />
      </At>
    ))}
  </>
)
const Fig = () => (
  <>
    <path d="M0 -36 C10 -28 31 -14 31 9 C31 27 17 36 0 36 C-17 36 -31 27 -31 9 C-31 -14 -10 -28 0 -36Z" fill="#4A2458" />
    <path d="M0 -26 C8 -20 25 -10 25 9 C25 23 14 30 0 30 C-14 30 -25 23 -25 9 C-25 -10 -8 -20 0 -26Z" fill="#F4DCC4" />
    <ellipse cy="9" rx="18" ry="16" fill="#D3455B" />
    {scatter(5, 26, 13, (x, y, _, i) => <circle key={i} cx={x} cy={9 + y} r="1.5" fill="#FBE3A2" />)}
  </>
)
const Carrot = ({ fill = '#F07F22' }) => (
  <>
    <path d="M-10 -46 C-5 -53 5 -53 10 -46 C11 -14 5 28 0 56 C-5 28 -11 -14 -10 -46Z" fill={fill} />
    <path d="M-7 -30 H2 M-1 -14 H7 M-5 2 H1" stroke="#B9500D" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M0 -48 C-8 -62 -13 -62 -14 -72 M0 -48 C0 -62 2 -66 2 -78 M0 -48 C8 -60 13 -60 15 -70" stroke="#5E9A45" strokeWidth="4.5" fill="none" strokeLinecap="round" />
  </>
)
const Lemon = () => (
  <>
    <circle r="34" fill="#F2C21B" /><circle r="29" fill="#FFF6D0" />
    {ring(8, 15, (x, y, a) => <At key={a} x={x} y={y} r={a}><path d="M-12 0 L9 -7 C12 -3 12 3 9 7Z" fill="#FFDB4D" /></At>)}
  </>
)
const Strawberry = () => (
  <>
    <path d="M0 -24 C18 -28 28 -14 24 0 C20 16 8 26 0 32 C-8 26 -20 16 -24 0 C-28 -14 -18 -28 0 -24Z" fill="#D92B3A" />
    <path d="M0 -13 C10 -16 16 -7 13 1 C11 10 5 15 0 20 C-5 15 -11 10 -13 1 C-16 -7 -10 -16 0 -13Z" fill="#F9B4B4" />
    <path d="M0 -8 V12" stroke="#FFF" strokeWidth="4" strokeLinecap="round" />
  </>
)
const Crouton = () => (
  <><rect x="-13" y="-13" width="26" height="26" rx="6" fill="#B8712A" /><rect x="-9" y="-11" width="20" height="19" rx="5" fill="#E9B565" /></>
)
const Petal = ({ fill = '#F08FA8' }) => (
  <><path d="M0 20 C-22 8 -20 -18 -6 -18 C-2 -18 0 -14 0 -12 C0 -14 2 -18 6 -18 C20 -18 22 8 0 20Z" fill={fill} /><path d="M0 14 V-4" stroke="#FFF" strokeWidth="2" opacity=".6" strokeLinecap="round" /></>
)

const DISHES = {
  bruschetta: [
    ...[[-62, -34, -24], [58, -52, 14], [8, 62, -6]].map(([x, y, r], n) => (
      <At x={x} y={y} r={r}>
        <path d="M-58 -26 C-60 -48 -20 -46 0 -46 C26 -46 60 -46 58 -22 C62 2 58 34 38 40 C10 46 -28 46 -44 38 C-62 30 -58 0 -58 -26Z" fill="#9A5520" />
        <path d="M-50 -24 C-50 -39 -18 -38 0 -38 C22 -38 51 -38 50 -20 C53 2 50 27 34 32 C10 37 -24 37 -38 31 C-52 24 -50 0 -50 -24Z" fill="#EDBE74" />
        <path d="M-34 -30 L-16 30 M-8 -34 L10 32 M18 -34 L34 26" stroke="#B97531" strokeWidth="5" strokeLinecap="round" />
        <path d="M-32 -8 C-36 -28 -8 -30 0 -20 C12 -32 40 -20 32 -2 C42 14 16 28 4 18 C-10 30 -38 16 -32 -8Z" fill="#FFFBF0" />
        <path d="M-20 -8 C-14 -14 -8 -14 -4 -10 M8 8 C14 12 20 10 23 5" stroke="#E7DCC4" strokeWidth="3" fill="none" strokeLinecap="round" />
        <At x={-22} y={12} s={0.8}><Tomato fill={['#D7301F', '#E88B12', '#D7301F'][n]} inner={['#F0604A', '#FFC04A', '#F0604A'][n]} /></At>
        <At x={16} y={-10} s={0.95}><Tomato fill={['#E88B12', '#D7301F', '#8E2A4F'][n]} inner={['#FFC04A', '#F0604A', '#C65474'][n]} /></At>
        <At x={22} y={20} s={0.62}><Tomato fill="#8E2A4F" inner="#C65474" /></At>
      </At>
    )),
    <g fill="#3A1410">{[[-128, 46, 9], [-108, 72, 6], [-86, 92, 11], [108, 38, 10], [122, 10, 6], [92, 72, 7], [-20, -112, 8], [4, -122, 5]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} />)}</g>,
    <><At x={-58} y={-46} r={30}><Leaf /></At><At x={66} y={-60} r={-50} s={0.9}><Leaf fill="#5C9B45" /></At><At x={2} y={56} r={100} s={0.9}><Leaf /></At></>,
    <><At x={-74} y={-22}><Thread /></At><At x={44} y={-40} r={60}><Thread /></At><At x={20} y={72} r={-30}><Thread /></At></>,
  ],
  bisque: [
    <><circle r="142" fill="#D9CCF0" /><circle r="134" fill="#FFF" /><circle r="122" fill="#C6480F" /><circle r="118" fill="#E5661B" /></>,
    <path d="M-76 -20 C-60 -78 34 -88 66 -36 C90 8 44 58 -6 50 C-46 43 -52 0 -18 -14 C10 -24 34 2 14 16" stroke="#FFE9C9" strokeWidth="13" fill="none" strokeLinecap="round" />,
    <At x={4} y={8} r={-18}>
      <path d="M-62 12 C-54 -34 6 -52 48 -26 C56 -20 54 -8 46 -8 C20 -14 -12 -2 -22 24 C-28 40 -64 36 -62 12Z" fill="#C92614" />
      <path d="M-52 12 C-46 -22 4 -40 40 -22 C14 -20 -20 -8 -32 22 C-36 30 -54 26 -52 12Z" fill="#FFD9C8" />
      <path d="M-44 -10 L-28 10 M-26 -26 L-14 -6 M0 -34 L6 -14 M24 -32 L26 -16" stroke="#E8432B" strokeWidth="6" strokeLinecap="round" />
    </At>,
    <><At x={-54} y={56} r={20}><Crouton /></At><At x={62} y={42} r={48}><Crouton /></At><At x={-72} y={-46} r={70}><Crouton /></At><At x={44} y={-72} r={12}><Crouton /></At></>,
    <g stroke="#4C8B3B" strokeWidth="4" strokeLinecap="round">{scatter(12, 22, 92, (x, y, r, i) => <At key={i} x={x} y={y} r={r}><path d="M-5 0 H5" /></At>)}</g>,
  ],
  salad: [
    <>{ring(13, 88, (x, y, a, i) => <At key={i} x={x} y={y} r={a + 90} s={1.05}><Rocket fill={['#3F7F3A', '#569A45', '#2F6B35'][i % 3]} /></At>)}</>,
    <>{ring(9, 48, (x, y, a, i) => <At key={i} x={x} y={y} r={a + 70}><Rocket fill={['#66A84E', '#4C8B3B'][i % 2]} /></At>, 0.4)}</>,
    <><At x={-52} y={-38} r={-30} s={1.05}><Fig /></At><At x={56} y={-26} r={40}><Fig /></At><At x={-8} y={54} r={170} s={1.08}><Fig /></At></>,
    <>{[[2, -76, 20], [-84, 34, 80], [76, 48, -30], [6, -8, 130]].map(([x, y, r]) => (
      <At key={x} x={x} y={y} r={r}><path d="M-20 0 C-22 -16 -6 -18 0 -10 C6 -18 22 -16 20 0 C22 16 6 18 0 10 C-6 18 -22 16 -20 0Z" fill="#A9672B" /><path d="M-13 -4 C-8 -10 -5 -2 0 -4 C5 -6 8 -10 13 -4 M-12 6 C-6 2 -4 8 0 5 C5 2 7 8 12 5" stroke="#E2A964" strokeWidth="3" fill="none" strokeLinecap="round" /></At>
    ))}</>,
    <>{scatter(33, 34, 112, (x, y, r, i) => <At key={i} x={x} y={y} r={r}><path d="M0 -8 C7 -5 7 5 0 8 C-7 5 -7 -5 0 -8Z" fill="#B3122F" /><circle cx="-2" cy="-2" r="2" fill="#FF9DA8" /></At>)}</>,
  ],
  wagyu: [
    <path d="M-104 26 C-120 -30 -60 -76 -4 -70 C60 -64 118 -46 108 14 C100 70 40 92 -14 86 C-60 82 -92 72 -104 26Z" fill="#5A1220" />,
    <>{[-52, -84, -112].map((x, i) => <At key={x} x={x + 30} y={-30 - i * 10} r={-38 - i * 9} s={0.76}><Carrot fill={['#F07F22', '#F7B21B', '#D95F2B'][i]} /></At>)}</>,
    <>{[0, 1, 2, 3].map((i) => (
      <At key={i} x={-46 + i * 36} y={34 - i * 17} r={-12 + i * 5}>
        <ellipse rx="43" ry="50" fill="#4A2114" /><ellipse rx="36" ry="43" fill="#A34236" /><ellipse rx="29" ry="36" fill="#D9545A" />
        <path d="M-18 -14 C-8 -22 -2 -8 8 -18 M-20 6 C-8 -2 4 14 18 2 M-8 24 C0 16 6 26 14 20 M-6 -30 C0 -26 6 -32 12 -28" stroke="#FBD3CC" strokeWidth="3" fill="none" strokeLinecap="round" />
      </At>
    ))}</>,
    <At x={36} y={-2} r={14}><path d="M-26 2 C-24 -14 -6 -19 10 -15 C24 -12 30 -2 24 7 C16 18 -8 18 -18 13 C-24 11 -27 8 -26 2Z" fill="#E8C869" /><path d="M-22 -1 C-20 -14 -5 -17 9 -13 C21 -10 26 -3 20 3 C12 11 -8 11 -16 7 C-20 5 -23 3 -22 -1Z" fill="#FBE59A" /><path d="M-13 -3 L-6 -6 M-2 3 L5 1 M7 -7 L13 -5 M-3 -9 L1 -10 M12 1 L16 -1" stroke="#4A3520" strokeWidth="3" strokeLinecap="round" /></At>,
    <g strokeLinecap="round">{[[-20, 100, 6], [18, 104, -4], [54, 92, -14]].map(([x, y, r]) => (
      <At key={x} x={x} y={y} r={90 + r}><path d="M0 -40 V40" stroke="#6BA648" strokeWidth="11" /><path d="M0 -52 C-9 -44 -8 -30 0 -22 C8 -30 9 -44 0 -52Z" fill="#3F7F3A" /><path d="M-4 0 L3 6 M4 16 L-3 22" stroke="#3F7F3A" strokeWidth="3" /></At>
    ))}</g>,
  ],
  seabass: [
    <><path d="M-112 8 C-122 -54 -62 -106 4 -108 C74 -108 118 -58 112 4 C108 70 58 110 -6 108 C-70 106 -106 66 -112 8Z" fill="#E59A0A" /><path d="M-104 6 C-112 -50 -56 -98 4 -100 C68 -100 110 -54 104 2 C100 62 52 100 -6 98 C-64 96 -98 60 -104 6Z" fill="#FBC23A" />
      {scatter(21, 120, 98, (x, y, r, i) => <At key={i} x={x} y={y} r={r}><ellipse rx="7" ry="3.4" fill={i % 3 ? '#FFDD7C' : '#EFA51B'} /></At>)}</>,
    <path d="M-92 40 C-98 8 -48 -12 2 -30 C44 -46 92 -44 96 -10 C100 20 66 34 34 46 C2 60 -30 86 -58 78 C-80 72 -88 60 -92 40Z" fill="#FFF3CF" />,
    <At r={-22}>
      <path d="M-88 6 C-78 -34 20 -46 88 -14 C96 -8 94 12 86 18 C30 44 -60 42 -88 6Z" fill="#FFF9F0" />
      <path d="M-82 0 C-68 -34 20 -44 84 -16 C88 -10 86 4 80 8 C28 28 -54 28 -82 0Z" fill="#8C97A8" />
      <path d="M-82 0 C-60 -16 20 -22 85 -8 C86 0 84 5 80 8 C28 28 -54 28 -82 0Z" fill="#C9D0D8" />
      <path d="M-46 -20 L-30 14 M-20 -27 L-4 20 M8 -29 L24 19 M36 -25 L50 14" stroke="#54606F" strokeWidth="5" strokeLinecap="round" />
    </At>,
    <At x={70} y={62} r={20} s={0.86}><Lemon /></At>,
    <>{[[-64, 52], [-40, 70], [-10, 64], [16, 82], [-78, 20], [44, -74], [70, -56]].map(([x, y]) => <g key={x}><circle cx={x} cy={y} r="8" fill="#5E7A34" /><circle cx={x - 2} cy={y - 2} r="3" fill="#A6C16C" /></g>)}</>,
    <><At x={-24} y={-66} r={-20}><Thread /></At><At x={10} y={-82} r={40}><Thread /></At><At x={-66} y={-46} r={80}><Thread /></At><At x={26} y={50} r={10}><Thread /></At></>,
  ],
  harvest: [
    <>{scatter(17, 190, 104, (x, y, _, i) => <circle key={i} cx={x} cy={y} r={5.4} fill={['#EBD3A0', '#F7E6BF', '#D9B676', '#B8543A'][i % 9 === 0 ? 3 : i % 3]} />)}</>,
    <>{[[-54, -40, -30], [-24, -58, 2], [70, 34, 140]].map(([x, y, r], i) => <At key={x} x={x} y={y} r={r} s={0.92}><Carrot fill={['#F07F22', '#8B3A77', '#F7B21B'][i]} /></At>)}</>,
    <>{[[52, -46, 10], [-62, 40, 200], [8, 74, 100]].map(([x, y, r]) => (
      <At key={x} x={x} y={y} r={r}><path d="M-42 14 A42 42 0 1 1 42 14 L22 14 A22 22 0 1 0 -22 14Z" fill="#2F6B35" /><path d="M-38 12 A38 38 0 1 1 38 12 L22 12 A22 22 0 1 0 -22 12Z" fill="#F2951D" /><path d="M-30 -8 L-22 -2 M-6 -30 L-4 -20 M20 -22 L14 -14" stroke="#B9500D" strokeWidth="4" strokeLinecap="round" /></At>
    ))}</>,
    <>{[[2, 6, 24], [36, 20, 17], [-26, 24, 18]].map(([x, y, r]) => <g key={x}><circle cx={x} cy={y} r={r} fill="#6D1233" /><circle cx={x} cy={y} r={r * 0.72} fill="none" stroke="#B53A63" strokeWidth="3" /><circle cx={x} cy={y} r={r * 0.36} fill="none" stroke="#B53A63" strokeWidth="3" /></g>)}</>,
    <path d="M-92 -8 C-70 -40 -60 34 -34 6 C-12 -18 -8 48 18 18 C40 -8 44 44 68 12 C80 -4 88 0 96 -14" stroke="#FFF7E2" strokeWidth="10" fill="none" strokeLinecap="round" />,
    <><At x={-4} y={-18} r={20} s={0.7}><Leaf fill="#569A45" /></At><At x={44} y={52} r={120} s={0.62}><Leaf /></At><At x={-74} y={6} r={-60} s={0.62}><Leaf fill="#569A45" /></At></>,
  ],
  tart: [
    <>{scatter(9, 70, 136, (x, y, r, i, p) => Math.hypot(x, y) > 104 && <At key={i} x={x} y={y} r={r}><path d="M-6 -4 L5 -5 L6 4 L-3 6Z" fill={p > 0.5 ? '#8DB04A' : '#B9CF72'} /></At>)}</>,
    <><path d={`M${ring(28, 1, (x, y) => `${(x * 110).toFixed(1)} ${(y * 110).toFixed(1)}`).map((p, i) => (i ? `A13 13 0 0 1 ${p}` : p)).join('')}A13 13 0 0 1 110 0Z`} fill="#C07F32" /><circle r="102" fill="#E3AB5B" /><circle r="93" fill="#F7C413" /><path d="M-70 -34 A78 78 0 0 1 -14 -76" stroke="#FFE680" strokeWidth="9" fill="none" strokeLinecap="round" /></>,
    <>{ring(12, 66, (x, y, a, i) => (
      <At key={i} x={x} y={y} r={a}>
        <circle r="19" fill="#FFFDF5" /><path d="M-13 6 C-8 14 8 14 13 5" stroke="#E7D9BE" strokeWidth="3" fill="none" /><path d="M-7 -4 C-6 -12 7 -12 7 -3 C7 3 -1 4 -1 -2" stroke="#C98B46" strokeWidth="4" fill="none" strokeLinecap="round" />
      </At>
    ))}</>,
    <><At s={0.88}><Lemon /></At></>,
    <><At x={-2} y={-2} r={30} s={0.6}><Leaf fill="#569A45" /></At></>,
  ],
  dome: [
    <path d="M-128 34 C-98 -6 -84 86 -30 92 C22 98 74 104 122 56 C96 122 24 142 -34 128 C-82 118 -122 84 -128 34Z" fill="#C9721A" />,
    <>{scatter(3, 60, 134, (x, y, _, i, p) => <circle key={i} cx={x} cy={y} r={1.5 + p * 3} fill="#6B3A22" />)}</>,
    <><circle r="88" fill="#22100B" /><circle cx="-3" cy="-4" r="82" fill="#3B1D12" /><circle cx="-10" cy="-13" r="64" fill="#4E2919" /><circle cx="-18" cy="-24" r="42" fill="#643722" /><path d="M-58 -22 A62 62 0 0 1 -14 -64" stroke="#E9C6A6" strokeWidth="10" fill="none" strokeLinecap="round" /></>,
    <path d="M34 -24 C52 -8 50 18 30 34 C24 60 14 66 8 52 C0 44 10 26 4 14 C2 -10 18 -36 34 -24Z" fill="#E08A22" />,
    <g fill="#FFD44F">{[[-8, 4, 10], [10, -12, 50], [-24, 22, 80], [26, 8, 20], [-40, 0, 130], [6, 34, 100]].map(([x, y, r]) => <At key={x} x={x} y={y} r={r}><path d="M-9 -5 L2 -9 L10 -2 L5 8 L-6 6Z" /><path d="M-9 -5 L2 -9 L0 0Z" fill="#FFF1B0" /></At>)}</g>,
    <><At x={86} y={-66} r={30} s={0.8}><Strawberry /></At><At x={104} y={-32} r={100} s={0.62}><Strawberry /></At></>,
  ],
  pannacotta: [
    <path d="M-116 -8 C-128 -76 -52 -122 12 -114 C84 -108 134 -54 118 12 C108 74 60 122 -8 118 C-76 116 -108 60 -116 -8Z" fill="#C81F3B" />,
    <><path d={`M${ring(16, 1, (x, y) => `${(x * 80).toFixed(1)} ${(y * 80).toFixed(1)}`).map((p, i) => (i ? `A17 17 0 0 1 ${p}` : p)).join('')}A17 17 0 0 1 80 0Z`} fill="#F3C3CB" /><circle r="70" fill="#FBDDE0" /><circle cx="-4" cy="-5" r="56" fill="#FFECEC" /><path d="M-44 -18 A48 48 0 0 1 -14 -46" stroke="#FFF" strokeWidth="9" fill="none" strokeLinecap="round" /></>,
    <path d="M-10 -20 C8 -34 34 -18 28 2 C40 20 14 40 -4 28 C-26 34 -36 8 -22 -2 C-26 -12 -18 -20 -10 -20Z" fill="#D92B3A" />,
    <><At x={-86} y={54} r={30} s={0.92}><Strawberry /></At><At x={-50} y={88} r={-10} s={0.8}><Strawberry /></At><At x={90} y={-50} r={200} s={0.86}><Strawberry /></At></>,
    <><At x={4} y={-4} r={-20} s={0.95}><Petal /></At><At x={14} y={14} r={90} s={0.8}><Petal fill="#F6B2C2" /></At><At x={74} y={74} r={40}><Petal /></At><At x={-78} y={-66} r={-50} s={0.9}><Petal fill="#F6B2C2" /></At><At x={-104} y={-26} r={-100} s={0.7}><Petal /></At></>,
  ],
}

export default function Plate({ dish, name }) {
  return (
    <svg viewBox="-205 -205 410 410" className="plate" role="img" aria-label={`Drawing of the ${name}`}>
      <circle cx="7" cy="12" r="192" fill="#B57704" opacity=".45" />
      <circle r="192" fill="#FFFFFF" />
      <circle r="192" fill="none" stroke="#D9CCF0" strokeWidth="3" />
      <circle r="150" fill="#F6F1FD" />
      <circle r="150" fill="none" stroke="#DDD1F1" strokeWidth="3" />
      <g key={dish}>
        {DISHES[dish].map((part, i) => <g key={i} className="serve" style={{ '--i': i }}>{part}</g>)}
      </g>
    </svg>
  )
}
