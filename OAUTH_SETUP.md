# OAuth Authentication Setup Guide

This guide will help you set up OAuth authentication for the Echoo Customer Portal using Google, GitHub, and Facebook providers.

## Prerequisites

1. Node.js and npm installed
2. Echoo Customer Portal project cloned
3. Basic understanding of OAuth 2.0

## Step 1: Environment Configuration

1. Copy the example environment file:
```bash
cp .env.example .env
```

2. Fill in your OAuth credentials in the `.env` file:
```env
AUTH_SECRET=your-super-secret-auth-key-here
AUTH_ORIGIN=http://localhost:3000
AUTH_URL=http://localhost:3000/api/auth

GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your-google-client-secret

GITHUB_CLIENT_ID=your-github-client-id
GITHUB_CLIENT_SECRET=your-github-client-secret

FACEBOOK_CLIENT_ID=your-facebook-app-id
FACEBOOK_CLIENT_SECRET=your-facebook-app-secret
```

## Step 2: Google OAuth Setup

1. Go to [Google Cloud Console](https://console.developers.google.com/)
2. Create a new project or select an existing one
3. Enable "Google+ API" and "Google OAuth2 API"
4. Go to "Credentials" → "Create Credentials" → "OAuth client ID"
5. Select "Web application"
6. Add authorized redirect URI: `http://localhost:3000/api/auth/callback/google`
7. Copy the Client ID and Client Secret to your `.env` file

## Step 3: GitHub OAuth Setup

1. Go to [GitHub Developer Settings](https://github.com/settings/applications/new)
2. Fill in the application details:
   - Application name: Echoo Customer Portal
   - Homepage URL: `http://localhost:3000`
   - Authorization callback URL: `http://localhost:3000/api/auth/callback/github`
3. Copy the Client ID and Client Secret to your `.env` file

## Step 4: Facebook OAuth Setup

1. Go to [Facebook Developers](https://developers.facebook.com/apps/)
2. Create a new app
3. Add "Facebook Login" product
4. In the Facebook Login settings, add:
   - Valid OAuth Redirect URIs: `http://localhost:3000/api/auth/callback/facebook`
5. Copy the App ID and App Secret to your `.env` file

## Step 5: Install Dependencies

```bash
npm install
```

## Step 6: Run the Application

```bash
npm run dev
```

## Step 7: Test OAuth Login

1. Navigate to `http://localhost:3000/login`
2. Click on any of the social login buttons:
   - "Continue with Google"
   - "Continue with GitHub"
   - "Continue with Facebook"
3. Complete the OAuth flow on the provider's site
4. You should be redirected back to the application and logged in

## Features Implemented

### ✅ OAuth Providers
- Google OAuth 2.0
- GitHub OAuth 2.0
- Facebook OAuth 2.0

### ✅ Authentication Flow
- Social login buttons on login page
- OAuth callback handling
- Session management
- User profile integration

### ✅ User Store Integration
- OAuth user data mapping
- Provider linking/unlinking
- Session persistence
- Error handling

### ✅ Security Features
- CSRF protection
- Session validation
- Secure token handling
- Environment variable configuration

## File Structure

```
├── .env.example                    # Environment configuration template
├── nuxt.config.ts                  # Nuxt Auth configuration
├── server/
│   └── api/
│       └── auth/
│           ├── [...auth].ts        # OAuth handler
│           └── session.get.ts      # Session endpoint
├── app/
│   ├── composables/
│   │   └── useUser.ts            # User store with OAuth
│   └── pages/
│       └── login.vue              # Login page with social buttons
└── OAUTH_SETUP.md                 # This setup guide
```

## Troubleshooting

### Common Issues

1. **Redirect URI Mismatch**
   - Ensure the redirect URI in your OAuth provider settings exactly matches `http://localhost:3000/api/auth/callback/{provider}`

2. **Environment Variables Not Loading**
   - Make sure you've copied `.env.example` to `.env`
   - Restart the development server after changing environment variables

3. **CORS Issues**
   - Check that your `AUTH_ORIGIN` is set correctly
   - Ensure the OAuth provider allows your domain

4. **Session Not Persisting**
   - Check browser console for errors
   - Verify cookies are being set
   - Check network tab for failed requests

### Debug Mode

To enable debug logging, add this to your `.env`:
```env
DEBUG=auth:*
```

## Production Deployment

1. Update environment variables for production:
   ```env
   AUTH_ORIGIN=https://yourdomain.com
   AUTH_URL=https://yourdomain.com/api/auth
   ```

2. Update OAuth provider redirect URIs to use HTTPS

3. Generate a strong `AUTH_SECRET`:
   ```bash
   openssl rand -base64 32
   ```

4. Ensure your hosting platform supports:
   - HTTPS
   - Session cookies
   - Environment variables

## Security Considerations

1. **Never commit `.env` files to version control**
2. **Use HTTPS in production**
3. **Regularly rotate OAuth secrets**
4. **Monitor OAuth provider security advisories**
5. **Implement proper logout and session invalidation**

## Support

If you encounter issues:

1. Check the browser console for JavaScript errors
2. Check the server logs for authentication errors
3. Verify your OAuth provider settings
4. Ensure all environment variables are set correctly

For additional support, refer to:
- [Nuxt Auth Documentation](https://auth.nuxt.com/)
- [OAuth 2.0 Specification](https://tools.ietf.org/html/rfc6749)
- Provider-specific documentation (Google, GitHub, Facebook)
