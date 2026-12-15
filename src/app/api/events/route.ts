// Receives playback events from the player and logs them.
// On Vercel these show up under the project's Logs tab, filterable by "[event]".
export async function POST(request: Request) {
  try {
    const data = await request.json();
    console.log("[event]", JSON.stringify(data));
  } catch {
    return new Response(null, { status: 400 });
  }
  return new Response(null, { status: 204 });
}
