# Changelog

All notable changes to this project are documented in this file. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Changed

- `createClient` is built on tRPC's `createTRPCClient` with `routerType`, replacing the deprecated
  `createTRPCProxyClient`. Its return type is exported as `TRPCClient`; `CreateTRPCClient` remains
  as an alias, so existing imports keep working.

## [5.0.0] - 2026-12-15

### Changed

- **Breaking.** Router types come from `@entrolytics/api-types` 8.0.0. Through the re-exported
  `AppRouter`: `reports.retention` returns `returnRate` as `Array<number | null>` (`null` marks a
  week outside the observed period); organization invitations type `role` as
  `'admin' | 'member' | 'viewer'` and add the `'sending'` status; `reports.createGoal` takes a goal
  config discriminated by `type` and returns `type` as a union; billing checkout returns a non-null
  `url`. `reports.listGoals` accepts an optional `reportId` and funnel steps accept optional `id` and
  `label`. Nothing changes at run time.

## [4.0.4] - 2026-12-15

### Changed

- `@trpc/client` and `@trpc/server` now require `^11.36.15`, the latest tRPC 11 release.

## [4.0.3] - 2026-12-10

### Changed

- Dependencies updated to their latest releases; built and released with pnpm 12.29.0.

### Removed

- Vitest dev dependency and test tooling configuration.

## [4.0.2] - 2026-11-28

### Changed

- Requires `@entrolytics/api-types` 7.1.0, which adds the `searchConsole` router (Google Search
  Console import) to the API's types.

## [4.0.1] - 2026-11-28

### Changed

- Requires `@entrolytics/shared` 3.2.2.
- `@trpc/client` and `@trpc/server` 11.32.2.

## [4.0.0] - 2026-11-28

### Changed

- **Breaking.** Router types come from `@entrolytics/api-types` 7.0.0, which describes the API after
  sign-in moved from Clerk to the dashboard itself. `AuthContext` no longer carries `clerkUserId` or
  `clerkOrgId`, no organization carries `clerkOrgId` or `clerkSyncRequestedAt`, `users.delete` no
  longer answers `pending`, and accepting an invitation no longer returns `clerkSynced`. User rows
  carry `bannedAt`. Nothing changes at run time.

## [3.1.2] - 2026-11-26

### Changed

- Depends on `@trpc/client` and `@trpc/server` 11.31.4.
- Built and released with pnpm 12.24.0.

## [3.1.1] - 2026-11-26

### Changed

- Requires `@entrolytics/api-types` 6.0.3 and `@entrolytics/shared` 3.2.1. The re-exported
  `AppRouter` type now describes the API at 4.1.0 (persistent visitor identity in the retention
  report; pixel stats report; slug validation; consolidated REST/tRPC procedures).
- tRPC 11.31 and superjson updated; toolchain on pnpm 12.23.

[Unreleased]: https://github.com/entrolytics/trpc/compare/v4.0.3...HEAD
[4.0.3]: https://github.com/entrolytics/trpc/compare/v4.0.2...v4.0.3
[4.0.2]: https://github.com/entrolytics/trpc/compare/v4.0.1...v4.0.2
[4.0.1]: https://github.com/entrolytics/trpc/compare/v4.0.0...v4.0.1
[4.0.0]: https://github.com/entrolytics/trpc/compare/v3.1.2...v4.0.0
[3.1.2]: https://github.com/entrolytics/trpc/compare/v3.1.1...v3.1.2
[3.1.1]: https://github.com/entrolytics/trpc/releases/tag/v3.1.1
