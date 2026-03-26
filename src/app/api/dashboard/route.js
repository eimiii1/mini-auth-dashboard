import { NextResponse } from "next/server";
import jwt from 'jsonwebtoken'

export async function GET(request) {
    try {
        const token = request.cookies.get('accessToken')?.value
        const data = jwt.verify(token, process.env.JWT_SECRET)

        return NextResponse.json(
            { message: 'Verify token successsful!', user: data },
        )
    } catch (err) {
        return NextResponse.json(
            { message: err.message },
            { status: 500 }
        )
    }
}