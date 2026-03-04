import type { Request, Response } from "express"
import bcrypt from "bcrypt"
import { prisma } from "@repo/db"
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "@repo/backend-common";
import { createUserSchema, loginUserSchema, createRoomSchema } from "@repo/common/types";



export const signUp = async (req: Request, res: Response) => {
    try {
        const data = createUserSchema.safeParse(req.body);
        if (!data.success) {
            return res.status(400).json({
                message: "Invalid input data",
                errors: data.error.message
            });
        }
        const { email, password } = data.data;
        const existingUser = await prisma.user.findUnique({
            where: {
                email
            }
        })
        if (existingUser) {
            res.status(409).json({
                message: "user already exists"
            })
            return
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await prisma.user.create({
            data: {
                email,
                password: hashedPassword,
            }
        })
        const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: "7d" })
        res.status(201).json({
            token,
            userId: user.id
        })
    } catch (error) {
        res.status(500).json({
            message: "err in signup"
        })

    }
}

export const login = async (req: Request, res: Response) => {
    try {
        const data = loginUserSchema.safeParse(req.body);
        if (!data.success) {
            return res.status(400).json({
                message: "Invalid input data",
                errors: data.error.message
            });
        }
        const { email, password } = data.data;
        const user = await prisma.user.findUnique({
            where: {
                email
            },
        });

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password",
            });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            return res.status(401).json({
                message: "Invalid email or password",
            });
        }

        const token = jwt.sign(
            { userId: user.id },
            JWT_SECRET,
            { expiresIn: "7d" }
        );

        return res.status(200).json({
            token,
            user: {
                id: user.id,
                email: user.email,
            },
        });

    } catch (error) {
        return res.status(500).json({
            message: "Error during login",
        });
    }
};

export const createRoom = async (req: Request, res: Response) => {
    try {
        const parsedData = createRoomSchema.safeParse(req.body);
        if (!parsedData.success) {
            return res.status(400).json({
                message: "Invalid input data",
                errors: parsedData.error.message
            });
        }
        const { name } = parsedData.data;
        const userId = req.userId;
        const room = await prisma.room.create({
            data: {
                slug: name,
                adminId: userId
            }
        })
        res.status(201).json({
            roomId: room.id,
            slug: room.slug
        })
    } catch (error) {
        console.log(error);
        
        res.status(500).json({
            message: "err in creating room"
        })
    }
}