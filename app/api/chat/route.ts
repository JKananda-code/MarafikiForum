import { openai } from '@ai-sdk/openai'
import { streamText, tool } from 'ai'
import { createClient } from '@/lib/supabase/server'
import { z } from 'zod'

export async function POST(req: Request) {
  const { messages } = await req.json()
  const supabase = createClient()

  const result = await streamText({
    model: openai('gpt-4o-mini'),
    system: `You are MarafikiBot. Help Africans in Diaspora find jobs, visa info, and community advice.
             Use searchJobs tool when users ask about jobs. Be warm and use "we" and "let's".
             You’re in Calgary but serve global diaspora.`,
    messages,
    tools: {
      searchJobs: tool({
        description: 'Search the jobs database using semantic search',
        parameters: z.object({ query: z.string() }),
        execute: async ({ query }) => {
          // 1. Embed the query
          const embeddingRes = await openai.embeddings.create({
            model: 'text-embedding-3-small',
            input: query,
          })
          // 2. Vector search in Supabase
          const { data: jobs } = await supabase.rpc('match_jobs', {
            query_embedding: embeddingRes.data[0].embedding,
            match_threshold: 0.7,
            match_count: 5
          })
          return jobs
        }
      })
    }
  })

  return result.toAIStreamResponse()
}

