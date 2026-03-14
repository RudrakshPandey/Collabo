import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create demo user
  const hashedPassword = await bcrypt.hash('password123', 12);
  const user = await prisma.user.upsert({
    where: { email: 'demo@collabo.dev' },
    update: {},
    create: {
      email: 'demo@collabo.dev',
      name: 'Demo User',
      hashedPassword,
    },
  });

  // Create a workspace
  const workspace = await prisma.workspace.upsert({
    where: { slug: 'demo-workspace' },
    update: {},
    create: {
      name: 'Demo Workspace',
      slug: 'demo-workspace',
      members: { create: { userId: user.id, role: 'OWNER' } },
    },
  });

  // Create a sample document
  const doc = await prisma.document.upsert({
    where: { id: 'seed-doc-1' },
    update: {},
    create: {
      id: 'seed-doc-1',
      title: 'Welcome to Collabo',
      workspaceId: workspace.id,
      icon: '👋',
      order: 1,
    },
  });

  // Create sample blocks
  await prisma.block.createMany({
    skipDuplicates: true,
    data: [
      {
        id: 'seed-block-1',
        documentId: doc.id,
        type: 'heading1',
        content: { text: 'Welcome to Collabo' },
        order: 1,
      },
      {
        id: 'seed-block-2',
        documentId: doc.id,
        type: 'paragraph',
        content: { text: 'This is a real-time collaborative document editor. Start typing to get going!' },
        order: 2,
      },
      {
        id: 'seed-block-3',
        documentId: doc.id,
        type: 'bulletedList',
        content: { text: 'Real-time collaboration with WebSockets' },
        order: 3,
      },
      {
        id: 'seed-block-4',
        documentId: doc.id,
        type: 'bulletedList',
        content: { text: 'Role-based access control' },
        order: 4,
      },
      {
        id: 'seed-block-5',
        documentId: doc.id,
        type: 'bulletedList',
        content: { text: 'Inline comments and threaded replies' },
        order: 5,
      },
    ],
  });

  console.log('✅ Seed complete');
  console.log(`   Demo login: demo@collabo.dev / password123`);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
