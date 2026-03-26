import { NextRequest, NextResponse } from "next/server";
import { z } from 'zod'
import bcrypt from 'bcrypt'
import User from "@/lib/models/User.js";
import { connectDB } from "@/lib/db.js";

const userSchema = z.object({
    username: z.string().min(3).max(20),
    email: z.email(),
    password: z.string().min(8)
})

export async function POST(request) {
    try {
        await connectDB()

        const body = await request.json()
        const result = userSchema.safeParse(body)

        if (!result.success) {
            return NextResponse.json(
                { error: result.error.issues },
                { status: 400 }
            )
        }

        const { username, email, password } = result.data

        const isEmailExisting = await User.findOne({ email })

        if (isEmailExisting) {
            return NextResponse.json(
                { message: 'Email already exists!' },
                { status: 409 }
            )
        }

        const hashedPassword = await bcrypt.hash(password, 10) // ! hash password

        const user = await User.create({
            username,
            email,
            password: hashedPassword
        })

        return NextResponse.json(
            { message: 'Registration successful!', data: { id: user._id, username: user.username, email: user.email } },
            { status: 201 }
        )
    } catch (err) {
        return NextResponse.json(
            { message: 'Internal server error' },
            { status: 500 }
        )
    }
}