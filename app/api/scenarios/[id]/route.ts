import { NextResponse } from 'next/server';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  if (!supabaseUrl || !supabaseKey) return NextResponse.json({ error: 'Supabase environment variables are missing' }, { status: 500 });
  const response = await fetch(`${supabaseUrl}/rest/v1/scenarios?id=eq.${encodeURIComponent(params.id)}&select=*`, {
    headers: { apikey: supabaseKey, Authorization: `Bearer ${supabaseKey}` },
    cache: 'no-store'
  });
  if (!response.ok) return NextResponse.json({ error: 'Could not load scenario' }, { status: 500 });
  const rows = await response.json();
  if (!rows.length) return NextResponse.json({ error: 'Scenario not found' }, { status: 404 });
  return NextResponse.json(rows[0]);
}