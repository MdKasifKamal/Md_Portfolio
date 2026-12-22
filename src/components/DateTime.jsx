import { useEffect, useState } from 'react'

const DateTime = () => {
  const [dateTime, setDateTime] = useState('')

  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date()
      setDateTime(now.toLocaleString(undefined, {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        second: '2-digit'
      }))
    }

    updateDateTime()
    const interval = window.setInterval(updateDateTime, 1000)

    return () => window.clearInterval(interval)
  }, [])

  return (
    <time>{dateTime}</time>
  )
}

export default DateTime