// แปลงจำนวนเงิน (ตัวเลข) เป็นคำอ่านภาษาไทย ตามแบบ BAHTTEXT
// เช่น 1234.50 → "หนึ่งพันสองร้อยสามสิบสี่บาทห้าสิบสตางค์"

const DIGITS = ['ศูนย์', 'หนึ่ง', 'สอง', 'สาม', 'สี่', 'ห้า', 'หก', 'เจ็ด', 'แปด', 'เก้า']
const POSITIONS = ['', 'สิบ', 'ร้อย', 'พัน', 'หมื่น', 'แสน']

// อ่านตัวเลขไม่เกิน 6 หลัก (หนึ่งกลุ่ม "ล้าน")
// hasPreceding = มีจำนวนนำหน้ากลุ่มนี้ (ใช้ตัดสิน "เอ็ด")
function readSixDigits(s, hasPreceding = false) {
  s = s.replace(/^0+/, '')
  if (!s) return ''
  let out = ''
  const len = s.length
  for (let i = 0; i < len; i++) {
    const d = +s[i]
    const pos = len - 1 - i // 0=หน่วย, 1=สิบ, 2=ร้อย, ...
    if (d === 0) continue
    if (pos === 1) {
      if (d === 1) out += 'สิบ'
      else if (d === 2) out += 'ยี่สิบ'
      else out += DIGITS[d] + 'สิบ'
    } else if (pos === 0) {
      if (d === 1 && (len > 1 || hasPreceding)) out += 'เอ็ด'
      else out += DIGITS[d]
    } else {
      out += DIGITS[d] + POSITIONS[pos]
    }
  }
  return out
}

// อ่านจำนวนเต็ม (สตริงตัวเลข) เป็นคำไทย รองรับเกินล้าน (ล้านซ้อน)
export function readThaiNumber(numStr) {
  numStr = String(numStr).replace(/[^\d]/g, '').replace(/^0+/, '')
  if (!numStr) return 'ศูนย์'
  // แบ่งกลุ่มละ 6 หลักจากขวา
  const groups = []
  for (let i = numStr.length; i > 0; i -= 6) {
    groups.unshift(numStr.slice(Math.max(0, i - 6), i))
  }
  let result = ''
  groups.forEach((g, gi) => {
    const read = readSixDigits(g, gi > 0 && result !== '')
    if (read) {
      result += read + 'ล้าน'.repeat(groups.length - 1 - gi)
    }
  })
  return result || 'ศูนย์'
}

// แปลงจำนวนเงินเป็นคำอ่านบาท-สตางค์
export function bahtText(input) {
  if (input === null || input === undefined || input === '') return ''
  // รับทั้ง number และ string (ตัด , และช่องว่าง)
  let str = String(input).replace(/[,\s฿]/g, '')
  if (str === '' || isNaN(Number(str))) return null

  const negative = Number(str) < 0
  str = str.replace(/^-/, '')

  // แยกบาท/สตางค์ — ปัดสตางค์เป็น 2 ตำแหน่ง
  const [intPartRaw, decPartRaw = ''] = str.split('.')
  let baht = intPartRaw.replace(/^0+/, '') || '0'
  let satang = Math.round(Number('0.' + (decPartRaw || '0')) * 100)

  // กรณีสตางค์ปัดขึ้นเป็น 100 → ทดเข้าบาท
  if (satang >= 100) {
    baht = String(BigInt(baht) + 1n)
    satang = 0
  }

  let result = ''
  const hasBaht = baht !== '0'

  if (hasBaht) {
    result += readThaiNumber(baht) + 'บาท'
  }

  if (satang === 0) {
    if (hasBaht) result += 'ถ้วน'
    else result = 'ศูนย์บาทถ้วน'
  } else {
    result += readSixDigits(String(satang)) + 'สตางค์'
  }

  return (negative ? 'ลบ' : '') + result
}
