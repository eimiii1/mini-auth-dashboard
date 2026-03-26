'use client'
import { Card, CardDescription, CardHeader, CardTitle, CardAction, CardContent, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { useRouter } from "next/navigation"

const Register = () => {
    const [username, setUsername] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const router = useRouter()

    const handleSubmit = async e => {
        e.preventDefault()

        const response = await fetch('/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, email, password })
        })

        if (!response.ok) {
            const errorData = await response.json()
            alert(errorData.message)
        }

        const data = await response.json()
        router.push('/login')
    }

    return (
        <Card className='w-100 shadow-sm'>
            <CardHeader>
                <CardTitle>Register</CardTitle>
                <CardDescription>Sign up with your email and password to get started.</CardDescription>
                <CardAction className='font-semibold'>Login</CardAction>
            </CardHeader>
            <CardContent>
                <form
                    className="flex flex-col gap-5"
                    onSubmit={handleSubmit}
                >
                    <div className="flex flex-col gap-1">
                        <Label>Email Address</Label>
                        <Input
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            type='email'
                            className="focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none"
                            required
                        />
                        <span
                            className="opacity-40"
                        >e.g john@example.com</span>
                    </div>
                    <div className="flex flex-col gap-1">
                        <Label>Username</Label>
                        <Input
                            value={username}
                            onChange={e => setUsername(e.target.value)}
                            type='text'
                            className="focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none"
                            required
                        />
                        <span
                            className="opacity-40"
                        >e.g eimiii1</span>
                    </div>
                    <div className="flex flex-col gap-1">
                        <Label>Password</Label>
                        <Input
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            type='password'
                            className="focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none"
                            required
                        />
                    </div>
                    <Button
                        type="submit"
                    >Sign Up</Button>
                </form>
            </CardContent>
        </Card>
    )
}

export default Register