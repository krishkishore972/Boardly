import type { JwtPayload } from "jsonwebtoken";
import { WebSocketServer,WebSocket } from "ws";
const wss = new WebSocketServer({port:8001})
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "@repo/backend-common";


wss.on("connection",(ws,req) => {

    const url = req.url;

    if (!url) {
        return ws.close(1008,"invalid url")
    }

    const queryParams = new URLSearchParams(url.split("?")[1]);
    const token = queryParams.get("token") || "";
    const decoded = jwt.verify(token,JWT_SECRET) as JwtPayload
    if (!decoded || !decoded.userId) {
        return ws.close(1008,"invalid token")
    }



    ws.on("message",(data) => {     
        ws.send("pong") 
    })
})