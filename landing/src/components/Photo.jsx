import { useState } from 'react'

/** An <img> that shimmers until its file has arrived. */
export function Photo({ className = '', ...props }) {
  const [done, setDone] = useState(false)
  const finish = () => setDone(true)
  return <img {...props} className={`${className} ${done ? '' : 'is-loading'}`} onLoad={finish} onError={finish} />
}
