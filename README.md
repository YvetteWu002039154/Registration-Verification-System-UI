Short description
-----------------
This repository contains a small Express upload server that accepts and serves uploaded images and a Vite + React UI for a registration/class signup form. The UI lets users choose a class, upload their PR card image, verify the image via a verification API, and submit the registration payload to a webhook.

Development with Docker
-----------------------

1) Build the image

```bash
docker build -t registration-ui .
```

2) Run container detached

```bash
docker run -d --name registration-ui -p 3000:3000 -p 5173:5173 -e IN_DOCKER=1 registration-ui
```

What this does:
- Exposes port 5173 so you can open the UI at `http://localhost:5173` on your host.


Notes and troubleshooting
-------------------------
- Make sure Docker Desktop is running on your machine and ports 3000/5173 are free.
- If Vite prints "Network: use --host to expose", either start with `--host 0.0.0.0` (the Dockerfile does this) or set `server.host: '0.0.0.0'` in `vite.config.js`.
- If the UI fails to reach `/api`, enter the container and test `curl http://host.docker.internal:5050/` — if that fails, ensure your backend [Registration-Verification-System](https://github.com/Hanqi0503/Registration-Verification-System) is running and reachable on the host. On macOS `host.docker.internal` resolves to the host loopback.