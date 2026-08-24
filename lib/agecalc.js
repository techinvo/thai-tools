// คำนวณอายุจากวันเกิด (รองรับปี พ.ศ.) → อายุ ปี/เดือน/วัน + ข้อมูลเสริม

const THAI_DAYS = ['อาทิตย์', 'จันทร์', 'อังคาร', 'พุธ', 'พฤหัสบดี', 'ศุกร์', 'เสาร์']
const THAI_MONTHS = ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม']

// คำนวณอายุ ณ วันที่กำหนด (default = วันนี้)
// birthDate: JS Date
export function calcAge(birthDate, atDate = new Date()) {
  if (!(birthDate instanceof Date) || isNaN(birthDate)) return null
  const at = new Date(atDate.getFullYear(), atDate.getMonth(), atDate.getDate())
  const birth = new Date(birthDate.getFullYear(), birthDate.getMonth(), birthDate.getDate())
  if (birth > at) return null

  let years = at.getFullYear() - birth.getFullYear()
  let months = at.getMonth() - birth.getMonth()
  let days = at.getDate() - birth.getDate()

  if (days < 0) {
    months -= 1
    // จำนวนวันของเดือนก่อนหน้า at
    const prevMonthDays = new Date(at.getFullYear(), at.getMonth(), 0).getDate()
    days += prevMonthDays
  }
  if (months < 0) {
    years -= 1
    months += 12
  }

  // วันเกิดถัดไป
  let nextBirthday = new Date(at.getFullYear(), birth.getMonth(), birth.getDate())
  if (nextBirthday <= at) {
    nextBirthday = new Date(at.getFullYear() + 1, birth.getMonth(), birth.getDate())
  }
  const daysToNextBirthday = Math.round((nextBirthday - at) / 86400000)

  // รวมเป็นหน่วยต่างๆ
  const totalDays = Math.round((at - birth) / 86400000)

  return {
    years,
    months,
    days,
    totalDays,
    totalWeeks: Math.floor(totalDays / 7),
    totalMonths: years * 12 + months,
    daysToNextBirthday,
    bornDayName: THAI_DAYS[birth.getDay()],
    zodiacBe: birth.getFullYear() + 543,
  }
}

// นับวันระหว่างวันที่สองวัน
export function daysBetween(d1, d2) {
  if (!(d1 instanceof Date) || !(d2 instanceof Date) || isNaN(d1) || isNaN(d2)) return null
  const a = new Date(d1.getFullYear(), d1.getMonth(), d1.getDate())
  const b = new Date(d2.getFullYear(), d2.getMonth(), d2.getDate())
  return Math.abs(Math.round((b - a) / 86400000))
}

// แสดงวันที่แบบไทย เช่น "24 สิงหาคม 2569"
export function formatThaiDate(date) {
  if (!(date instanceof Date) || isNaN(date)) return '-'
  return `${date.getDate()} ${THAI_MONTHS[date.getMonth()]} ${date.getFullYear() + 543}`
}

export { THAI_DAYS, THAI_MONTHS }
