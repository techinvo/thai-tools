import { bahtText, readThaiNumber } from './lib/bahttext.js'
import { beToAd, adToBe, allErasFromAd, zodiacFromBe } from './lib/thaiyear.js'
import { raiToSqm, sqmToRai, formatArea } from './lib/landarea.js'
import { calcAge, daysBetween, formatThaiDate } from './lib/agecalc.js'

const cases = [
  [1234.5, 'หนึ่งพันสองร้อยสามสิบสี่บาทห้าสิบสตางค์'],
  [11, 'สิบเอ็ดบาทถ้วน'],
  [21, 'ยี่สิบเอ็ดบาทถ้วน'],
  [101, 'หนึ่งร้อยเอ็ดบาทถ้วน'],
  [1000001, 'หนึ่งล้านเอ็ดบาทถ้วน'],
  [0.75, 'เจ็ดสิบห้าสตางค์'],
  [0, 'ศูนย์บาทถ้วน'],
  [12000000, 'สิบสองล้านบาทถ้วน'],
  [1000000, 'หนึ่งล้านบาทถ้วน'],
  [25.999, 'ยี่สิบหกบาทถ้วน'],
  [-150.25, 'ลบหนึ่งร้อยห้าสิบบาทยี่สิบห้าสตางค์'],
  ['1,234,567.89', 'หนึ่งล้านสองแสนสามหมื่นสี่พันห้าร้อยหกสิบเจ็ดบาทแปดสิบเก้าสตางค์'],
  [999999999.99, 'เก้าร้อยเก้าสิบเก้าล้านเก้าแสนเก้าหมื่นเก้าพันเก้าร้อยเก้าสิบเก้าบาทเก้าสิบเก้าสตางค์'],
  [100000000000000, 'หนึ่งร้อยล้านล้านบาทถ้วน'],
]

let pass = 0, fail = 0
for (const [input, expected] of cases) {
  const got = bahtText(input)
  if (got === expected) { pass++; console.log(`PASS  ${input} → ${got}`) }
  else { fail++; console.log(`FAIL  ${input}\n   expected: ${expected}\n   got:      ${got}`) }
}

console.log('\n=== thaiyear ===')
console.log('beToAd(2569) =', beToAd(2569), '(expect 2026)')
console.log('adToBe(2026) =', adToBe(2026), '(expect 2569)')
console.log('allErasFromAd(2026) =', JSON.stringify(allErasFromAd(2026)))
console.log('zodiacFromBe(2551) =', zodiacFromBe(2551), '(expect ชวด)')
console.log('zodiacFromBe(2569) =', zodiacFromBe(2569))

console.log('\n=== landarea ===')
console.log('raiToSqm 2ไร่3งาน50วา =', raiToSqm({ rai: 2, ngan: 3, wa: 50 }), '(expect 2*1600+3*400+50*4 = 4600)')
console.log('sqmToRai(4600) =', JSON.stringify(sqmToRai(4600)), '(expect {rai:2,ngan:3,wa:50})')
console.log('sqmToRai(1650) =', JSON.stringify(sqmToRai(1650)), '(expect {rai:1,ngan:0,wa:12.5})')

console.log('\n=== agecalc ===')
const birth = new Date(1995, 4, 15) // 15 พ.ค. 1995
const at = new Date(2026, 7, 24)    // 24 ส.ค. 2026
console.log('calcAge:', JSON.stringify(calcAge(birth, at)))
console.log('(expect years:31 months:3 days:9)')
console.log('daysBetween:', daysBetween(new Date(2026, 0, 1), new Date(2026, 0, 31)), '(expect 30)')
console.log('formatThaiDate:', formatThaiDate(at), '(expect 24 สิงหาคม 2569)')

console.log(`\n=== RESULT: ${pass} pass, ${fail} fail ===`)
process.exit(fail ? 1 : 0)
