import { NextResponse } from "next/server";
import jwt from 'jsonwebtoken'
import User from "@/lib/models/User.js";
import bcrypt from 'bcrypt'
import { connectDB } from "@/lib/db.js";
import { z } from 'zod'

const userSchema = z.object({
    email: z.string(),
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

        const { email, password } = result.data

        const user = await User.findOne({ email })
        if (!user) {
            return NextResponse.json(
                { message: "Email doesn't exists!" },
                { status: 404 }
            )
        }

        // * if email exists -> compare password

        const compare = await bcrypt.compare(password, user.password)
        if (!compare) {
            return NextResponse.json(
                { message: 'Wrong password. please try again.' },
                { status: 401 }
            )
        }

        // ! compare is true -> create a session token 
        const token = jwt.sign(
            { id: user._id, username: user.username, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        )

        const response = NextResponse.json(
            { message: 'Account logged in!', accessToken: token },
            { status: 200 }
        )

        response.cookies.set('accessToken', token, {
            httpOnly: true,
            secure: true,
            sameSite: 'strict',
            maxAge: 24 * 60 * 60
        })

        return response
    } catch (err) {
        return NextResponse.json(
            { message: 'Internal server error.' },
            { status: 500 }
        )
    }
}