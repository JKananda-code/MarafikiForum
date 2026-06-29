import { openai } from '@ai-sdk/openai'
import { createClient } from '@/lib/supabase/server'

export async function POST(req: Request) {
  const { jobId, text } = await req.json()
  const supabase = createClient()

  const embeddingRes = await openai.embeddings.create({
    model: 'text-embedding-3-small',
    input: text,
  })

  await supabase.from('jobs').update({
    embedding: embeddingRes.data[0].embedding
  }).eq('id', jobId)

  return Response.json({ success: true })
}