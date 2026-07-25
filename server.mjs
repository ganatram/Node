console.log("hello world");

if (true) {
  import { createServer } from "node:http";
}

const myServer = createServer((req, res) => {
  //  req = new http.IncomingMessage() ;
  //   res = new http.ServerResponse() ;
  res.writeHead(200, { "Content-type": "text/plain" });
  res.end("hello world");
});

myServer.listen(3000, "127.0.0.1", () => {
  console.log("my file server is running");
});
