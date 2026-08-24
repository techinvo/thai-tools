'use client'

import { useState } from 'react'
import { calcAge, formatThaiDate, THAI_MONTHS } from '@/lib/agecalc'
import { zodiacFromBe } from '@/lib/thaiyear'

export default function AgeCalcTool() {
  const nowBe = new Date().getFullYear() + 543
  const [day, setDay] = useState('15')
  const [month, setMonth] = useState('4') // index 0-11
  const [yearBe, setYearBe] = useState('2538')

  const d = parseInt(day, 10)
  const m = parseInt(month, 10)
  const yBe = parseInt(yearBe, 10)
  const yAd = yBe - 543

  let birthDate = null
  let error = null
  if (!isNaN(d) && !isNaN(m) && !isNaN(yBe)) {
    if (yBe < 2300 || yBe > nowBe) {
      error = `กรุณากรอกปี พ.ศ. ระหว่าง 2300 ถึง ${nowBe}`
    } else {
      const candidate = new Date(yAd, m, d)
      // กันวันที่ไม่มีจริง เช่น 31 ก.พ.
      if (candidate.getDate() !== d || candidate.getMonth() !== m) {
        error = 'วันที่ไม่ถูกต้อง กรุณาตรวจสอบวันและเดือน'
      } else if (candidate > new Date()) {
        error = 'วันเกิดอยู่ในอนาคต กรุณาตรวจสอบปี พ.ศ.'
      } else {
        birthDate = candidate
      }
    }
  }

  const age = birthDate ? calcAge(birthDate) : null
  const zodiac = birthDate ? zodiacFromBe(yBe) : null

  return (
    <div className="space-y-5">
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          วันเดือนปีเกิด (ปี พ.ศ.)
        </label>
        <div className="grid grid-cols-3 gap-3 max-w-lg">
          <div>
            <input
              type="number"
              inputMode="numeric"
              min="1" max="31"
              value={day}
              onChange={(e) => setDay(e.target.value)}
              className="input-base text-xl font-semibold w-full text-center"
              aria-label="วันที่"
              placeholder="วัน"
            />
            <p className="text-xs text-gray-400 text-center mt-1">วัน</p>
          </div>
          <div>
            <select
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              className="input-base text-base w-full h-full"
              aria-label="เดือน"
            >
              {THAI_MONTHS.map((name, i) => (
                <option key={name} value={i}>{name}</option>
              ))}
            </select>
            <p className="text-xs text-gray-400 text-center mt-1">เดือน</p>
          </div>
          <div>
            <input
              type="number"
              inputMode="numeric"
              value={yearBe}
              onChange={(e) => setYearBe(e.target.value)}
              className="input-base text-xl font-semibold w-full text-center"
              aria-label="ปี พ.ศ."
              placeholder="พ.ศ."
            />
            <p className="text-xs text-gray-400 text-center mt-1">ปี พ.ศ.</p>
          </div>
        </div>
      </div>

      {error && <p className="text-sm text-red-500">{error}</p>}

      {age && (
        <div className="space-y-3">
          <div className="tool-card p-5 bg-blue-50 dark:bg-blue-950/40 border-blue-200 dark:border-blue-800">
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
              อายุ ณ วันนี้ ({formatThaiDate(new Date())})
            </p>
            <p className="text-3xl font-bold text-gray-900 dark:text-gray-100">
              {age.years} ปี {age.months} เดือน {age.days} วัน
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
              เกิดวัน<strong>{age.bornDayName}</strong>
              {zodiac && <> · ปีนักษัตร <strong>{zodiac}</strong></>}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              ['รวมเป็นเดือน', age.totalMonths.toLocaleString('th-TH') + ' เดือน'],
              ['รวมเป็นสัปดาห์', age.totalWeeks.toLocaleString('th-TH') + ' สัปดาห์'],
              ['รวมเป็นวัน', age.totalDays.toLocaleString('th-TH') + ' วัน'],
              ['ถึงวันเกิดปีหน้า', age.daysToNextBirthday.toLocaleString('th-TH') + ' วัน'],
            ].map(([label, val]) => (
              <div key={label} className="tool-card p-3 text-center">
                <p className="text-xs text-gray-500 dark:text-gray-400">{label}</p>
                <p className="text-base font-semibold text-gray-900 dark:text-gray-100">{val}</p>
              </div>
            ))}
          </div>

          <p className="text-xs text-gray-400 dark:text-gray-500">
            คำนวณจากวันที่ปัจจุบันของเครื่องคุณ · ข้อมูลวันเกิดไม่ถูกส่งออกจากเครื่อง
          </p>
        </div>
      )}
    </div>
  )
}
