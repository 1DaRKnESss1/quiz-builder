import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateQuizDto } from './dto/create-quiz.dto';

@Injectable()
export class QuizzesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateQuizDto) {
    return this.prisma.quiz.create({
      data: {
        title: dto.title,
        questions: {
          create: dto.questions.map((q) => ({
            type: q.type,
            text: q.text,
            options: q.options ? JSON.stringify(q.options) : null,
            correct: q.correct ? JSON.stringify(q.correct) : null,
          })),
        },
      },
      include: { questions: true },
    });
  }

  async findAll() {
    const quizzes = await this.prisma.quiz.findMany({
      include: { _count: { select: { questions: true } } },
      orderBy: { createdAt: 'desc' },
    });

    return quizzes.map(({ _count, ...quiz }) => ({
      ...quiz,
      questionCount: _count.questions,
    }));
  }

  async findOne(id: number) {
    const quiz = await this.prisma.quiz.findUnique({
      where: { id },
      include: { questions: true },
    });

    if (!quiz) throw new NotFoundException(`Quiz #${id} not found`);

    return {
      ...quiz,
      questions: quiz.questions.map((q) => ({
        ...q,
        options: q.options ? (JSON.parse(q.options) as string[]) : null,
        correct: q.correct ? (JSON.parse(q.correct) as string[]) : null,
      })),
    };
  }

  async remove(id: number) {
    const quiz = await this.prisma.quiz.findUnique({ where: { id } });
    if (!quiz) throw new NotFoundException(`Quiz #${id} not found`);
    await this.prisma.quiz.delete({ where: { id } });
  }
}
