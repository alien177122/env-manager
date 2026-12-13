# env-manager

Manage `.env` files across projects: profiles, encryption, sync.

## Features

- Multiple profiles (dev, staging, prod)
- AES-256-GCM encryption
- Sync between machines
- Validation against `.env.example`

## Quick start

```bash
npm install
npx envm init
npx envm create prod
npx envm use prod
npx envm validate
npx envm encrypt .env secret
npx envm decrypt .env.enc secret
```

## License

MIT