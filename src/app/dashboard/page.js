'use client'
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Spinner } from "@/components/ui/spinner"
import { Button } from "@/components/ui/button"
import { Loader2 } from "lucide-react"

const Dashboard = () => {
    const router = useRouter()
    const [error, setError] = useState(null)
    const [userData, setUserData] = useState(null)
    const [isLoggingOut, setIsLoggingOut] = useState(false)

    const checkAuth = async () => {
        const response = await fetch('/api/auth/check')
        if (!response.ok) {
            router.push('/login')
            throw new Error(response.status)
        }
    }

    const fetchData = async () => {
        try {
            const response = await fetch('/api/dashboard')
            if (!response.ok) {
                const errorData = await response.json()
                throw new Error(errorData.message)
            }

            const data = await response.json()
            setUserData(data.user)
            setError(null)
        } catch (err) {
            setError(err.message)
        }
    }
    
    const handleLogout = async () => {
        setIsLoggingOut(true)
        await fetch('/api/auth/logout', {
            method: 'POST'
        })
        router.push('/login')
    }

    useEffect(() => {
        checkAuth()
        fetchData()
    }, [])

    if (error) {
        return <div>Error loading user data.</div>
    }

    if (!userData) {
        return (
            <div className="flex justify-center items-center w-screen h-screen">
                <div className="flex gap-2 items-center justify-center border p-3 rounded-2xl shadow-xl">
                    <Spinner />
                    <span className="opacity-60 text-sm font-semibold">Loading data</span>
                </div>
            </div>
        )
    }

    return (
        <div
            className="flex justify-center items-center h-screen w-screen"
        >
            <div className="border w-100 h-150 rounded-4xl p-5 shadow-xl">
                <div className="flex flex-col gap-2">
                    <span className="text-xl font-semibold opacity-40"> Welcome, {userData.username}!</span>
                    <span>Email: {userData.email}</span>
                    {isLoggingOut ? (
                        <Button disabled variant='secondary'>
                            <Loader2 className="size-4 animate-spin" />
                            Loading
                        </Button>
                    ) : (
                        <Button variant="outline" onClick={handleLogout}>Sign Out</Button>
                        
                    )}
                </div>
            </div>
        </div>
    )
}

export default Dashboard