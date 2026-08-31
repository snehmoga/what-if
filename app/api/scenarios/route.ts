import { NextResponse } from 'next/server';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

function headers() {
  return { apikey: supabaseKey, Authorization: `Bearer ${supabaseKey}`, 'Content-Type': 'application/json' };
}

function buildScenario(question: string, id: string) {
  const subject = question.replace(/^what if\s*/i, '').replace(/[?!.]+$/, '') || question;
  return {
    id,
    title: subject,
    question,
    summary: `A plausible future where ${subject}. Here is how the world could change across time.`,
    category: 'Fun',
    is_public: true,
    timeline: [
      { period: 'NOW', title: 'The first ripple', description: 'The change happens. Scientists, governments, businesses and ordinary people react immediately.' },
      { period: '1 DAY', title: 'The world responds', description: 'News spreads, markets react and people begin changing their plans around the new reality.' },
      { period: '1 YEAR', title: 'Adaptation begins', description: 'New laws, habits, products and industries emerge as society learns how to live with the change.' },
      { period: '10 YEARS', title: 'A new normal', description: 'Second-order effects reshape cities, technology, culture and the environment.' },
      { period: '100 YEARS', title: 'A different civilization', description: 'The original change is now woven into civilization, with consequences nobody could have predicted at the beginning.' }
    ],
    effects: {
      environment: 'Natural systems experience new pressures and opportunities as people adapt.',
      technology: 'Researchers and engineers develop new tools to solve problems created by the change.',
      society: 'Daily routines, culture, institutions and relationships gradually evolve.',
      economy: 'Markets reorganize around new demand, new industries and new risks.'
    },
    positive_effects: ['New discoveries become possible', 'People invent unexpected solutions', 'New opportunities emerge'],
    negative_effects: ['Existing systems face disruption', 'Some communities adapt more slowly', 'Unintended consequences appear'],
    interesting_facts: ['Small changes can create huge second-order effects.', 'Human systems often adapt faster than physical systems.', 'The strangest consequences may arrive decades later.'],
    final_outcome: 'Humanity adapts, but the world that emerges is fundamentally different.'
  };
}

export async function POST(req: Request) {
  try {
    const { question } = await req.json();
    if (!question?.trim()) return NextResponse.json({ error: 'Question required' }, { status: 400 });
    if (!supabaseUrl || !supabaseKey) return NextResponse.json({ error: 'Supabase environment variables are missing' }, { status: 500 });

    const id = crypto.randomUUID();
    const data = buildScenario(question.trim(), id);
    const response = await fetch(`${supabaseUrl}/rest/v1/scenarios`, {
      method: 'POST',
      headers: { ...headers(), Prefer: 'return=representation' },
      body: JSON.stringify({
        id: data.id,
        title: data.title,
        question: data.question,
        summary: data.summary,
        category: data.category,
        is_public: data.is_public,
        timeline: data.timeline,
        effects: data.effects,
        positive_effects: data.positive_effects,
        negative_effects: data.negative_effects,
        interesting_facts: data.interesting_facts,
        final_outcome: data.final_outcome
      })
    });

    if (!response.ok) {
      const detail = await response.text();
      return NextResponse.json({ error: 'Could not save scenario', detail }, { status: 500 });
    }
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}

export async function GET() {
  const response = await fetch(`${supabaseUrl}/rest/v1/scenarios?select=*&order=created_at.desc`, { headers: headers(), cache: 'no-store' });
  if (!response.ok) return NextResponse.json({ error: 'Could not load scenarios' }, { status: 500 });
  return NextResponse.json(await response.json());
}