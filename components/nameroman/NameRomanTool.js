'use client'

import { useState } from 'react'
import { romanizeThaiName } from '@/lib/transliterate'

export default function NameRomanTool() {
  const [value, setValue] = useState('สมชาย ใจดี')
  const [copied, setCopied] = useState(false)

  const result = value.trim() ? romanizeThaiName(value) : ''

  const copy = async () => {
    if (!result) return
    try {
      await navigator.clipboard.writeText(result)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {}
  }

  const examples = ['สมชาย ใจดี', 'กมลวรรณ', 'ณัฐพร', 'ไพลิน แก้วมณี']

  return (
    <div className="space-y-5">
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          กรอกชื่อภาษาไทย (ชื่อ-นามสกุล ได้)
        </label>
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="เช่น สมชาย ใจดี"
          className="input-base text-2xl font-semibold w-full"
          aria-label="ชื่อภาษาไทยที่ต้องการถอดเป็นอังกฤษ"
        />
        <div className="flex flex-wrap gap-2 mt-2">
          {examples.map((ex) => (
            <button key={ex} onClick={() => setValue(ex)} className="btn-ghost text-xs px-2 py-1 text-gray-500 dark:text-gray-400">
              {ex}
            </button>
          ))}
        </div>
      </div>

      <div className="tool-card p-5 bg-blue-50 dark:bg-blue-950/40 border-blue-200 dark:border-blue-800">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">สะกดภาษาอังกฤษ (ตามแนวราชบัณฑิตฯ)</p>
            <p className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-gray-100 break-words">
              {result || '—'}
            </p>
          </div>
          {result && (
            <button onClick={copy} className="btn-primary px-4 py-2 flex-shrink-0">
              {copied ? '✓ คัดลอกแล้ว' : 'คัดลอก'}
            </button>
          )}
        </div>
      </div>

      <div className="tool-card p-4 border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/30">
        <p className="text-sm text-amber-800 dark:text-amber-200">
          ⚠️ ระบบถอดเสียงอัตโนมัติตามแนวหลักเกณฑ์ราชบัณฑิตยสภา (RTGS) — ชื่อบางชื่อมีการสะกดเฉพาะตัว
          หรือออกเสียงพิเศษ ควรตรวจสอบก่อนใช้ในเอกสารทางการ เช่น หนังสือเดินทาง
          และสามารถเลือกสะกดแบบที่ครอบครัวใช้ต่อกันมาได้
        </p>
      </div>

      <p className="text-xs text-gray-400 dark:text-gray-500">
        การถอดเสียงทำงานในเบราว์เซอร์ของคุณ 100% — ชื่อที่กรอกไม่ถูกส่งออกจากเครื่อง
      </p>
    </div>
  )
}
