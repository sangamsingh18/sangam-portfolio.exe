import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

/**
 * Injects the Google Search Console verification meta tag at build time
 * from VITE_GOOGLE_SITE_VERIFICATION. When the variable is unset, no tag
 * is emitted — verification is never faked with a placeholder value.
 * Set it in the host's environment (e.g. Vercel) and redeploy to verify.
 */
function googleSiteVerification(env) {
  const token = env?.VITE_GOOGLE_SITE_VERIFICATION?.trim();
  if (!token) return null;
  return {
    name: "googleSiteVerification",
    transformIndexHtml(html) {
      const tag = `    <meta name="google-site-verification" content="${token.replace(/"/g, "&quot;")}" />`;
      return html.replace("</head>", `${tag}\n  </head>`);
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const verification = googleSiteVerification(env);

  return {
    plugins: [react(), ...(verification ? [verification] : [])],
    build: {
      target: "es2019",
      cssCodeSplit: true,
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              {
                name: "react",
                test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/,
                priority: 30,
              },
              {
                name: "animation",
                test: /node_modules[\\/](framer-motion|motion-dom|motion-utils|gsap|lenis)[\\/]/,
                priority: 20,
              },
              {
                name: "icons",
                test: /node_modules[\\/]lucide-react[\\/]/,
                priority: 10,
              },
            ],
          },
        },
      },
    },
  };
});
