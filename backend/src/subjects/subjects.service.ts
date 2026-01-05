import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, IsNull } from 'typeorm';
import { Subject } from './entities/subject.entity';

@Injectable()
export class SubjectsService {
  constructor(
    @InjectRepository(Subject)
    private readonly subjectsRepository: Repository<Subject>,
  ) {}

  async findAll(): Promise<Subject[]> {
    return this.subjectsRepository.find({
      where: { isActive: true },
      order: { order: 'ASC', name: 'ASC' },
      relations: ['children'],
    });
  }

  async findRootSubjects(): Promise<Subject[]> {
    return this.subjectsRepository.find({
      where: { parentId: IsNull(), isActive: true },
      order: { order: 'ASC', name: 'ASC' },
      relations: ['children'],
    });
  }

  async findOne(id: string): Promise<Subject> {
    const subject = await this.subjectsRepository.findOne({
      where: { id },
      relations: ['parent', 'children'],
    });
    if (!subject) {
      throw new NotFoundException(`Subject with ID ${id} not found`);
    }
    return subject;
  }

  async findBySlug(slug: string): Promise<Subject> {
    const subject = await this.subjectsRepository.findOne({
      where: { slug },
      relations: ['parent', 'children'],
    });
    if (!subject) {
      throw new NotFoundException(`Subject with slug ${slug} not found`);
    }
    return subject;
  }

  async create(data: Partial<Subject>): Promise<Subject> {
    const subject = this.subjectsRepository.create(data);
    return this.subjectsRepository.save(subject);
  }

  async update(id: string, data: Partial<Subject>): Promise<Subject> {
    const subject = await this.findOne(id);
    Object.assign(subject, data);
    return this.subjectsRepository.save(subject);
  }

  async remove(id: string): Promise<void> {
    const subject = await this.findOne(id);
    await this.subjectsRepository.remove(subject);
  }
}
