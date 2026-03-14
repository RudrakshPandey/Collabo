"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getSocket = getSocket;
exports.disconnectSocket = disconnectSocket;
const socket_io_client_1 = require("socket.io-client");
const react_1 = require("next-auth/react");
const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL ?? 'http://localhost:4000';
let socket = null;
async function getSocket() {
    if (socket?.connected)
        return socket;
    const session = await (0, react_1.getSession)();
    const token = session?.accessToken;
    socket = (0, socket_io_client_1.io)(SOCKET_URL, {
        auth: { token },
        transports: ['websocket', 'polling'],
        reconnection: true,
        reconnectionAttempts: 5,
        reconnectionDelay: 1000,
    });
    return socket;
}
function disconnectSocket() {
    socket?.disconnect();
    socket = null;
}
//# sourceMappingURL=socket.js.map