import WebSocket from "ws";
import { WebSocketServer } from "ws";

const wss = new WebSocketServer({ port: 8080 });

// connection event
wss.on("connection", (socket, request) => {
  const ip = request.socket.remoteAddress;

  socket.on("message", (rawData) => {
    const message = rawData.toString();
    console.log(rawData);

    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN)
        client.send(`Server broadcast ${message}`);
    });
  });

  socket.on("error", (err) => {
    console.log(`Error:  ${err.message} ${ip}`);
  });

  socket.on("close", () => {
    console.log("Client Disconnected");
  });
});

console.log(`websocket server is live on ws://localhost:8080`);
