# Week 10 Lab Starter: an ORM-backed data layer

SFWE475 Advanced Web Programming. Chapter 9: ORM, Typed Data Layer and Resources.

The Task Board works, but its data lives in memory (`lib/store.ts`) and disappears when the server restarts. In the lab you connect it to the PostgreSQL database from Week 9 through an ORM.

Follow the lab sheet. Short version:

```bash
npm install
docker rm -f taskdb
docker compose up -d
npm run dev
```
