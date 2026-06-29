import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'

export default async function JobsPage({ searchParams }: { searchParams: { q?: string, country?: string } }) {
  const supabase = createClient()
  let query = supabase.from('jobs').select('*').order('is_featured', { ascending: false }).order('created_at', { ascending: false })

  if (searchParams.country) query = query.eq('country_code', searchParams.country)
  if (searchParams.q) query = query.ilike('title', `%${searchParams.q}%`)

  const { data: jobs } = await query.limit(50)

  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="flex justify-between mb-6">
        <h1 className="text-3xl font-bold">Jobs for Africans in Diaspora</h1>
        <Link href="/jobs/post" className="bg-green-600 text-white px-4 py-2 rounded">Post a Job $49</Link>
      </div>

      <div className="grid gap-4">
        {jobs?.map(job => (
          <div key={job.id} className={`border p-4 rounded-lg ${job.is_featured? 'border-yellow-400 bg-yellow-50' : ''}`}>
            {job.is_featured && <span className="text-xs bg-yellow-400 px-2 py-1 rounded">FEATURED</span>}
            <h2 className="text-xl font-semibold">{job.title}</h2>
            <p className="text-gray-600">{job.company} • {job.location}</p>
            {job.visa_sponsor && <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">Visa Sponsor</span>}
            <Link href={`/jobs/${job.id}`} className="text-green-700 mt-2 inline-block">View Details →</Link>
          </div>
        ))}
      </div>
    </div>
  )
}