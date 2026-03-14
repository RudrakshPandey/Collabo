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
const testing_1 = require("@nestjs/testing");
const common_1 = require("@nestjs/common");
const request = __importStar(require("supertest"));
const app_module_1 = require("../src/app.module");
const prisma_service_1 = require("../src/prisma/prisma.service");
describe('Auth (e2e)', () => {
    let app;
    let prisma;
    beforeAll(async () => {
        const moduleFixture = await testing_1.Test.createTestingModule({
            imports: [app_module_1.AppModule],
        }).compile();
        app = moduleFixture.createNestApplication();
        app.useGlobalPipes(new common_1.ValidationPipe({ whitelist: true, transform: true }));
        app.setGlobalPrefix('api/v1');
        await app.init();
        prisma = app.get(prisma_service_1.PrismaService);
    });
    afterAll(async () => {
        // Clean up test data
        await prisma.user.deleteMany({ where: { email: { contains: '@test.collabo' } } });
        await app.close();
    });
    describe('POST /api/v1/auth/register', () => {
        it('should register a new user and return tokens', async () => {
            const res = await request(app.getHttpServer())
                .post('/api/v1/auth/register')
                .send({ name: 'Test User', email: 'test@test.collabo', password: 'password123' })
                .expect(201);
            expect(res.body.data).toHaveProperty('accessToken');
        });
        it('should reject duplicate email', async () => {
            await request(app.getHttpServer())
                .post('/api/v1/auth/register')
                .send({ name: 'Test User', email: 'test@test.collabo', password: 'password123' })
                .expect(409);
        });
        it('should reject short password', async () => {
            await request(app.getHttpServer())
                .post('/api/v1/auth/register')
                .send({ name: 'Test', email: 'short@test.collabo', password: '123' })
                .expect(400);
        });
    });
    describe('POST /api/v1/auth/login', () => {
        it('should login with valid credentials', async () => {
            const res = await request(app.getHttpServer())
                .post('/api/v1/auth/login')
                .send({ email: 'test@test.collabo', password: 'password123' })
                .expect(200);
            expect(res.body.data).toHaveProperty('accessToken');
        });
        it('should reject invalid credentials', async () => {
            await request(app.getHttpServer())
                .post('/api/v1/auth/login')
                .send({ email: 'test@test.collabo', password: 'wrongpassword' })
                .expect(401);
        });
    });
});
//# sourceMappingURL=auth.e2e-spec.js.map