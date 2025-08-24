const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export async function sendVoiceInput(transcript: string, userId: string) {
  const response = await fetch(`${API_URL}/api/voice`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ transcript, userId })
  });
  return response.json();
}

// Placeholder for Voiceflow
export async function getVoiceflowResponse(input: string) {
  // TODO: Integrate Voiceflow when ready
  console.log('Voiceflow integration point:', input);
  return null;
}
