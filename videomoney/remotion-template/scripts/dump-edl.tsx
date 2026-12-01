/**
 * Writes the edit decision list of Part 1 as JSON: every shot with its frames,
 * the words spoken over it and the picture events tied to those words.
 *
 *   npx tsx scripts/dump-edl.tsx > ../part1/timing/edit-decision-list.json
 */
import { CAPTION } from "../src/part1/KaraokeCaption";
import { PART1_FPS, PART1_FRAMES, SHOTS } from "../src/part1/Part1";
import { frameAt } from "../src/part1/Shot";
import { CHUNKS, WORDS } from "../src/part1/timing";

/** What the picture does, word by word. Keep in step with src/part1/scenes. */
const PICTURE: Record<string, readonly string[]> = {
  hook: [
    "«Что будет, если Путин» — figure in a suit at the state lectern, flag behind, slow push-in",
    "«умрёт?» — the figure fades out, the light dims, the lectern stays empty",
  ],
  night: [
    "«Допустим,» — the Kremlin wall and clock tower at 3 a.m., moon and stars",
    "«этой ночью.» — the only lit window goes dark on «ночью»",
  ],
  morning: [
    "«Утром» — dissolve to the bedroom, the sun rises in the window, the alarm flips 06:59 → 07:00",
    "«ты» — the hero opens his eyes",
    "«откроешь» — he lifts the phone",
    "«телефон.» — the screen lights up with notifications, he is startled",
  ],
  channels: [
    "«В одном канале» — first channel appears in the messenger on the phone",
    "«сообщение» — message card with the tag «СРОЧНО»",
    "«о смерти,» — black mourning ribbon wipes across the picture in the card",
    "«в другом —» — second channel appears below",
    "«опровержение.» — its card arrives, the picture is crossed out, tag «ФЕЙК»",
  ],
  "no-statement": [
    "«Официального заявления» — empty lectern with microphones, a speech bubble with typing dots",
    "«пока» — the dots stop",
    "«нет.» — the bubble fades away",
  ],
  doors: [
    "«Но за закрытыми дверями» — tall doors close on the warm light, shut on «дверями»",
    "«главный вопрос» — a large question mark rises on the doors",
    "«уже другой.» — the question mark flips into a new, larger accent one on «другой»",
  ],
  orders: [
    "«Кто теперь» — the leader's chair behind the desk is empty, a question mark where the head would be",
    "«отдаёт приказы?» — an order sheet «ПРИКАЗ» with an empty signature line slides in",
  ],
  constitution: [
    "«По Конституции» — the Constitution book",
    "«обязанности президента» — the empty chair with the plate «ПРЕЗИДЕНТ»",
    "«временно» — an hourglass starts running",
    "«исполняет» — a dashed arrow grows from the chair",
    "«председатель правительства.» — a figure in a suit appears, plate «ПРЕМЬЕР»",
  ],
  elections: [
    "«Досрочные выборы» — ballot box, a ballot drops into the slot on «выборы»",
    "«должны пройти» — a second ballot drops",
    "«не позднее» — calendar leaves 1 and 2",
    "«трёх» — leaf 3 with the dark-accent band",
    "«месяцев.» — plate «КРАЙНИЙ СРОК»",
  ],
  "order-clear": [
    "«Кажется,» — checklist of three steps, first tick (премьер — и. о.)",
    "«порядок» — second tick (выборы)",
    "«понятен.» — third tick (до 3 месяцев)",
  ],
  powers: [
    "«Но получить полномочия» — a hand brings in the paper «ПОЛНОМОЧИЯ» with a seal",
    "«ещё не значит» — the sign «≠»",
    "«получить бесспорную власть.» — the Kremlin tower rises on «бесспорную»",
  ],
  decisions: [
    "«Нужно, чтобы» — the new leader at the desk, three executors below",
    "«решения» — the sheet «РЕШЕНИЕ»",
    "«нового руководителя» — desk plate «НОВЫЙ РУКОВОДИТЕЛЬ»",
    "«выполняли,» — the chain of command grows down, three ticks",
  ],
  pillars: [
    "«чтобы его признали те,» — the leader on a slab over three unlit pillars with question marks",
    "«кто контролирует» — the pillars turn solid",
    "«силовые структуры,» — first pillar lights up: shield with a star",
    "«государственный аппарат» — second pillar: building with columns and a flag",
    "«и регионы.» — third pillar: map with pins",
  ],
  handover: [
    "«Передача власти» — two hands meet, one holds a gold key",
    "«может пройти» — the key passes into the other hand",
    "«спокойно,» — tick badge above",
  ],
  groups: [
    "«если ключевые группы» — three figures under the badges of the three groups",
    "«договорятся.» — they join hands",
    "«Но если договорённости нет,» — on «нет» the hands drop, crosses appear between them, the light dims",
  ],
  scale: [
    "«одного официального назначения» — the decree «УКАЗ» lands on the left pan of the scales",
    "«может оказаться» — three weights (forces, apparatus, regions) drop on the right pan",
    "«недостаточно.» — the scales tip, the paper goes up",
  ],
  upstairs: [
    "«И пока наверху» — government building at dawn, two silhouettes in the lit window, the camera looks up",
    "«выясняют,» — first speech bubble with a question mark",
    "«кто руководит,» — second bubble: a chair and a question mark",
  ],
  wake: ["«ты просыпаешься» — the hero in bed from above, alarm 07:00, eyes open on «просыпаешься»"],
  work: [
    "«и собираешься» — the hero from behind with a briefcase, the office block with its lights on",
    "«на работу.» — the metro sign lights up",
  ],
  final: [
    "«Что изменится для тебя раньше:» — the hero between a portrait and a price tag, a question mark above",
    "«фамилия президента» — the portrait lights up, the name plate ПУТИН scrambles into ?????, the hero looks at it",
    "«или сумма на ценнике?» — the price tag lights up and climbs 89 ₽ → 149 ₽, the hero looks at it and gets scared",
  ],
};

const total = PART1_FRAMES;
const shots = SHOTS.map((shot, index) => {
  const next = SHOTS[index + 1];
  const startFrame = frameAt(shot.start, PART1_FPS);
  const endFrame = next ? frameAt(next.start, PART1_FPS) : total;
  const words = WORDS.filter(
    (word) =>
      word.start - CAPTION.lead >= shot.start - 1e-6 &&
      (!next || word.start - CAPTION.lead < next.start - 1e-6),
  );
  return {
    index: index + 1,
    id: shot.id,
    start: Number(shot.start.toFixed(3)),
    end: Number((next ? next.start : total / PART1_FPS).toFixed(3)),
    startFrame,
    endFrame,
    seconds: Number(((endFrame - startFrame) / PART1_FPS).toFixed(2)),
    transition: shot.fade ? `dissolve ${shot.fade}s` : "cut",
    narration: words.map((word) => word.text).join(" "),
    picture: PICTURE[shot.id] ?? [],
  };
});

const report = {
  film: "Part 1",
  status: "FINAL_FORCED_ALIGNED",
  frame: { width: 1080, height: 1920, fps: PART1_FPS, frames: total },
  safeZone: {
    captions: {
      centerX: CAPTION.centerX,
      centerY: CAPTION.centerY,
      maxWidth: CAPTION.maxWidth,
      xRange: [CAPTION.centerX - CAPTION.maxWidth / 2, CAPTION.centerX + CAPTION.maxWidth / 2],
      note: "three-line captions span about y 1146-1418",
    },
    reserved: { top: 210, bottom: 480, rightRail: 150 },
  },
  captions: { chunks: CHUNKS.length, words: WORDS.length, wordsPerChunk: [2, 4] },
  shots,
};

process.stdout.write(`${JSON.stringify(report, null, 1)}\n`);
