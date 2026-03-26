import { NextResponse } from "next/server";
import jwt from 'jsonwebtoken'

export async function GET(request) {
    try {
        const accessToken = request.cookies.get('accessToken')?.value
        if (!accessToken) {
            return NextResponse.json(
                { message: 'No token provided.' },
                { status: 401 }
            )
        }

        jwt.verify(accessToken, process.env.JWT_SECRET)

        return NextResponse.json(
            { message: 'Token valid!' },
            { status: 200 }
        )
    } catch (err) {
        return NextResponse.json(
            { error: err.message },
            { status: 500 }
        )
    }
}