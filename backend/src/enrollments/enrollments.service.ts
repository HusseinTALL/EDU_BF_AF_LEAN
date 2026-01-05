import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Enrollment, EnrollmentStatus } from './entities/enrollment.entity';

@Injectable()
export class EnrollmentsService {
  constructor(
    @InjectRepository(Enrollment)
    private readonly enrollmentsRepository: Repository<Enrollment>,
  ) {}

  async findByUser(userId: string): Promise<{ enrollments: Enrollment[] }> {
    const enrollments = await this.enrollmentsRepository.find({
      where: { userId },
      relations: ['course', 'course.subject', 'course.instructor'],
      order: { lastAccessedAt: 'DESC' },
    });
    return { enrollments };
  }

  async findOne(userId: string, courseId: string): Promise<Enrollment | null> {
    return this.enrollmentsRepository.findOne({
      where: { userId, courseId },
      relations: ['course'],
    });
  }

  async enroll(userId: string, courseId: string): Promise<{ enrollment: Enrollment }> {
    const existing = await this.findOne(userId, courseId);
    if (existing) {
      throw new ConflictException('Already enrolled in this course');
    }

    const enrollment = this.enrollmentsRepository.create({
      userId,
      courseId,
      status: EnrollmentStatus.ENROLLED,
      completedLessons: [],
    });

    const saved = await this.enrollmentsRepository.save(enrollment);
    return { enrollment: saved };
  }

  async updateProgress(
    userId: string,
    courseId: string,
    lessonId: string,
    completed: boolean,
  ): Promise<Enrollment> {
    const enrollment = await this.findOne(userId, courseId);
    if (!enrollment) {
      throw new NotFoundException('Enrollment not found');
    }

    const completedLessons = enrollment.completedLessons || [];

    if (completed && !completedLessons.includes(lessonId)) {
      completedLessons.push(lessonId);
    } else if (!completed) {
      const index = completedLessons.indexOf(lessonId);
      if (index > -1) completedLessons.splice(index, 1);
    }

    enrollment.completedLessons = completedLessons;
    enrollment.lastAccessedAt = new Date();

    if (enrollment.status === EnrollmentStatus.ENROLLED) {
      enrollment.status = EnrollmentStatus.IN_PROGRESS;
    }

    // Calculate progress (this would need total lessons count)
    // enrollment.progress = (completedLessons.length / totalLessons) * 100;

    return this.enrollmentsRepository.save(enrollment);
  }
}
