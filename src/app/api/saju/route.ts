import { NextResponse } from 'next/server';
import { SYSTEM_PROMPT, getHarnessPrompt } from '@/config/prompts';

export async function POST(request: Request) {
  try {
    const { sajuText } = await request.json();

    if (!sajuText) {
      return NextResponse.json({ error: 'Saju data is required' }, { status: 400 });
    }

    // 로컬 Ollama API 호출
    const response = await fetch('http://localhost:11435/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gemma4:e4b', // 사용자의 요청으로 변경
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: getHarnessPrompt(sajuText) },
        ],
        stream: false,
        format: 'json', // JSON 모드 활성화
      }),
    });

    if (!response.ok) {
      throw new Error(`Ollama API error: ${response.statusText}`);
    }

    const result = await response.json();
    const interpretation = JSON.parse(result.message.content);

    return NextResponse.json(interpretation);
  } catch (error) {
    console.error('Ollama integration error:', error);
    return NextResponse.json(
      { error: 'Failed to generate saju report. Please check if Ollama is running.' },
      { status: 500 }
    );
  }
}
