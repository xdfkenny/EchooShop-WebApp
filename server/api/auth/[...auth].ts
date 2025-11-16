import { NuxtAuthHandler } from '#auth'

// For development, we'll use mock providers if no OAuth credentials are available
const config = useRuntimeConfig()

export default NuxtAuthHandler({
  secret: config.authSecret,
  providers: [
    // Mock Google Provider for development
    {
      id: 'google',
      name: 'Google',
      type: 'oauth' as const,
      authorization: {
        url: 'https://accounts.google.com/o/oauth2/v2/auth',
        params: {
          prompt: 'consent',
          access_type: 'offline',
          response_type: 'code',
          scope: 'https://www.googleapis.com/auth/userinfo.email https://www.googleapis.com/auth/userinfo.profile'
        }
      },
      token: 'https://oauth2.googleapis.com/token',
      userinfo: {
        url: 'https://www.googleapis.com/oauth2/v2/userinfo',
        async request({ tokens }: any) {
          const response = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
            headers: {
              Authorization: `Bearer ${tokens.access_token}`
            }
          })
          return await response.json()
        }
      },
      clientId: config.googleClientId || 'mock-google-client-id',
      clientSecret: config.googleClientSecret || 'mock-google-client-secret',
      profile(profile: any) {
        return {
          id: profile.id,
          name: profile.name,
          email: profile.email,
          image: profile.picture,
          firstName: profile.given_name,
          lastName: profile.family_name,
          provider: 'google'
        }
      }
    },
    
    // Mock GitHub Provider for development
    {
      id: 'github',
      name: 'GitHub',
      type: 'oauth' as const,
      authorization: {
        url: 'https://github.com/login/oauth/authorize',
        params: {
          scope: 'user:email'
        }
      },
      token: 'https://github.com/login/oauth/access_token',
      userinfo: {
        url: 'https://api.github.com/user',
        async request({ tokens }: any) {
          // Get user info
          const userResponse = await fetch('https://api.github.com/user', {
            headers: {
              Authorization: `Bearer ${tokens.access_token}`
            }
          })
          const user = await userResponse.json()
          
          // Get user emails (GitHub requires separate API call for emails)
          const emailResponse = await fetch('https://api.github.com/user/emails', {
            headers: {
              Authorization: `Bearer ${tokens.access_token}`
            }
          })
          const emails = await emailResponse.json()
          const primaryEmail = emails.find((email: any) => email.primary && email.verified)?.email
          
          return {
            ...user,
            email: primaryEmail || user.email
          }
        }
      },
      clientId: config.githubClientId || 'mock-github-client-id',
      clientSecret: config.githubClientSecret || 'mock-github-client-secret',
      profile(profile: any) {
        return {
          id: profile.id.toString(),
          name: profile.name || profile.login,
          email: profile.email,
          image: profile.avatar_url,
          firstName: profile.name?.split(' ')[0] || profile.login,
          lastName: profile.name?.split(' ').slice(1).join(' ') || '',
          provider: 'github'
        }
      }
    },
    
    // Mock Facebook Provider for development
    {
      id: 'facebook',
      name: 'Facebook',
      type: 'oauth' as const,
      authorization: {
        url: 'https://www.facebook.com/v18.0/dialog/oauth',
        params: {
          scope: 'email,public_profile'
        }
      },
      token: 'https://graph.facebook.com/v18.0/oauth/access_token',
      userinfo: {
        url: 'https://graph.facebook.com/me',
        async request({ tokens }: any) {
          const response = await fetch(`https://graph.facebook.com/me?fields=id,name,email,picture&access_token=${tokens.access_token}`)
          return await response.json()
        }
      },
      clientId: config.facebookClientId || 'mock-facebook-client-id',
      clientSecret: config.facebookClientSecret || 'mock-facebook-client-secret',
      profile(profile: any) {
        return {
          id: profile.id,
          name: profile.name,
          email: profile.email,
          image: profile.picture?.data?.url || '/placeholder.png',
          firstName: profile.name?.split(' ')[0] || '',
          lastName: profile.name?.split(' ').slice(1).join(' ') || '',
          provider: 'facebook'
        }
      }
    }
  ]
})
