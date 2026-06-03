import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.quiz.create({
    data: {
      title: 'JavaScript Basics',
      questions: {
        create: [
          {
            type: 'boolean',
            text: 'JavaScript is a compiled language.',
          },
          {
            type: 'input',
            text: 'What keyword is used to declare a constant in JavaScript?',
          },
          {
            type: 'checkbox',
            text: 'Which of the following are JavaScript data types?',
            options: JSON.stringify(['String', 'Integer', 'Boolean', 'Float']),
            correct: JSON.stringify(['String', 'Boolean']),
          },
          {
            type: 'boolean',
            text: 'The === operator checks both value and type.',
          },
          {
            type: 'checkbox',
            text: 'Which methods can be used to iterate over an array?',
            options: JSON.stringify(['forEach', 'map', 'grep', 'filter']),
            correct: JSON.stringify(['forEach', 'map', 'filter']),
          },
        ],
      },
    },
  });

  console.log('Seed completed: "JavaScript Basics" quiz created.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
