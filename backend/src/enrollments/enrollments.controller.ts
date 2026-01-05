import { Controller, Get, Post, Patch, Param, Body, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { EnrollmentsService } from './enrollments.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('enrollments')
@Controller('enrollments')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class EnrollmentsController {
  constructor(private readonly enrollmentsService: EnrollmentsService) {}

  @Get()
  @ApiOperation({ summary: 'Get current user enrollments' })
  async findAll(@Request() req) {
    return this.enrollmentsService.findByUser(req.user.id);
  }

  @Post(':courseId/enroll')
  @ApiOperation({ summary: 'Enroll in a course' })
  async enroll(@Request() req, @Param('courseId') courseId: string) {
    return this.enrollmentsService.enroll(req.user.id, courseId);
  }

  @Patch(':courseId/progress')
  @ApiOperation({ summary: 'Update course progress' })
  async updateProgress(
    @Request() req,
    @Param('courseId') courseId: string,
    @Body() body: { lessonId: string; completed: boolean },
  ) {
    return this.enrollmentsService.updateProgress(
      req.user.id,
      courseId,
      body.lessonId,
      body.completed,
    );
  }
}
