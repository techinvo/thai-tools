import { romanizeThaiName } from './lib/transliterate.js'

// ชื่อจริงคนไทย + คำถอดตามหลักราชบัณฑิตฯ
const cases = [
  ['สมชาย', 'Somchai'],
  ['สมหญิง', 'Somying'],
  ['ชิน', 'Chin'],
  ['กมล', 'Kamon'],
  ['สุดา', 'Suda'],
  ['วิชัย', 'Wichai'],
  ['มานะ', 'Mana'],
  ['ปรีชา', 'Pricha'],
  ['อรุณ', 'Arun'],
  ['นคร', 'Nakhon'],
  ['สงกรานต์', 'Songkran'],
  ['จันทร์', 'Chan'],
  ['ศักดิ์', 'Sak'],
  ['พร', 'Phon'],
  ['แก้ว', 'Kaeo'],
  ['บุญ', 'Bun'],
  ['ธรรม', 'Tham'],
  ['วรรณ', 'Wan'],
  ['เอก', 'Ek'],
  ['โชค', 'Chok'],
  ['ใจ', 'Chai'],
  ['ไพลิน', 'Phailin'],
  ['ฟ้า', 'Fa'],
  ['น้ำ', 'Nam'],
  ['อภิสิทธิ์', 'Aphisit'],
  
  ['หนึ่ง', 'Nueng'],
  ['หมวย', 'Muai'],
  ['เดือน', 'Duean'],
  ['เมีย' , 'Mia'],
  ['สมชาย ใจดี', 'Somchai Chaidi'],
]

let pass = 0, fail = 0
for (const [thai, expect] of cases) {
  const got = romanizeThaiName(thai)
  if (got === expect) { pass++; console.log(`PASS ${thai} → ${got}`) }
  else { fail++; console.log(`FAIL ${thai} → got "${got}" expect "${expect}"`) }
}
console.log(`\n=== ${pass} pass / ${fail} fail ===`)
