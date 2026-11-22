# 3‑Month Feature Roadmap

| Sprint | Feature | Owner | Description |
|-------|---------|-------|-------------|
| 1 | **Multi‑tenant Billing** | backend team | Add billing tables, Stripe integration, and tenant‑scoped invoices. |
| 1 | **Frontend Unit Tests** | UI team | Set up Jest + React Testing Library, write baseline component tests. |
| 2 | **Tele‑dermatology Video Consult** | UI & backend | Implement WebRTC‑based video call flow, secure signaling via Firebase. |
| 2 | **AI Model Versioning** | ML team | Store model artifacts in GCS, add version selector in `/predict` endpoint. |
| 3 | **Offline Clinical Sync** | backend | Add conflict‑resolution sync layer for PostgreSQL ↔︎ Firestore with audit logs. |
| 3 | **Production Release Automation** | DevOps | Harden CI pipeline with image signing, canary deploy, and rollback scripts. |

*All items are scoped to be MVP‑ready for a production pilot.*
