import { Body, Controller, Get, Post } from '@nestjs/common';
import { AppService } from './app.service.js';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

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
  startResearch(@Body() body: { topic: string }) {
    return {
      status: 'success',
      message: 'Research request received',
      topic: body.topic,
    };
  }
}
