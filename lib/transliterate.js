// ถอดอักษรไทยเป็นโรมัน (ชื่อคน) ตามแนวหลักเกณฑ์ราชบัณฑิตยสภา (RTGS)
// rule-based syllable parser — ครอบคลุมชื่อคนไทยทั่วไป, ผู้ใช้ควรตรวจก่อนใช้ทางการ

// พยัญชนะ: [เสียงต้น, เสียงสะกด]
const CONS = {
  'ก': ['k', 'k'], 'ข': ['kh', 'k'], 'ฃ': ['kh', 'k'], 'ค': ['kh', 'k'], 'ฅ': ['kh', 'k'], 'ฆ': ['kh', 'k'],
  'ง': ['ng', 'ng'],
  'จ': ['ch', 't'], 'ฉ': ['ch', 't'], 'ช': ['ch', 't'], 'ซ': ['s', 't'], 'ฌ': ['ch', 't'],
  'ญ': ['y', 'n'], 'ฎ': ['d', 't'], 'ฏ': ['t', 't'], 'ฐ': ['th', 't'], 'ฑ': ['th', 't'], 'ฒ': ['th', 't'],
  'ณ': ['n', 'n'], 'ด': ['d', 't'], 'ต': ['t', 't'], 'ถ': ['th', 't'], 'ท': ['th', 't'], 'ธ': ['th', 't'],
  'น': ['n', 'n'], 'บ': ['b', 'p'], 'ป': ['p', 'p'], 'ผ': ['ph', 'p'], 'ฝ': ['f', 'p'],
  'พ': ['ph', 'p'], 'ฟ': ['f', 'p'], 'ภ': ['ph', 'p'], 'ม': ['m', 'm'],
  'ย': ['y', ''], 'ร': ['r', 'n'], 'ล': ['l', 'n'], 'ว': ['w', ''],
  'ศ': ['s', 't'], 'ษ': ['s', 't'], 'ส': ['s', 't'], 'ห': ['h', ''], 'ฬ': ['l', 'n'], 'อ': ['', ''], 'ฮ': ['h', ''],
}

const TONE_MARKS = /[่-๋]/g
const VOWEL_AFTER = 'ะัาิีึืุูำ็'
const PRE_VOWELS = 'เแโใไ'
const CLUSTERS = new Set(['กร', 'กล', 'กว', 'ขร', 'ขล', 'ขว', 'คร', 'คล', 'คว', 'ตร', 'ปร', 'ปล', 'พร', 'พล', 'ผล', 'บร', 'บล', 'ดร', 'ฟร', 'ฟล'])

const isCons = (c) => CONS.hasOwnProperty(c)
const hasVowelSign = (s, idx) => {
  const c = s[idx + 1]
  return !!c && VOWEL_AFTER.includes(c)
}

// ตัดการันต์ (รวมเคส ทร์/ตร์/ดร์ ฆ่าสองตัว)
function stripThanthakhat(s) {
  s = s.replace(/([ตทด])ร์/g, '')
  s = s.replace(/[ก-ฮ][ิุ]?์/g, '')
  return s
}

// พยัญชนะที่ idx สามารถ "เริ่มพยางค์ใหม่" ได้ไหม
function canStartSyllable(s, idx) {
  const c = s[idx]
  if (!isCons(c)) return false
  if (hasVowelSign(s, idx)) return true
  const nx = s[idx + 1]
  if (nx && CLUSTERS.has(c + nx) && hasVowelSign(s, idx + 1)) return true
  if (c === 'ห' && nx && 'มนงญยรลว'.includes(nx) && hasVowelSign(s, idx + 1)) return true
  return false
}

function romanizeWord(word) {
  let s = word.normalize('NFC')
  s = stripThanthakhat(s)
  s = s.replace(TONE_MARKS, '').replace(/ๆ/g, '')
  if (!s) return ''

  const syls = []
  let i = 0
  const n = s.length
  let guard = 0

  while (i < n && guard++ < 100) {
    let pre = ''
    let init = ''
    let initCh = ''
    let cluster = ''
    let vowel = null
    let final = ''

    // ---- สระหน้า ----
    if (PRE_VOWELS.includes(s[i])) { pre = s[i]; i++ }

    // ---- ฤ ----
    if (s[i] === 'ฤ') { syls.push('rue'); i++; continue }

    // ---- พยัญชนะต้น ----
    if (i < n && isCons(s[i])) {
      initCh = s[i]
      init = CONS[s[i]][0]
      i++
      // ห นำ
      if (initCh === 'ห' && i < n && isCons(s[i]) && 'มนงญยรลว'.includes(s[i])) {
        init = CONS[s[i]][0]
        initCh = s[i]
        i++
      } else if (i < n && isCons(s[i]) && CLUSTERS.has(initCh + s[i])) {
        // ควบกล้ำ — ต้อง "จริง": ตัวควบมีสระตาม หรือมีสระหน้าครอบ
        const cch = s[i]
        const clusterOk = (pre === 'ไ' || pre === 'ใ')
          ? !hasVowelSign(s, i)                                  // ไกล/ใคร ควบเมื่อตัวควบไม่มีสระของตัวเอง
          : (hasVowelSign(s, i) || pre !== '') && i < n - 1      // ปรีชา (ร+ี), โปรด (โ) — กัน แก้ว (ว ท้าย)
        if (clusterOk) { cluster = CONS[cch][0]; i++ }
      } else if (initCh === 'ท' && s[i] === 'ร' && !pre && hasVowelSign(s, i)) {
        init = 's'; i++   // ทร → ซ (ทราย)
      }
    } else if (!pre) { i++; continue }

    // ---- รร (ร หัน) ----
    if (s[i] === 'ร' && s[i + 1] === 'ร') {
      i += 2
      if (i < n && isCons(s[i]) && !canStartSyllable(s, i)) {
        vowel = 'a'; final = CONS[s[i]][1]; i++
      } else { vowel = 'a'; final = 'n' }
      syls.push(init + cluster + vowel + final)
      continue
    }

    // ---- สระเขียน ----
    let v = ''
    while (i < n && VOWEL_AFTER.includes(s[i])) { v += s[i]; i++ }

    if (pre === 'เ') {
      if (v.includes('ี') && s[i] === 'ย') { vowel = 'ia'; i++ }
      else if (v.includes('ื') && s[i] === 'อ') { vowel = 'uea'; i++ }
      else if (!v && s[i] === 'อ') { vowel = 'oe'; i++ }
      else if (!v && s[i] === 'า') { vowel = 'ao'; i++ }
      else vowel = 'e'
    } else if (pre === 'แ') { vowel = 'ae' }
    else if (pre === 'โ') { vowel = 'o' }
    else if (pre === 'ใ' || pre === 'ไ') {
      vowel = 'ai'
      if (s[i] === 'ย') i++
    } else {
      if (v.includes('ำ')) vowel = 'am'
      else if (v.includes('ั')) {
        if (s[i] === 'ว') { vowel = 'ua'; i++ }
        else if (s[i] === 'ย') { vowel = 'ai'; i++ }
        else vowel = 'a'
      }
      else if (v.includes('า')) vowel = 'a'
      else if (v.includes('ี') || v.includes('ิ')) vowel = 'i'
      else if (v.includes('ึ') || v.includes('ื')) vowel = 'ue'
      else if (v.includes('ู') || v.includes('ุ')) vowel = 'u'
      else if (v.includes('ะ')) vowel = 'a'
    }

    // ---- อ / ว เป็นสระ (ยังไม่มีสระเขียน) ----
    if (vowel === null && s[i] === 'อ') { vowel = 'o'; i++ }
    else if (vowel === null && s[i] === 'ว') {
      if (s[i + 1] === 'ย') { vowel = 'uai'; i += 2 }                     // หมวย
      else if (isCons(s[i + 1]) && !hasVowelSign(s, i + 1)) { vowel = 'ua'; i++ } // สวน
      else if (i + 1 === n) { vowel = 'ua'; i++ }
    }

    // ---- ตัวสะกด / สระแฝง ----
    if (i < n && isCons(s[i])) {
      const nextIsLast = i === n - 1
      if (vowel !== null) {
        // มีสระแล้ว: สะกดเมื่อพยัญชนะถัดไปเริ่มพยางค์ใหม่ไม่ได้
        // (ยกเว้น ย/ว ที่เป็นส่วนของสระประสม เช่น ชาย, แก้ว — ให้กฎด้านล่างจัดการ)
        if (!canStartSyllable(s, i) && !PRE_VOWELS.includes(s[i]) && s[i] !== 'ย' && s[i] !== 'ว') {
          // กันเคสพยัญชนะเดี่ยวท้ายที่ควรเป็นพยางค์ตัวเอง (ไม่พบบ่อยในชื่อ) — สะกดเลย
          final = CONS[s[i]][1]; i++
          // ตัว ร ห้อยท้ายไม่ออกเสียง เช่น จักร
          if (i < n && s[i] === 'ร' && i === n - 1) i++
        }
      } else {
        // ยังไม่มีสระ (สระแฝง)
        if (nextIsLast) {
          vowel = 'o'; final = CONS[s[i]][1]; i++            // สม → som
        } else if (canStartSyllable(s, i)) {
          vowel = 'a'                                          // ชนก → cha-nok
        } else {
          const afterNext = i + 1
          if (canStartSyllable(s, afterNext) || (s[afterNext] && PRE_VOWELS.includes(s[afterNext]))) {
            vowel = 'o'; final = CONS[s[i]][1]; i++           // สมชาย → som-chai, สงกราน → song-kran
          } else {
            vowel = 'a'                                        // กมล → ka-mon (ม ไปเป็นพยางค์ mon)
          }
        }
      }
    }

    // ---- ตัวตามที่เป็นส่วนสระ (ย/ว หลังสระ) ----
    if (i < n && !final) {
      if (s[i] === 'ย') {
        if (vowel === 'a') { vowel = 'ai'; i++ }
        else if (vowel === 'o') { vowel = 'oi'; i++ }
        else if (vowel === 'u') { vowel = 'ui'; i++ }
        else if (vowel === 'oe') { vowel = 'oei'; i++ }
        else if (vowel === 'ua') { vowel = 'uai'; i++ }
        else if (vowel === 'uea') { vowel = 'ueai'; i++ }
      } else if (s[i] === 'ว') {
        if (vowel === 'a') { vowel = 'ao'; i++ }
        else if (vowel === 'i') { vowel = 'io'; i++ }
        else if (vowel === 'e') { vowel = 'eo'; i++ }
        else if (vowel === 'ae') { vowel = 'aeo'; i++ }
        else if (vowel === 'ia') { vowel = 'iao'; i++ }
      }
    }

    if (vowel === null) vowel = 'a'
    syls.push(init + cluster + vowel + final)
  }

  return syls.join('')
}

// API หลัก: รับชื่อเต็ม (เว้นวรรคได้)
export function romanizeThaiName(input) {
  if (!input || typeof input !== 'string') return ''
  return input
    .trim()
    .split(/\s+/)
    .map((w) => {
      const r = romanizeWord(w)
      return r ? r.charAt(0).toUpperCase() + r.slice(1) : ''
    })
    .filter(Boolean)
    .join(' ')
}
