'use client'

import { useState } from 'react'
import { allErasFromAd, zodiacFromBe, currentBe, currentAd } from '@/lib/thaiyear'

export default function YearConverterTool() {
  const [mode, setMode] = useState('be') // 'be' = ใส่ พ.ศ., 'ad' = ใส่ ค.ศ.
  const [value, setValue] = useState(String(currentBe()))

  const num = parseInt(value, 10)
  const valid = !isNaN(num) && num > 0 && num < 10000
  const ad = valid ? (mode === 'be' ? num - 543 : num) : null
  const eras = valid && ad > 0 ? allErasFromAd(ad) : null
  const zodiac = eras ? zodiacFromBe(eras.be) : null

  const setToday = () => {
    setValue(String(mode === 'be' ? currentBe() : currentAd()))
  }

  const switchMode = (m) => {
    if (m === mode) return
    // แปลงค่าที่กรอกไว้ให้ตามโหมดใหม่ เพื่อความต่อเนื่อง
    if (valid) {
      setValue(String(m === 'be' ? num + (mode === 'ad' ? 543 : 0) : num - (mode === 'be' ? 543 : 0)))
    }
    setMode(m)
  }

  return (
    <div className="space-y-5">
      {/* เลือกทิศทาง */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => switchMode('be')}
          className={mode === 'be' ? 'btn-primary px-4 py-2' : 'btn-secondary px-4 py-2'}
        >
          พ.ศ. → ค.ศ.
        </button>
        <button
          onClick={() => switchMode('ad')}
          className={mode === 'ad' ? 'btn-primary px-4 py-2' : 'btn-secondary px-4 py-2'}
        >
          ค.ศ. → พ.ศ.
        </button>
      </div>

      {/* ช่องกรอก */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          กรอกปี {mode === 'be' ? 'พ.ศ. (พุทธศักราช)' : 'ค.ศ. (คริสต์ศักราช)'}
        </label>
        <div className="flex flex-wrap gap-2">
          <input
            type="number"
            inputMode="numeric"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder={mode === 'be' ? 'เช่น 2569' : 'เช่น 2026'}
            className="input-base text-2xl font-semibold w-48"
            aria-label="ปีที่ต้องการแปลง"
          />
          <button onClick={setToday} className="btn-secondary px-4 py-2">ปีปัจจุบัน</button>
        </div>
      </div>

      {/* ผลลัพธ์ */}
      {eras && (
        <div className="space-y-3">
          <div className="tool-card p-5 bg-blue-50 dark:bg-blue-950/40 border-blue-200 dark:border-blue-800">
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">ผลลัพธ์</p>
            <p className="text-3xl font-bold text-gray-900 dark:text-gray-100">
              {mode === 'be' ? (
                <>พ.ศ. {eras.be} = ค.ศ. {eras.ad}</>
              ) : (
                <>ค.ศ. {eras.ad} = พ.ศ. {eras.be}</>
              )}
            </p>
            {zodiac && (
              <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
                ปีนักษัตร: <strong>{zodiac}</strong>
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              ['ร.ศ.', eras.rs, 'รัตนโกสินทร์ศก'],
              ['จ.ศ.', eras.cs, 'จุลศักราช'],
              ['ม.ศ.', eras.ms, 'มหาศักราช'],
              ['ฮ.ศ. (ประมาณ)', eras.heApprox, 'ฮิจเราะห์ศักราช'],
            ].map(([label, val, full]) => (
              <div key={label} className="tool-card p-3 text-center" title={full}>
                <p className="text-xs text-gray-500 dark:text-gray-400">{label}</p>
                <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">{val}</p>
              </div>
            ))}
          </div>

          <p className="text-xs text-gray-400 dark:text-gray-500">
            สูตร: ค.ศ. = พ.ศ. − 543 · ร.ศ. ใช้ได้ช่วง พ.ศ. 2325–2455 · ฮ.ศ. เป็นค่าโดยประมาณ (ปฏิทินจันทรคติ)
          </p>
        </div>
      )}

      {!valid && value !== '' && (
        <p className="text-sm text-red-500">กรุณากรอกปีเป็นตัวเลข เช่น {mode === 'be' ? '2569' : '2026'}</p>
      )}
    </div>
  )
}
