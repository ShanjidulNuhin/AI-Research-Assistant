
import {
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class TavilyService {
  constructor(private readonly configService: ConfigService) {}

  async search(topic: string) {
    const apiKey = this.configService.get<string>('TAVILY_API_KEY');

    if (!apiKey) {
      throw new InternalServerErrorException(
        'Tavily API key is not configured',
      );
    }

    const response = await fetch('https://api.tavily.com/search', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        query: topic,
        search_depth: 'basic',
        max_results: 8,
        include_answer: true,
        include_raw_content: false,
        include_favicon: true,
        include_usage: true,
      }),
    });

    if (!response.ok) {
      throw new InternalServerErrorException(
        `Tavily search failed with status ${response.status}`,
      );
    }

    return response.json();
  }
}
