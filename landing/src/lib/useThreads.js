import { useState } from 'react'
import { createPost, createThread, getThreads } from '../services/db.ts'

export function useThreads() {
  const [threads, setThreads] = useState(getThreads)
  return {
    threads,
    async addThread(input) {
      await createThread(input)
      setThreads(getThreads())
    },
    async addReply(threadId, text) {
      await createPost(threadId, text)
      setThreads(getThreads())
    },
  }
}
