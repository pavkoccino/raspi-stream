"use client"

import { useSearchParams } from "next/navigation"
import Link from "next/link"

export default function AuthErrorPage() {
    const searchParams = useSearchParams()
    const error = searchParams.get('error')

    const getErrorMessage = (error: string | null) => {
        switch (error) {
            case 'Configuration':
                return 'There is a problem with the server configuration.'
            case 'AccessDenied':
                return 'Access denied. You are not authorized to access this application.'
            case 'Verification':
                return 'The verification token has expired or is invalid.'
            case 'Default':
                return 'An unexpected error occurred during authentication.'
            default:
                return 'An unknown error occurred.'
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black flex items-center justify-center p-4">
            <div className="max-w-md w-full bg-gray-800 rounded-lg shadow-2xl p-8">
                <div className="text-center mb-8">
                    <div className="text-6xl mb-4">⚠️</div>
                    <h1 className="text-3xl font-bold text-white mb-2">
                        Authentication Error
                    </h1>
                    <p className="text-gray-400">
                        There was a problem signing you in
                    </p>
                </div>

                <div className="bg-red-900 border border-red-700 text-red-100 px-4 py-3 rounded-lg mb-6">
                    <div className="flex items-start">
                        <svg className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <div className="text-sm">
                            <p className="font-medium mb-1">Error Details:</p>
                            <p>{getErrorMessage(error)}</p>
                            {error === 'AccessDenied' && (
                                <p className="mt-2 text-red-200">
                                    Please contact an administrator to request access.
                                </p>
                            )}
                        </div>
                    </div>
                </div>

                <div className="space-y-4">
                    <Link
                        href="/auth/signin"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center"
                    >
                        Try Again
                    </Link>

                    <Link
                        href="/"
                        className="w-full bg-gray-700 hover:bg-gray-600 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center"
                    >
                        Go Home
                    </Link>
                </div>

                <div className="mt-8 text-center">
                    <p className="text-gray-400 text-sm">
                        Error Code: {error || 'Unknown'}
                    </p>
                </div>
            </div>
        </div>
    )
}
