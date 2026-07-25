// using require un-conditionally
/* const createServer = require("node:http");

const myServer = createServer((req, res) => {
  //  req = new http.IncomingMessage() ;
  //   res = new http.ServerResponse() ;
  res.writeHead(200, { "Content-type": "text/plain" });
  res.end("hello world");
});

myServer.listen(3000, "127.0.0.1", () => {
  console.log("my file server is running");
}); */

// using require conditionally

let createServer; // Declare it outside the block so it survives

if (true) {
  // Require the module, and assign just the createServer function to your outer variable
  const http = require("node:http");
  createServer = http.createServer;
}

console.log("hello world");

// Now createServer exists here!
const myServer = createServer((req, res) => {
  res.writeHead(200, { "Content-type": "text/plain" });
  res.end("hello world");
});

myServer.listen(3000, "127.0.0.1", () => {
  console.log("my file server is running");
});
