export const onRequestPost: PagesFunction = async (context) => {
  try {
    const payload = (await context.request.json()) as {
      name?: string;
      phone?: string;
      email?: string;
      project?: string;
      preferredUnit?: string;
    };

    if (!payload?.name?.trim() || !payload?.phone?.trim() || !payload?.email?.trim()) {
      return new Response(JSON.stringify({ ok: false, error: 'Missing required fields' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    return new Response(
      JSON.stringify({
        ok: true,
        receivedAt: new Date().toISOString(),
        project: payload.project || 'ANP Corp Portfolio',
      }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  } catch {
    return new Response(JSON.stringify({ ok: false, error: 'Invalid request payload' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
