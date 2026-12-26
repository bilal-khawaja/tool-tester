import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react(), tailwindcss()],
    define: {
      __OPENAI_MODEL__: JSON.stringify(env.OPENAI_MODEL || 'gpt-5.6-luna'),
      __OPENROUTER_MODEL__: JSON.stringify(env.OPENROUTER_MODEL || 'z-ai/glm-5.3:free'),
    },
    server: {
      proxy: {
        '/openai/responses': {
          target: env.OPENAI_BASE_URL || 'https://api.openai.com',
          changeOrigin: true,
          rewrite: () => '/v1/responses',
          bypass: (req) => (req.headers['x-tool-tester'] === '1' ? undefined : false),
          configure: (proxy) => proxy.on('proxyReq', (proxyReq) => {
            proxyReq.removeHeader('origin');
            proxyReq.removeHeader('referer');
            proxyReq.removeHeader('cookie');
            if (env.OPENAI_API_KEY) proxyReq.setHeader('authorization', `Bearer ${env.OPENAI_API_KEY}`);
          }),
        },
      },
    },
  };
});
