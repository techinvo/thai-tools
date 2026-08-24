// แปลงหน่วยพื้นที่ที่ดินไทย: ไร่ / งาน / ตารางวา ↔ ตารางเมตร
// 1 ไร่ = 4 งาน = 400 ตร.วา = 1,600 ตร.ม.
// 1 งาน = 100 ตร.วา = 400 ตร.ม.
// 1 ตร.วา = 4 ตร.ม.

export const SQM_PER_WA = 4
export const SQM_PER_NGAN = 400
export const SQM_PER_RAI = 1600

// ไร่-งาน-วา → ตารางเมตร
export function raiToSqm({ rai = 0, ngan = 0, wa = 0 }) {
  const r = Number(rai) || 0
  const n = Number(ngan) || 0
  const w = Number(wa) || 0
  if (r < 0 || n < 0 || w < 0) return null
  return r * SQM_PER_RAI + n * SQM_PER_NGAN + w * SQM_PER_WA
}

// ตารางเมตร → ไร่-งาน-วา (แยกหน่วย)
export function sqmToRai(sqm) {
  const s = Number(sqm)
  if (isNaN(s) || s < 0) return null
  const rai = Math.floor(s / SQM_PER_RAI)
  const afterRai = s - rai * SQM_PER_RAI
  const ngan = Math.floor(afterRai / SQM_PER_NGAN)
  const afterNgan = afterRai - ngan * SQM_PER_NGAN
  const wa = afterNgan / SQM_PER_WA // อาจมีทศนิยม
  return { rai, ngan, wa: Math.round(wa * 100) / 100 }
}

// ตัวช่วยแสดงผลรวมหลายหน่วย
export function formatArea(sqm) {
  const s = Number(sqm)
  if (isNaN(s)) return null
  return {
    sqm: s,
    sqkm: s / 1e6,
    sqwa: s / SQM_PER_WA,
    ngan: s / SQM_PER_NGAN,
    rai: s / SQM_PER_RAI,
    acre: s / 4046.8564224,
    hectare: s / 10000,
  }
}

// จัดรูปตัวเลขสวยๆ
export function fmt(n, maxDp = 4) {
  if (n === null || n === undefined || isNaN(n)) return '-'
  return Number(n.toFixed(maxDp)).toLocaleString('th-TH', { maximumFractionDigits: maxDp })
}
