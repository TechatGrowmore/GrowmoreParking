'use client'

import { useState } from 'react'
import Image from 'next/image'

/*
 * next/image that hides itself if the file is missing (e.g. a journey shot that has
 * not been generated yet), leaving the parent's background/placeholder visible.
 */
export default function SafeImage({ className = '', ...props }) {
  const [failed, setFailed] = useState(false)
  if (failed) return null
  // eslint-disable-next-line jsx-a11y/alt-text
  return <Image {...props} className={className} onError={() => setFailed(true)} />
}
