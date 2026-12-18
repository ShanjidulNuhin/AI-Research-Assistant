
import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Post,
} from '@nestjs/common';
import { AppService } from './app.service.js';
import { TavilyService } from './services/tavily.service.js';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly tavilyService: TavilyService,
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

    const results = await this.tavilyService.search(body.topic.trim());

    return {
      status: 'success',
      topic: body.topic.trim(),
      research: results,
    };
  }
}
