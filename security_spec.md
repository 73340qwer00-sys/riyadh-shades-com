# Security Specification: Visitor Counter & Presence

## Data Invariants

1. Only `/site_stats/summary` is readable and writable in `/site_stats/{statId}`.
2. Creating `/site_stats/summary` must start `totalVisits` at `1` with server `request.time`; updates may only increment `totalVisits` by exactly `+1` and update `updatedAt` to `request.time`.
3. `/daily_visits/{dayId}` requires `dayId` to match `^[0-9]{4}-[0-9]{2}-[0-9]{2}$`, `date == dayId`, initial `count == 1`, and updates may only increment `count` by exactly `+1` with `date` immutable and `updatedAt == request.time`.
4. `/active_visitors/{visitorId}` requires `isValidId(visitorId)` (`^[a-zA-Z0-9_\-]+$`, length <= 64), `sessionId == visitorId`, `lastSeenAt == request.time`, and no PII fields.
5. `allow list` is denied on `/site_stats` and `/daily_visits`, and on `/active_visitors` (which holds zero PII) is strictly bounded by `request.query.limit != null && request.query.limit <= 500`.
6. All `delete` operations are denied (`if false`).

## Adversarial Dirty-Dozen Payloads (Must Return PERMISSION_DENIED)

1. Create `/site_stats/other` (`{ totalVisits: 1, updatedAt: request.time }`) -> rejected (only `summary` allowed).
2. Create `/site_stats/summary` with `totalVisits: 99999` -> rejected (`totalVisits == 1` enforced on create).
3. Update `/site_stats/summary` jumping `totalVisits` by `+50` -> rejected (`totalVisits == existing + 1` enforced).
4. Update `/site_stats/summary` with extra shadow field `{ isAdmin: true }` -> rejected (`hasOnly` enforced).
5. Create `/site_stats/summary` with spoofed client timestamp -> rejected (`updatedAt == request.time` enforced).
6. Create `/daily_visits/invalid-date` -> rejected (`isValidDayId` regex enforced).
7. Create `/daily_visits/2026-12-08` with mismatched `date: "2026-12-09"` -> rejected (`data.date == dayId` enforced).
8. Update `/daily_visits/2026-12-08` mutating `date` -> rejected (`incoming().date == existing().date` enforced).
9. Update `/daily_visits/2026-12-08` decrementing `count` -> rejected (`count == existing + 1` enforced).
10. Create `/active_visitors/../../bad` -> rejected (`isValidId` regex enforced).
11. Create `/active_visitors/sess_12345678` with PII field `{ email: "a@b.com" }` -> rejected (`hasOnly(['sessionId', 'lastSeenAt'])` enforced).
12. Delete `/active_visitors/sess_12345678` or `/site_stats/summary` -> rejected (`allow delete: if false`).
