
import {
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';

@Injectable()
export class OllamaService {
  private readonly ollamaUrl = 'http://127.0.0.1:11434/api/chat';
  private readonly model = 'qwen2.5:3b';

  async generateReport(topic: string, sources: any) {
    try {
      const results = Array.isArray(sources?.results)
        ? sources.results
        : [];

      const formattedSources = results.map(
        (source: any, index: number) => ({
          reference: `[${index + 1}]`,
          title: source.title,
          url: source.url,
          content: source.content,
          relevanceScore: source.score,
        }),
      );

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
              content: `
You are an academic research assistant.

Write structured, evidence-based research reports.
Use only the supplied research sources.
Never invent facts, statistics, quotations, or references.

Use numbered citations such as [1] and [2] for factual claims.
Every citation must refer to a supplied source.
Do not create citations for sources that do not exist.
If evidence is insufficient, clearly acknowledge the limitation.
`,
            },
            {
              role: 'user',
              content: `
Research topic: ${topic}

Available research sources:
${JSON.stringify(formattedSources, null, 2)}

Write a structured academic research report containing:

1. Introduction
2. Key Findings
3. Detailed Analysis
4. Limitations
5. Conclusion

Requirements:
- Use clear academic language.
- Include numbered citations throughout the report.
- Compare findings where relevant.
- Distinguish established facts from interpretations.
- Do not invent information.
- Do not cite a source unless its information supports the claim.

Finish with a References section listing the supplied sources
using their original reference numbers, titles and URLs.
`,
            },
          ],
          options: {
            temperature: 0.2,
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
