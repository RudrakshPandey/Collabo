"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcrypt = __importStar(require("bcrypt"));
const prisma = new client_1.PrismaClient();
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
//# sourceMappingURL=seed.js.map