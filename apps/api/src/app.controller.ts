
import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Post,
} from '@nestjs/common';
import { AppService } from './app.service.js';
import { TavilyService } from './services/tavily.service.js';
import { OllamaService } from './services/ollama.service.js';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly tavilyService: TavilyService,
    private readonly ollamaService: OllamaService,
  ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('health')
  getHealth() {
    return {
      status: 'ok',
      message: 'AI Research Assistant API is running',
      timestamp: new Date().toISOString(),
    };
  }

  @Post('research')
  async startResearch(@Body() body: { topic: string }) {
    if (
      typeof body?.topic !== 'string' ||
      !body.topic.trim() ||
      body.topic.length > 400
    ) {
      throw new BadRequestException(
        'Please provide a research topic (maximum 400 characters)',
      );
    }

    const topic = body.topic.trim();

    const results = await this.tavilyService.search(topic);

    const report = await this.ollamaService.generateReport(
      topic,
      results,
    );

    return {
      status: 'success',
      topic,
      report,
      sources: results,
    };
  }
}
