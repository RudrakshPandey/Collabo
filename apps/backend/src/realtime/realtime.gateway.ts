import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
  ConnectedSocket,
  MessageBody,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { SOCKET_EVENTS } from '@collabo/shared';
import { DocumentsService } from '../documents/documents.service';

interface AuthSocket extends Socket {
  userId: string;
  userName: string;
}

@WebSocketGateway({
  cors: { origin: '*', credentials: true },
  namespace: '/',
})
export class RealtimeGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  // Map of socketId -> documentId (for cleanup on disconnect)
  private socketDocMap = new Map<string, string>();
  // Map of documentId -> Map<userId, presenceInfo>
  private presenceMap = new Map<string, Map<string, { userId: string; name: string; color: string; cursor?: unknown }>>();

  constructor(
    private jwt: JwtService,
    private config: ConfigService,
    private docs: DocumentsService,
  ) {}

  async handleConnection(socket: AuthSocket) {
    try {
      const token =
        socket.handshake.auth?.token ||
        socket.handshake.headers?.authorization?.replace('Bearer ', '');
      if (!token) { socket.disconnect(); return; }

      const payload = this.jwt.verify(token, {
        secret: this.config.get('JWT_ACCESS_SECRET'),
      }) as { sub: string; email: string; name?: string };

      socket.userId = payload.sub;
      socket.userName = payload.name ?? payload.email;
    } catch {
      socket.disconnect();
    }
  }

  handleDisconnect(socket: AuthSocket) {
    const docId = this.socketDocMap.get(socket.id);
    if (docId) {
      const presence = this.presenceMap.get(docId);
      if (presence) {
        presence.delete(socket.userId);
        this.broadcastPresence(docId);
      }
      this.socketDocMap.delete(socket.id);
    }
  }

  @SubscribeMessage(SOCKET_EVENTS.DOCUMENT_JOIN)
  handleJoin(
    @ConnectedSocket() socket: AuthSocket,
    @MessageBody() payload: { documentId: string },
  ) {
    const { documentId } = payload;
    socket.join(documentId);
    this.socketDocMap.set(socket.id, documentId);

    if (!this.presenceMap.has(documentId)) {
      this.presenceMap.set(documentId, new Map());
    }

    const color = this.assignColor(socket.userId);
    this.presenceMap.get(documentId)!.set(socket.userId, {
      userId: socket.userId,
      name: socket.userName,
      color,
    });

    this.broadcastPresence(documentId);
    socket.emit(SOCKET_EVENTS.DOCUMENT_JOINED, { documentId });
  }

  @SubscribeMessage(SOCKET_EVENTS.DOCUMENT_LEAVE)
  handleLeave(
    @ConnectedSocket() socket: AuthSocket,
    @MessageBody() payload: { documentId: string },
  ) {
    const { documentId } = payload;
    socket.leave(documentId);
    this.socketDocMap.delete(socket.id);

    const presence = this.presenceMap.get(documentId);
    if (presence) {
      presence.delete(socket.userId);
      this.broadcastPresence(documentId);
    }
  }

  @SubscribeMessage(SOCKET_EVENTS.BLOCK_UPDATE)
  async handleBlockUpdate(
    @ConnectedSocket() socket: AuthSocket,
    @MessageBody() payload: { documentId: string; blockId: string; content: Record<string, unknown> },
  ) {
    const { documentId, blockId, content } = payload;
    await this.docs.updateBlock(blockId, content);
    socket.to(documentId).emit(SOCKET_EVENTS.BLOCK_UPDATE, payload);
  }

  @SubscribeMessage(SOCKET_EVENTS.BLOCK_INSERT)
  async handleBlockInsert(
    @ConnectedSocket() socket: AuthSocket,
    @MessageBody() payload: { documentId: string; type: string; content: Record<string, unknown>; order: number },
  ) {
    const { documentId, type, content, order } = payload;
    const block = await this.docs.insertBlock({ documentId, type, content, order });
    socket.to(documentId).emit(SOCKET_EVENTS.BLOCK_INSERT, { ...payload, block });
    return { block };
  }

  @SubscribeMessage(SOCKET_EVENTS.BLOCK_DELETE)
  async handleBlockDelete(
    @ConnectedSocket() socket: AuthSocket,
    @MessageBody() payload: { documentId: string; blockId: string },
  ) {
    const { documentId, blockId } = payload;
    await this.docs.deleteBlock(blockId);
    socket.to(documentId).emit(SOCKET_EVENTS.BLOCK_DELETE, payload);
  }

  @SubscribeMessage(SOCKET_EVENTS.PRESENCE_UPDATE)
  handlePresenceUpdate(
    @ConnectedSocket() socket: AuthSocket,
    @MessageBody() payload: { documentId: string; cursor: unknown },
  ) {
    const { documentId, cursor } = payload;
    const presence = this.presenceMap.get(documentId);
    if (presence?.has(socket.userId)) {
      const entry = presence.get(socket.userId)!;
      entry.cursor = cursor;
    }
    socket.to(documentId).emit(SOCKET_EVENTS.PRESENCE_UPDATE, {
      userId: socket.userId,
      cursor,
    });
  }

  private broadcastPresence(documentId: string) {
    const presence = this.presenceMap.get(documentId);
    const users = presence ? Array.from(presence.values()) : [];
    this.server.to(documentId).emit(SOCKET_EVENTS.PRESENCE_SYNC, { users });
  }

  private assignColor(userId: string): string {
    const COLORS = [
      '#2383E2', '#0F7B6C', '#6940A5', '#E03E3E',
      '#DFAB01', '#D9730D', '#0B6E99', '#AD1A72',
    ];
    let hash = 0;
    for (let i = 0; i < userId.length; i++) {
      hash = userId.charCodeAt(i) + ((hash << 5) - hash);
    }
    return COLORS[Math.abs(hash) % COLORS.length];
  }
}
