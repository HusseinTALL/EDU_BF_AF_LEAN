import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Course, CourseStatus } from './entities/course.entity';

@Injectable()
export class CoursesService {
  constructor(
    @InjectRepository(Course)
    private readonly coursesRepository: Repository<Course>,
  ) {}

  async findAll(options?: {
    page?: number;
    limit?: number;
    subjectId?: string;
    level?: string;
    search?: string;
  }): Promise<{ courses: Course[]; total: number; page: number }> {
    const page = options?.page || 1;
    const limit = options?.limit || 12;
    const skip = (page - 1) * limit;

    const query = this.coursesRepository
      .createQueryBuilder('course')
      .leftJoinAndSelect('course.subject', 'subject')
      .leftJoinAndSelect('course.instructor', 'instructor')
      .where('course.status = :status', { status: CourseStatus.PUBLISHED });

    if (options?.subjectId) {
      query.andWhere('course.subjectId = :subjectId', { subjectId: options.subjectId });
    }

    if (options?.level) {
      query.andWhere('course.level = :level', { level: options.level });
    }

    if (options?.search) {
      query.andWhere('(course.title ILIKE :search OR course.description ILIKE :search)', {
        search: `%${options.search}%`,
      });
    }

    const [courses, total] = await query
      .orderBy('course.createdAt', 'DESC')
      .skip(skip)
      .take(limit)
      .getManyAndCount();

    return { courses, total, page };
  }

  async findOne(id: string): Promise<Course> {
    const course = await this.coursesRepository.findOne({
      where: { id },
      relations: ['subject', 'instructor', 'chapters', 'chapters.lessons'],
    });
    if (!course) {
      throw new NotFoundException(`Course with ID ${id} not found`);
    }
    return course;
  }

  async findBySlug(slug: string): Promise<Course> {
    const course = await this.coursesRepository.findOne({
      where: { slug },
      relations: ['subject', 'instructor', 'chapters', 'chapters.lessons'],
    });
    if (!course) {
      throw new NotFoundException(`Course with slug ${slug} not found`);
    }
    return course;
  }
}
