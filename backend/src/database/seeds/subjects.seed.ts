import { DataSource } from 'typeorm';
import { Subject } from '../../subjects/entities/subject.entity';

export const subjectsData = [
  {
    name: 'Mathematics',
    slug: 'mathematics',
    description: 'Study of numbers, quantities, and shapes',
    iconName: 'calculator',
    color: '#8B5CF6',
    order: 1,
  },
  {
    name: 'Science',
    slug: 'science',
    description: 'Study of the natural world through observation and experiment',
    iconName: 'flask',
    color: '#06B6D4',
    order: 2,
  },
  {
    name: 'Literature',
    slug: 'literature',
    description: 'Study of written works and language arts',
    iconName: 'book-open',
    color: '#EC4899',
    order: 3,
  },
  {
    name: 'History',
    slug: 'history',
    description: 'Study of past events and civilizations',
    iconName: 'landmark',
    color: '#F59E0B',
    order: 4,
  },
  {
    name: 'Languages',
    slug: 'languages',
    description: 'Study of foreign languages and communication',
    iconName: 'globe',
    color: '#10B981',
    order: 5,
  },
  {
    name: 'Arts',
    slug: 'arts',
    description: 'Study of visual and performing arts',
    iconName: 'palette',
    color: '#F43F5E',
    order: 6,
  },
  {
    name: 'Technology',
    slug: 'technology',
    description: 'Study of computers, programming, and digital skills',
    iconName: 'laptop',
    color: '#3B82F6',
    order: 7,
  },
  {
    name: 'Business',
    slug: 'business',
    description: 'Study of commerce, economics, and entrepreneurship',
    iconName: 'briefcase',
    color: '#6366F1',
    order: 8,
  },
];

export async function seedSubjects(dataSource: DataSource): Promise<void> {
  const subjectRepository = dataSource.getRepository(Subject);

  for (const subjectData of subjectsData) {
    const existingSubject = await subjectRepository.findOne({
      where: { slug: subjectData.slug },
    });

    if (!existingSubject) {
      const subject = subjectRepository.create(subjectData);
      await subjectRepository.save(subject);
      console.log(`Created subject: ${subjectData.name}`);
    } else {
      console.log(`Subject already exists: ${subjectData.name}`);
    }
  }
}
