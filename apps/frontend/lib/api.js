"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.api = void 0;
const axios_1 = __importDefault(require("axios"));
const react_1 = require("next-auth/react");
const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000';
exports.api = axios_1.default.create({
    baseURL: `${BASE_URL}/api/v1`,
    withCredentials: true,
    headers: { 'Content-Type': 'application/json' },
});
// Attach JWT from NextAuth session on every request
exports.api.interceptors.request.use(async (config) => {
    if (typeof window !== 'undefined') {
        const session = await (0, react_1.getSession)();
        const token = session?.accessToken;
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
    }
    return config;
});
// Handle 401s gracefully
exports.api.interceptors.response.use((res) => res, (err) => {
    if (err.response?.status === 401 && typeof window !== 'undefined') {
        window.location.href = '/login';
    }
    return Promise.reject(err);
});
//# sourceMappingURL=api.js.map