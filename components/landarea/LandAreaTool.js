'use client'

import { useState } from 'react'
import { raiToSqm, sqmToRai, formatArea, fmt } from '@/lib/landarea'

export default function LandAreaTool() {
  const [mode, setMode] = useState('rai') // 'rai' = ไร่→ตร.ม., 'sqm' = ตร.ม.→ไร่
  const [rai, setRai] = useState('2')
  const [ngan, setNgan] = useState('3')
  const [wa, setWa] = useState('50')
  const [sqm, setSqm] = useState('4600')

  let totalSqm = null
  let raiResult = null

  if (mode === 'rai') {
    totalSqm = raiToSqm({ rai: rai || 0, ngan: ngan || 0, wa: wa || 0 })
  } else {
    const s = Number(sqm)
    if (!isNaN(s) && s >= 0 && sqm !== '') {
      totalSqm = s
      raiResult = sqmToRai(s)
    }
  }
  const area = totalSqm !== null ? formatArea(totalSqm) : null

  const inputCls = 'input-base text-xl font-semibold w-full text-center'

  return (
    <div className="space-y-5">
      {/* เลือกทิศทาง */}
      <div className="flex flex-wrap gap-2">
        <button onClick={() => setMode('rai')} className={mode === 'rai' ? 'btn-primary px-4 py-2' : 'btn-secondary px-4 py-2'}>
          ไร่-งาน-วา → ตร.ม.
        </button>
        <button onClick={() => setMode('sqm')} className={mode === 'sqm' ? 'btn-primary px-4 py-2' : 'btn-secondary px-4 py-2'}>
          ตร.ม. → ไร่-งาน-วา
        </button>
      </div>

      {mode === 'rai' ? (
        <div className="grid grid-cols-3 gap-3 max-w-md">
          {[
            ['ไร่', rai, setRai],
            ['งาน', ngan, setNgan],
            ['ตารางวา', wa, setWa],
          ].map(([label, val, setter]) => (
            <div key={label}>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 text-center">{label}</label>
              <input
                type="number"
                inputMode="decimal"
                min="0"
                value={val}
                onChange={(e) => setter(e.target.value)}
                className={inputCls}
                aria-label={label}
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="max-w-md">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">ตารางเมตร</label>
          <input
            type="number"
            inputMode="decimal"
            min="0"
            value={sqm}
            onChange={(e) => setSqm(e.target.value)}
            placeholder="เช่น 4600"
            className="input-base text-xl font-semibold w-56"
            aria-label="ตารางเมตร"
          />
        </div>
      )}

      {/* ผลลัพธ์ */}
      {area && (
        <div className="space-y-3">
          <div className="tool-card p-5 bg-blue-50 dark:bg-blue-950/40 border-blue-200 dark:border-blue-800">
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">ผลลัพธ์</p>
            {mode === 'rai' ? (
              <p className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                {fmt(area.sqm, 2)} ตารางเมตร
              </p>
            ) : (
              raiResult && (
                <p className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                  {raiResult.rai} ไร่ {raiResult.ngan} งาน {fmt(raiResult.wa, 2)} ตารางวา
                </p>
              )
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {[
              ['ตารางวา', fmt(area.sqwa, 2)],
              ['งาน', fmt(area.ngan, 4)],
              ['ไร่', fmt(area.rai, 4)],
              ['ตารางกิโลเมตร', fmt(area.sqkm, 6)],
              ['เอเคอร์', fmt(area.acre, 4)],
              ['เฮกตาร์', fmt(area.hectare, 4)],
            ].map(([label, val]) => (
              <div key={label} className="tool-card p-3 text-center">
                <p className="text-xs text-gray-500 dark:text-gray-400">{label}</p>
                <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">{val}</p>
              </div>
            ))}
          </div>

          <p className="text-xs text-gray-400 dark:text-gray-500">
            สูตร: 1 ไร่ = 4 งาน = 400 ตารางวา = 1,600 ตร.ม. · 1 งาน = 100 ตารางวา = 400 ตร.ม. · 1 ตารางวา = 4 ตร.ม.
          </p>
        </div>
      )}
    </div>
  )
}
