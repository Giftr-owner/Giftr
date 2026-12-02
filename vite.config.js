import { defineConfig } from 'vite'

export default defineConfig({
  envPrefix: 'NEXT_PUBLIC_',
  server: { allowedHosts: ['supabase-authentication-giftr-22de2b063d489739.v0.build'] },
})
