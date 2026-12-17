module.exports = {
  apps: [
    {
      name: "aditia-portfolio",
      script: "serve",
      env: {
        PM2_SERVE_PATH: "./out",
        PM2_SERVE_PORT: 3000,
        PM2_SERVE_SPA: "false",
        PM2_SERVE_HOMEPAGE: "/index.html",
        NODE_ENV: "production",
      },
      autorestart: true,
      max_restarts: 10,
    },
  ],
};
