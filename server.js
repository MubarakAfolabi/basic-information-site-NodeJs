const http = require("node:http");

const server = http.createServer((req, res) => {});

server.listen(8080, "localhost", () => {
  console.log("listening for request on port 8080");
});
