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

    const leadSubject = `New ANP Corp Enquiry: ${payload.project || 'Portfolio'} — ${payload.name}`;

    // Forward lead server-side to propsmartrealty@gmail.com
    try {
      await fetch('https://formsubmit.co/ajax/propsmartrealty@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: leadSubject,
          name: payload.name,
          phone: payload.phone,
          email: payload.email,
          project: payload.project || 'ANP Corp Portfolio',
          preferredUnit: payload.preferredUnit || 'Not specified',
          source: 'anpcorphomes.in',
        }),
      });
    } catch {
      // Do not fail user confirmation if upstream relay is rate-limited
    }

    return new Response(
      JSON.stringify({
        ok: true,
        routedTo: 'propsmartrealty@gmail.com',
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
