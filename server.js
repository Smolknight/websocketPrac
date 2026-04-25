const WebSocket = require('ws');

const wss = new WebSocket.Server({ port: 8802 });
const Server=http.createServer((req,res))
wss.on("connection", (ws) => {
    console.log('connection made')

    ws.on('message', (data) => {
        console.log(`Client has sent ${data}`);
    });

    ws.on('close', () => {
        console.log('client dc');
    });
});