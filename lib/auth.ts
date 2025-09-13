import { NextAuthOptions } from "next-auth"
import GoogleProvider from "next-auth/providers/google"

// Define allowed email domains or specific emails
const ALLOWED_EMAILS: string[] = [
    // Add your allowed email addresses here
    "pekpavel96@gmail.com",
    "maylintarazona@gmail.com"
    // "another-user@gmail.com", 
]

// Alternative: Allow emails from specific domains
const ALLOWED_DOMAINS: string[] = [
    // Add your allowed domains here  
    // "yourdomain.com",
    // "yourcompany.com",
]

export const authOptions: NextAuthOptions = {
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
        }),
    ],
    callbacks: {
        async signIn({ user, account, profile }) {
            // Allow sign in only for specific emails or domains
            if (user.email) {
                // Check if email is in allowed list
                if (ALLOWED_EMAILS.length > 0 && ALLOWED_EMAILS.includes(user.email)) {
                    return true
                }

                // Check if email domain is in allowed list
                if (ALLOWED_DOMAINS.length > 0) {
                    const emailDomain = user.email.split('@')[1]
                    if (ALLOWED_DOMAINS.includes(emailDomain)) {
                        return true
                    }
                }

                // If no restrictions are set (both arrays empty), allow all Google users
                if (ALLOWED_EMAILS.length === 0 && ALLOWED_DOMAINS.length === 0) {
                    console.warn("⚠️  No email restrictions set - allowing all Google users")
                    return true
                }
            }

            // Deny access
            console.log(`Access denied for email: ${user.email}`)
            return false
        },
        async jwt({ token, user }: { token: any; user: any }) {
            if (user) {
                token.email = user.email
            }
            return token
        },
        async session({ session, token }: { session: any; token: any }) {
            if (token) {
                session.user.email = token.email as string
            }
            return session
        },
    },
    pages: {
        signIn: '/auth/signin',
        error: '/auth/error',
    },
    session: {
        strategy: 'jwt',
    },
}

