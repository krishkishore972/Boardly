import type { NextFunction, Request, Response } from "express"
import  type { JwtPayload } from "jsonwebtoken"
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "@repo/backend-common";

export const middleware = (req: Request, res: Response, next: NextFunction) => {
    const token = req.headers["authorization"] ?? "";
    try {
        const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload
        if (decoded.userId) {
            req.userId = decoded.userId;
            next();
        } else {
            return res.status(403).json({
                message: "un-authorized",
            });
        }
    } catch (err) {
        return res.status(403).json({
            message: "invalid token",
        });
    }
};