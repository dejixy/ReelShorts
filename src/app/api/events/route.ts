// Receives playback events from the player and logs them.
// On Cloudflare these show up under the Worker's Observability > Logs, searchable by "[event]".
export async function POST(request: Request) {
  try {
    const data = await request.json();
    console.log("[event]", JSON.stringify(data));
  } catch {
    return new Response(null, { status: 400 });
  }
  return new Response(null, { status: 204 });
}
