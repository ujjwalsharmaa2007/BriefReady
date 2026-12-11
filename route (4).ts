import { NextRequest, NextResponse } from 'next/server';
import { createClient, isSupabaseConfigured } from '@/lib/supabase/server';

const NOT_CONFIGURED = NextResponse.json(
  { error: 'Database not configured. Add Supabase credentials to .env.local.' },
  { status: 503 }
);

export async function GET() {
  if (!isSupabaseConfigured()) return NOT_CONFIGURED;
  try {
    const supabase = await createClient();
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { data, error } = await supabase
      .from('projects')
      .select('id, project_title, original_request, created_at, updated_at')
      .eq('user_id', user.id)
      .order('updated_at', { ascending: false });

    if (error) throw error;

    return NextResponse.json({ success: true, data });
  } catch (err) {
    console.error('[projects GET] Error:', err);
    return NextResponse.json({ error: 'Failed to fetch projects.' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  if (!isSupabaseConfigured()) return NOT_CONFIGURED;
  try {
    const supabase = await createClient();
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const {
      project_title,
      original_request,
      analysis_result,
      project_brief,
      deliverables,
      client_questions,
    } = body;

    if (!original_request || !analysis_result) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const { data, error } = await supabase
      .from('projects')
      .insert({
        user_id: user.id,
        project_title: project_title || 'Untitled Project',
        original_request,
        analysis_result,
        project_brief: project_brief ?? null,
        deliverables: deliverables ?? [],
        client_questions: client_questions ?? [],
      })
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ success: true, data }, { status: 201 });
  } catch (err) {
    console.error('[projects POST] Error:', err);
    return NextResponse.json({ error: 'Failed to save project.' }, { status: 500 });
  }
}
