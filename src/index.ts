import { createTRPCClient, httpBatchLink, routerType, type TRPCClient } from "@trpc/client";
import type { AnyRouter } from "@trpc/server";
import SuperJSON from "superjson";

export interface EntrolyticsTRPCClientConfig {
  apiUrl: string;
  bearerToken?: string;
  apiKey?: string;
  headers?: Record<string, string>;
}

/**
 * Create a type-safe tRPC client for Entrolytics API
 *
 * Supply the server router type. The API and client both use SuperJSON.
 *
 * @example
 * ```typescript
 * import type { AppRouter } from '@your-backend/routers';
 *
 * const client = createClient<AppRouter>({
 *   apiUrl: 'https://api.entrolytics.dev',
 *   bearerToken: 'your-cli-or-session-token'
 * });
 *
 * // Fully typed API calls
 * const websites = await client.websites.list.query();
 * ```
 */
export function createClient<TRouter extends AnyRouter>(
  config: EntrolyticsTRPCClientConfig,
): TRPCClient<TRouter> {
  const link = httpBatchLink({
    headers: () => ({
      ...(config.bearerToken && { Authorization: `Bearer ${config.bearerToken}` }),
      ...(config.apiKey && { "x-api-key": config.apiKey }),
      ...config.headers,
    }),
    transformer: SuperJSON,
    url: `${config.apiUrl}/trpc`,
  });

  return createTRPCClient({
    router: routerType<TRouter>(),
    links: [link],
  });
}

// Keep the original public type name for existing consumers.
export type { TRPCClient, TRPCClient as CreateTRPCClient, TRPCClientError } from "@trpc/client";
export type { AnyRouter } from "@trpc/server";

// Export Entrolytics-specific types
export type {
  // Analytics types
  OverviewResult,
  TopPageResult,
  TopReferrerResult,
  GeographyResult,
  DeviceResult,
  TimeseriesPoint,
  SessionResult,
  SessionsResult,

  // Entity types
  Website,
  Organization,
  User,
  UserListItem,
  Link,
  LinkStatsResult,
  Report,
  Board,
  BoardWidget,
  Pixel,
  Segment,
  Webhook,
  WebsiteApiKey,
  WebsiteApiKeyWithSecret,

  // Phase 2: Web Vitals
  VitalMetric,
  VitalRating,
  VitalAggregate,
  VitalsByPage,
  VitalEvent,
  PageBreakdown,

  // Phase 2: Form Analytics
  FormEventType,
  FormFieldType,
  FormEvent,
  FormConversion,
  FormFieldMetrics,
  FormFunnelStep,

  // Phase 2: Deployment Tracking
  DeploymentSource,
  Deployment,
  DeploymentComparison,

  // Events
  EventRecord,
  EventSeries,

  // Funnels
  FunnelStep,
  FunnelResult,

  // Billing
  Subscription,
  UsageRecord,

  // CLI Auth
  CliToken,

  // Pagination
  PaginatedResult,
} from "./types.js";

// Canonical AppRouter contract generated from the production API router.
export type { AppRouter } from "@entrolytics/api-types";
