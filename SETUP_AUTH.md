# Authentication Setup Instructions

## Google OAuth Setup

1. **Go to Google Cloud Console**: https://console.developers.google.com/
2. **Create a new project** or select an existing one
3. **Enable the Google+ API**:
   - Go to "APIs & Services" > "Library"
   - Search for "Google+ API" and enable it
4. **Create OAuth 2.0 Credentials**:
   - Go to "APIs & Services" > "Credentials"
   - Click "Create Credentials" > "OAuth 2.0 Client IDs"
   - Set application type to "Web application"
   - Add authorized redirect URIs:
     - `http://localhost:3000/api/auth/callback/google` (for development)
     - `https://yourdomain.com/api/auth/callback/google` (for production)
5. **Copy the credentials**:
   - Copy the Client ID and Client Secret

## Environment Variables

Create a `.env.local` file in the project root with:

```env
# NextAuth.js Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-super-secret-key-here-change-this-in-production

# Google OAuth Credentials
GOOGLE_CLIENT_ID=your-google-client-id-here
GOOGLE_CLIENT_SECRET=your-google-client-secret-here
```

## Configure Allowed Users

Edit `/lib/auth.ts` to specify who can access your stream:

### Option 1: Allow specific email addresses
```typescript
const ALLOWED_EMAILS: string[] = [
  "your-email@gmail.com",
  "friend@gmail.com",
  "family@example.com"
]
```

### Option 2: Allow entire domains
```typescript
const ALLOWED_DOMAINS: string[] = [
  "yourdomain.com",
  "yourcompany.com"
]
```

### Option 3: Allow all Google users (not recommended)
Leave both arrays empty - but this allows anyone with a Google account.

## Testing

1. Start the development server: `npm run dev`
2. Navigate to `http://localhost:3000/stream`
3. You should be redirected to sign in
4. After successful authentication with an allowed account, you'll access the stream

## Security Notes

- Change `NEXTAUTH_SECRET` to a strong, random string in production
- Use HTTPS in production
- Regularly review and update the allowed user list
- Consider using environment variables for allowed emails/domains for easier management

## Troubleshooting

- **403 Access Denied**: Your email is not in the allowed list
- **Configuration Error**: Check your Google OAuth credentials
- **Redirect URI Mismatch**: Ensure the redirect URI in Google Console matches your setup
