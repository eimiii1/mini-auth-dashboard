import { NextResponse } from "next/server";

export async function POST(request) {
    const response = NextResponse.json({message: 'Logged out'})
    response.cookies.delete('accessToken')
    return response
}