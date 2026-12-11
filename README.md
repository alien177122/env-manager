# env-manager

Manage `.env` files across projects: profiles, encryption, sync.

## Features

- Multiple profiles (dev, staging, prod)
- AES-256 encryption
- Sync between machines (git-friendly)
- Validation against .env.example

## Quick start

```bash
npm install
npx envm init
npx envm use prod
```

## License

MIT