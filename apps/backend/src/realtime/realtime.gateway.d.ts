import { OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { DocumentsService } from '../documents/documents.service';
interface AuthSocket extends Socket {
    userId: string;
    userName: string;
}
export declare class RealtimeGateway implements OnGatewayConnection, OnGatewayDisconnect {
    private jwt;
    private config;
    private docs;
    server: Server;
    private socketDocMap;
    private presenceMap;
    constructor(jwt: JwtService, config: ConfigService, docs: DocumentsService);
    handleConnection(socket: AuthSocket): Promise<void>;
    handleDisconnect(socket: AuthSocket): void;
    handleJoin(socket: AuthSocket, payload: {
        documentId: string;
    }): void;
    handleLeave(socket: AuthSocket, payload: {
        documentId: string;
    }): void;
    handleBlockUpdate(socket: AuthSocket, payload: {
        documentId: string;
        blockId: string;
        content: Record<string, unknown>;
    }): Promise<void>;
    handleBlockInsert(socket: AuthSocket, payload: {
        documentId: string;
        type: string;
        content: Record<string, unknown>;
        order: number;
    }): Promise<{
        block: {
            id: string;
            order: number;
            createdAt: Date;
            updatedAt: Date;
            documentId: string;
            type: string;
            content: import("@prisma/client/runtime/library").JsonValue;
        };
    }>;
    handleBlockDelete(socket: AuthSocket, payload: {
        documentId: string;
        blockId: string;
    }): Promise<void>;
    handlePresenceUpdate(socket: AuthSocket, payload: {
        documentId: string;
        cursor: unknown;
    }): void;
    private broadcastPresence;
    private assignColor;
}
export {};
//# sourceMappingURL=realtime.gateway.d.ts.map