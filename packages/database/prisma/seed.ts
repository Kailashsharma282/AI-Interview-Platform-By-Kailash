import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database with demo data...');

  // 1. Create a Demo User
  const passwordHash = await bcrypt.hash('demo123', 10);
  const user = await prisma.user.upsert({
    where: { email: 'demo@example.com' },
    update: {},
    create: {
      email: 'demo@example.com',
      password_hash: passwordHash,
      name: 'Demo Candidate',
      target_role: 'Backend Engineer',
      experience_level: 'Mid-Level',
    },
  });

  console.log(`Created user: ${user.name}`);

  // 2. Create a Mock Completed Interview
  const interview = await prisma.interview.create({
    data: {
      user_id: user.id,
      target_role: 'Backend Engineer',
      difficulty: 'Hard',
      topics: ['System Design', 'Redis', 'Node.js'],
      duration_minutes: 30,
      status: 'COMPLETED',
      completed_at: new Date(),
    },
  });

  console.log(`Created interview: ${interview.id}`);

  // 3. Create Questions and Evaluated Answers
  const q1 = await prisma.question.create({
    data: {
      interview_id: interview.id,
      content: 'How would you handle cache invalidation in a distributed system?',
      order_index: 1,
    },
  });

  const a1 = await prisma.answer.create({
    data: {
      interview_id: interview.id,
      question_id: q1.id,
      transcript: 'I would use a cache-aside pattern with TTLs, and if strong consistency is needed, I would publish an invalidation event via Redis Pub/Sub when the database is updated.',
      audio_url: 'mock_url',
    },
  });

  await prisma.evaluation.create({
    data: {
      answer_id: a1.id,
      score: 90,
      feedback: 'Excellent answer. Covered both TTLs and event-driven invalidation.',
    },
  });

  const q2 = await prisma.question.create({
    data: {
      interview_id: interview.id,
      content: 'Can you explain the difference between horizontal and vertical scaling?',
      order_index: 2,
    },
  });

  const a2 = await prisma.answer.create({
    data: {
      interview_id: interview.id,
      question_id: q2.id,
      transcript: 'Vertical scaling is adding more RAM or CPU to a single server. Horizontal scaling is adding more servers to a pool.',
      audio_url: 'mock_url',
    },
  });

  await prisma.evaluation.create({
    data: {
      answer_id: a2.id,
      score: 85,
      feedback: 'Correct definitions. A strong follow-up would mention that horizontal scaling requires stateless services.',
    },
  });

  console.log('Seeding finished successfully.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
