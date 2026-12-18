
import { Injectable, InternalServerErrorException } from '@nestjs/common';

@Injectable()
export class OllamaService {
  private readonly ollamaUrl = 'http://127.0.0.1:11434/api/chat';
  private readonly model = 'qwen2.5:3b';

  async generateReport(topic: string, sources: any) {
    try {
      const response = await fetch(this.ollamaUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: this.model,
          stream: false,
          messages: [
            {
              role: 'system',
              content:
                'You are an academic research assistant. Write accurate, structured research reports using only the supplied research sources. Never invent facts or references.',
            },
            {
              role: 'user',
              content: `
Research topic: ${topic}

Research sources:
${JSON.stringify(sources)}

Create a structured academic research report containing:

1. Introduction
2. Key Findings
3. Detailed Analysis
4. Conclusion

Use clear academic language. Cite the supplied source titles when relevant.
If the sources do not support a claim, do not invent it.
`,
            },
          ],
          options: {
            temperature: 0.3,
          },
        }),
      });

      if (!response.ok) {
        throw new Error(`Ollama returned status ${response.status}`);
      }

      const data = await response.json();

      return data.message.content;
    } catch (error) {
      console.error('Ollama error:', error);

      throw new InternalServerErrorException(
        'Could not generate the research report using the local AI model.',
      );
    }
  }
}
