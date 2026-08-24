'use client'

import { useState } from 'react'
import { bahtText } from '@/lib/bahttext'

export default function BahtTextTool() {
  const [value, setValue] = useState('1234.50')
  const [copied, setCopied] = useState(false)

  const result = value.trim() === '' ? '' : bahtText(value)

  const copy = async () => {
    if (!result) return
    try {
      await navigator.clipboard.writeText(result)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {}
  }

  const examples = ['1234.50', '25000', '999999.99', '0.75', '1000001']

  return (
    <div className="space-y-5">
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          กรอกจำนวนเงิน (บาท)
        </label>
        <input
          type="text"
          inputMode="decimal"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="เช่น 1,234.50"
          className="input-base text-2xl font-semibold w-full sm:w-80"
          aria-label="จำนวนเงินที่ต้องการแปลง"
        />
        <div className="flex flex-wrap gap-2 mt-2">
          {examples.map((ex) => (
            <button
              key={ex}
              onClick={() => setValue(ex)}
              className="btn-ghost text-xs px-2 py-1 text-gray-500 dark:text-gray-400"
            >
              {Number(ex).toLocaleString('th-TH', { minimumFractionDigits: ex.includes('.') ? 2 : 0 })}
            </button>
          ))}
        </div>
      </div>

      {/* ผลลัพธ์ */}
      <div className="tool-card p-5 bg-blue-50 dark:bg-blue-950/40 border-blue-200 dark:border-blue-800">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">คำอ่านภาษาไทย</p>
            {result === null ? (
              <p className="text-red-500">กรุณากรอกจำนวนเงินเป็นตัวเลข เช่น 1234.50</p>
            ) : (
              <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100 break-words">
                {result || '—'}
              </p>
            )}
          </div>
          {result && (
            <button onClick={copy} className="btn-primary px-4 py-2 flex-shrink-0">
              {copied ? '✓ คัดลอกแล้ว' : 'คัดลอก'}
            </button>
          )}
        </div>
      </div>

      <p className="text-xs text-gray-400 dark:text-gray-500">
        ผลลัพธ์ตรงตามฟังก์ชัน BAHTTEXT ของ Excel · รองรับทศนิยม (สตางค์) จุลภาค และจำนวนเกินล้านล้าน · ข้อมูลไม่ถูกส่งออกจากเครื่องของคุณ
      </p>
    </div>
  )
}
