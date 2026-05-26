const express = require("express");
const http = require("http");
const path = require("path");
const { WebSocketServer } = require("ws");

const app = express();

app.use(express.static(path.join(__dirname, "client")));

const server = http.createServer(app);

const wss = new WebSocketServer({ server });

wss.on("connection", (socket) => {

  console.log("User Connected");

  socket.on("message", (message) => {

    wss.clients.forEach((client) => {

      if (client.readyState === 1) {
        client.send(message.toString());
      }

    });

  });

  socket.on("close", () => {
    console.log("User Disconnected");
  });

});

server.listen(5000, () => {
  console.log("Server Running http://localhost:5000");
});