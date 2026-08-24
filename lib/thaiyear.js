// แปลงปีศักราช: พ.ศ. ↔ ค.ศ. (+ ร.ศ. / จ.ศ. / ม.ศ. / ฮ.ศ. โดยประมาณ)
// พ.ศ. = ค.ศ. + 543

export function beToAd(be) {
  const n = parseInt(be, 10)
  if (isNaN(n)) return null
  return n - 543
}

export function adToBe(ad) {
  const n = parseInt(ad, 10)
  if (isNaN(n)) return null
  return n + 543
}

// ศักราชอื่นๆ จากปี ค.ศ.
// ร.ศ. 1 = พ.ศ. 2325... จริงๆ ร.ศ. = พ.ศ. - 2324 (ร.ศ. 1 เริ่ม พ.ศ. 2325)
// จ.ศ. = พ.ศ. - 1181
// ม.ศ. = พ.ศ. - 621
export function allErasFromAd(ad) {
  const n = parseInt(ad, 10)
  if (isNaN(n)) return null
  const be = n + 543
  return {
    ad: n,                 // คริสต์ศักราช
    be,                    // พุทธศักราช
    rs: be - 2324,         // รัตนโกสินทร์ศก (ใช้ได้ช่วง พ.ศ. 2325–2455)
    cs: be - 1181,         // จุลศักราช
    ms: be - 621,          // มหาศักราช
    heApprox: Math.floor((n - 622) * (33 / 32)) + 1, // ฮิจเราะห์ศักราช (โดยประมาณ)
  }
}

// ปีนักษัตร (ชวด ฉลู ขาล ...) จาก พ.ศ.
const ZODIAC = ['ชวด (หนู)', 'ฉลู (วัว)', 'ขาล (เสือ)', 'เถาะ (กระต่าย)', 'มะโรง (งูใหญ่)', 'มะเส็ง (งูเล็ก)', 'มะเมีย (ม้า)', 'มะแม (แพะ)', 'วอก (ลิง)', 'ระกา (ไก่)', 'จอ (หมา)', 'กุน (หมู)']
export function zodiacFromBe(be) {
  const n = parseInt(be, 10)
  if (isNaN(n)) return null
  // พ.ศ. 2551 = ปีชวด → (2551 - 2551) % 12 = 0
  return ZODIAC[(((n - 2551) % 12) + 12) % 12]
}

export const currentBe = () => new Date().getFullYear() + 543
export const currentAd = () => new Date().getFullYear()
