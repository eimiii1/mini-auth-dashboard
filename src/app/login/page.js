'use client'
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardDescription, CardHeader, CardTitle, CardAction, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

const Login = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const router = useRouter()

    const handleSubmit = async e => {
        e.preventDefault()

        const response = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        })

        if (!response.ok) {
            const errorData = await response.json()
            alert(errorData.message)
        }

        const data = await response.json()
        router.push('/dashboard')
    }

    return (
        <div className="w-screen h-screen flex items-center justify-center">
            <Card className='w-100 shadow-sm'>
                <CardHeader>
                    <CardTitle>Login</CardTitle>
                    <CardDescription>Login to open dashboard!</CardDescription>
                </CardHeader>
                <CardContent>
                    <form
                        className="flex flex-col gap-5"
                        onSubmit={handleSubmit}
                    >
                        <div className="flex flex-col gap-1">
                            <Label>Email</Label>
                            <Input
                                className="focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none"
                                type="email"
                                required
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                            />
                        </div>
                        <div className="flex flex-col gap-1">
                            <Label>Password</Label>
                            <Input
                                className="focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none"
                                type="password"
                                required
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                            />
                        </div>
                        <Button
                        type="submit"
                        >Sign In</Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}

export default Login