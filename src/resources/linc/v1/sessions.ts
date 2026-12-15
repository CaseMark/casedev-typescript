// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import { APIPromise } from '../../../core/api-promise';
import { buildHeaders } from '../../../internal/headers';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

/**
 * Durable, stateful legal agent sessions with sandboxed tools and files
 */
export class Sessions extends APIResource {
  /**
   * Creates a native Linc session in a sandboxed runtime with scoped Case.dev
   * credentials. This endpoint starts the sandbox actor only; messages and event
   * replay use separate endpoints.
   */
  create(params: SessionCreateParams | null | undefined = {}, options?: RequestOptions): APIPromise<void> {
    const {
      'ai-reporting-tags': aiReportingTags,
      'ai-reporting-user': aiReportingUser,
      ...body
    } = params ?? {};
    return this._client.post('/linc/v1/sessions', {
      body,
      ...options,
      headers: buildHeaders([
        {
          Accept: '*/*',
          ...(aiReportingTags != null ? { 'ai-reporting-tags': aiReportingTags } : undefined),
          ...(aiReportingUser != null ? { 'ai-reporting-user': aiReportingUser } : undefined),
        },
        options?.headers,
      ]),
    });
  }

  /**
   * End native Linc session
   */
  delete(
    id: string,
    params: SessionDeleteParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<void> {
    const { reason } = params ?? {};
    return this._client.delete(path`/linc/v1/sessions/${id}`, {
      query: { reason },
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Sends an abort RPC to the session runtime, ending the current turn while keeping
   * the session alive. Body handling is intentionally lenient — cancel is a stop
   * control, so unknown fields are ignored and an invalid or missing body is treated
   * as empty rather than rejected.
   */
  cancel(
    id: string,
    body: SessionCancelParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<void> {
    return this._client.post(path`/linc/v1/sessions/${id}/cancel`, {
      body,
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Removes all indexed conversation chunks for an owned Linc session and resets its
   * indexing watermark.
   */
  deleteIndex(id: string, options?: RequestOptions): APIPromise<void> {
    return this._client.delete(path`/linc/v1/sessions/${id}/index`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Removes all indexed conversation chunks belonging to the caller organization and
   * ownerKey. Intended for user deletion and privacy compliance.
   */
  deleteOwnerIndex(params: SessionDeleteOwnerIndexParams, options?: RequestOptions): APIPromise<void> {
    const { ownerKey } = params;
    return this._client.delete('/linc/v1/sessions/index', {
      query: { ownerKey },
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Enqueues (or runs synchronously when sync=true) incremental conversation
   * chunking and embedding for an owned Linc session.
   */
  index(
    id: string,
    body: SessionIndexParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<void> {
    return this._client.post(path`/linc/v1/sessions/${id}/index`, {
      body,
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Runtime ingest endpoint for sandbox runtimes. Frames are persisted for replay;
   * terminal frames emit the durable Linc session ended webhook.
   */
  ingestEvents(id: string, body: SessionIngestEventsParams, options?: RequestOptions): APIPromise<void> {
    return this._client.post(path`/linc/v1/sessions/${id}/events/ingest`, {
      body,
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Stops the conversation worker, applies a newly authorized object scope, revokes
   * its prior managed credential, and resumes the same native conversation in its
   * existing workspace.
   */
  replaceScope(id: string, body: SessionReplaceScopeParams, options?: RequestOptions): APIPromise<void> {
    return this._client.put(path`/linc/v1/sessions/${id}/scope`, {
      body,
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Returns full indexed conversation chunks by 0-based chunk index (maximum 10
   * chunks per call) to expand surrounding context around a session search hit.
   */
  retrieveChunks(
    id: string,
    query: SessionRetrieveChunksParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<void> {
    return this._client.get(path`/linc/v1/sessions/${id}/chunks`, {
      query,
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Returns persisted native Pi/Linc event envelopes after the requested cursor.
   * Live delivery is handled by the Linc stream service.
   */
  retrieveEvents(
    id: string,
    query: SessionRetrieveEventsParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<void> {
    return this._client.get(path`/linc/v1/sessions/${id}/events`, {
      query,
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Returns completed Pi/Linc message entries derived from durable native Linc
   * events. This is the stable session-message read model for callers that need to
   * persist or recover chat history without depending on a live SSE stream.
   */
  retrieveMessages(
    id: string,
    query: SessionRetrieveMessagesParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<void> {
    return this._client.get(path`/linc/v1/sessions/${id}/messages`, {
      query,
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Get native Linc session state
   */
  retrieveState(id: string, options?: RequestOptions): APIPromise<void> {
    return this._client.get(path`/linc/v1/sessions/${id}/state`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Search across indexed Linc conversation chunks using parallel semantic vector
   * search (casemark/embed-v2) and full-text lexical search (english + normalized
   * simple tokens for hard numbers, phone numbers, dates, and codes), fused via
   * Reciprocal Rank Fusion.
   */
  search(body: SessionSearchParams, options?: RequestOptions): APIPromise<void> {
    return this._client.post('/linc/v1/sessions/search', {
      body,
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Forwards a native Pi/Linc RPC command object to the sandbox-local Linc bridge
   * unchanged. The route returns after Pi accepts or rejects the command; native
   * events are read through the events endpoint.
   */
  sendRpc(id: string, body: SessionSendRpcParams, options?: RequestOptions): APIPromise<void> {
    return this._client.post(path`/linc/v1/sessions/${id}/rpc`, {
      body,
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }
}

export interface SessionCreateParams {
  /**
   * Body param: Optional server-enforced capability profile. read_only grants only
   * retrieval/inference service reads; session event ingestion remains bound to the
   * exact managed runtime credential.
   */
  capabilityPolicy?: 'read_only';

  /**
   * Body param: Stable conversation identity within workspaceKey. Required in
   * workspace mode and idempotent for repeated creates.
   */
  conversationKey?: string;

  /**
   * Body param: Specific document template slugs to inject into the
   * using-document-templates skill.
   */
  documentTemplateSlugs?: Array<string> | null;

  /**
   * Body param: Optional caller-supplied executable tool files to install into
   * .linc/extensions/ before the agent starts. Only supported for standalone
   * sessions without capabilityPolicy: read_only. Rejected with a 400 on persistent
   * (workspaceKey/conversationKey) or read_only sessions. At most 10 files, 64KB
   * each, 256KB total. Extension destinations and content hashes are recorded in the
   * session-created audit event; raw code is not logged.
   */
  extensions?: Array<SessionCreateParams.Extension> | null;

  /**
   * Body param
   */
  idleTimeoutMs?: number | null;

  /**
   * Body param: When true, inject all active org document templates into the
   * using-document-templates skill.
   */
  includeDocumentTemplates?: boolean | null;

  /**
   * Body param: Opt-in flag enabling asynchronous conversation chunking and hybrid
   * RAG indexing after each agent turn completes.
   */
  indexEnabled?: boolean;

  /**
   * Body param
   */
  model?: string | null;

  /**
   * Body param: Optional ordered availability fallbacks for this session. Requires
   * an explicit model. An empty array disables fallbacks; omission preserves
   * existing runtime behavior. Linc switches within the same session, preserving
   * context.
   */
  modelFallbacks?: Array<string>;

  /**
   * Body param: Optional caller-defined opaque owner identifier used to scope
   * cross-session hybrid RAG search.
   */
  ownerKey?: string | null;

  /**
   * Body param: indefinite keeps the runtime and its saved state until the session
   * (or, in workspace mode, its last conversation) is deleted, so a chat can resume
   * after any idle gap. The default in workspace mode; standalone chats opt in with
   * it, one-off runs leave it unset. Raises an existing workspace to indefinite.
   * Mutually exclusive with runtimeRetentionDays.
   */
  runtimeRetention?: 'indefinite';

  /**
   * Body param: Days the runtime and its saved state are kept after the last
   * activity. Defaults to 1 for standalone sessions; workspace-mode conversations
   * (workspaceKey) and the C3 system key default to indefinite (see
   * runtimeRetention). Once they are deleted, commands to the session answer 410
   * linc_runtime_expired; its events stay readable. A workspace keeps the value it
   * was created with; a larger value on a later conversation raises it. Applies to
   * Vercel Sandbox runtimes; accepted and stored on Daytona, where it has no effect.
   * Mutually exclusive with runtimeRetention.
   */
  runtimeRetentionDays?: number;

  /**
   * Body param: Optional caller-provided scoped Case.dev API key for the runtime.
   */
  scopedApiKey?: string | null;

  /**
   * Body param: Processing tier for eligible OpenAI GPT models. Priority provides
   * lower latency at premium cost.
   */
  serviceTier?: 'default' | 'priority';

  /**
   * Body param: Defaults to local preinstallation. MCP is an opt-in, org-allowlisted
   * rollout on a separately pinned image; requires a new standalone session and no
   * skillSlugs preinstallation. Execution remains content-approval gated.
   */
  skillsDelivery?: 'local' | 'mcp';

  /**
   * Body param: Skills API slugs to install into the runtime sandbox before the
   * native session starts.
   */
  skillSlugs?: Array<string> | null;

  /**
   * Body param: Optional flat string key-value tags stored on indexed session chunks
   * for caller filtering.
   */
  tags?: { [key: string]: string } | null;

  /**
   * Body param
   */
  title?: string;

  /**
   * Body param: Legacy explicit whole-vault scope. Mutually exclusive with
   * vaultScopes.
   */
  vaultIds?: Array<string> | null;

  /**
   * Body param: Exact object allowlist per vault. Empty objectIds denies object
   * access for that vault. Mutually exclusive with vaultIds.
   */
  vaultScopes?: Array<SessionCreateParams.VaultScope> | null;

  /**
   * Body param: Opt-in persistent workspace identity. Requires conversationKey. Omit
   * both fields to preserve isolated legacy session behavior.
   */
  workspaceKey?: string;

  /**
   * Header param: Comma-separated AI Gateway reporting tags. At most 10 unique tags,
   * each 1–64 characters.
   */
  'ai-reporting-tags'?: string;

  /**
   * Header param: Stable internal user or customer identifier for AI Gateway cost
   * reporting.
   */
  'ai-reporting-user'?: string;
}

export namespace SessionCreateParams {
  export interface Extension {
    /**
     * UTF-8 tool file content, at most 64KB.
     */
    content: string;

    /**
     * Bare .ts/.js filename or one-level subdir (e.g. create-automations.ts or
     * automations/index.ts). Each directory must include exactly one index.ts or
     * index.js entrypoint; helper files may accompany it. Platform names
     * (casedev/subagent), root index.ts/index.js, node_modules, hidden top-level
     * names, absolute paths, "..", and other extensions or nesting are rejected.
     */
    path: string;
  }

  export interface VaultScope {
    objectIds: Array<string>;

    vaultId: string;
  }
}

export interface SessionDeleteParams {
  /**
   * Why the session is being ended; recorded in the linc.session.ended event
   * payload. Unknown values fall back to user*deleted. The replaced*\* values
   * distinguish automatic session replacement (e.g. by C3) from a user-initiated
   * deletion.
   */
  reason?:
    | 'user_deleted'
    | 'replaced_scope_changed'
    | 'replaced_missing_session'
    | 'replaced_runtime_unavailable';
}

export interface SessionCancelParams {
  /**
   * Also clear queued steering/follow-up messages so the abort leaves the agent
   * fully idle. Cleared texts are returned in the `response.data.clearedQueue` field
   * of the response body. Without it, messages still queued when the abort settles
   * are auto-continued as a new run. Runtimes older than the Linc release that
   * supports this flag ignore it: the abort still happens but the queue is left
   * untouched.
   */
  clearQueue?: boolean;

  [k: string]: unknown;
}

export interface SessionDeleteOwnerIndexParams {
  /**
   * Opaque ownerKey whose indexed chunks should be purged.
   */
  ownerKey: string;
}

export interface SessionIndexParams {
  forceReindex?: boolean;

  ownerKey?: string | null;

  sync?: boolean;

  tags?: { [key: string]: string } | null;
}

export interface SessionIngestEventsParams {
  /**
   * Native Linc event frames to persist for replay.
   */
  frames: Array<SessionIngestEventsParams.Frame>;
}

export namespace SessionIngestEventsParams {
  export interface Frame {
    /**
     * Native Linc event payload.
     */
    event: { [key: string]: unknown };

    /**
     * Monotonic native event sequence number.
     */
    seq: number;

    /**
     * Native Linc event type.
     */
    type: string;
  }
}

export interface SessionReplaceScopeParams {
  /**
   * Legacy whole-vault scope. Mutually exclusive with vaultScopes.
   */
  vaultIds?: Array<string>;

  /**
   * Authoritative object allowlist for the next and later turns.
   */
  vaultScopes?: Array<SessionReplaceScopeParams.VaultScope>;
}

export namespace SessionReplaceScopeParams {
  export interface VaultScope {
    objectIds: Array<string>;

    vaultId: string;
  }
}

export interface SessionRetrieveChunksParams {
  /**
   * 0-based ending chunk index (inclusive). Defaults to start. Maximum window is 10
   * chunks.
   */
  end?: number;

  /**
   * 0-based starting chunk index (inclusive).
   */
  start?: number;
}

export interface SessionRetrieveEventsParams {
  /**
   * Alias for cursor. Ignored when cursor is also provided.
   */
  afterSeq?: number;

  /**
   * Replay events with a sequence number greater than this cursor.
   */
  cursor?: number;

  /**
   * Comma-separated Linc event types to omit from replay.
   */
  excludeEventTypes?: Array<string>;

  /**
   * Maximum number of events to return.
   */
  limit?: number;

  /**
   * asc (default) replays oldest first. desc returns the newest events first, still
   * after the cursor, so a small limit reads only the latest events.
   */
  order?: 'asc' | 'desc';

  /**
   * Comma-separated Linc event types to return; other types are omitted.
   */
  types?: Array<string>;
}

export interface SessionRetrieveMessagesParams {
  /**
   * Alias for cursor. Ignored when cursor is also provided.
   */
  afterSeq?: number;

  /**
   * Replay messages with a source event sequence number greater than this cursor.
   */
  cursor?: number;

  /**
   * Maximum number of source events to scan for completed messages.
   */
  limit?: number;
}

export interface SessionSearchParams {
  /**
   * Search query (concepts, ideas, decisions, or hard numbers).
   */
  query: string;

  /**
   * Optional Linc session IDs to exclude (for example, the active session).
   */
  excludeSessionIds?: Array<string>;

  maxChunksPerSession?: number;

  method?: 'hybrid' | 'vector' | 'lexical';

  /**
   * Optional opaque owner scope set at session creation.
   */
  ownerKey?: string;

  /**
   * Optional allowlist of Linc session IDs to search.
   */
  sessionIds?: Array<string>;

  /**
   * Optional inclusive lower bound on chunk message timestamp (ISO-8601).
   */
  since?: string;

  /**
   * Optional flat key-value tag filter (JSONB containment).
   */
  tags?: { [key: string]: string };

  topK?: number;

  /**
   * Optional inclusive upper bound on chunk message timestamp (ISO-8601).
   */
  until?: string;
}

export interface SessionSendRpcParams {
  /**
   * Native Pi/Linc RPC command type. Prompt commands also require a string id for
   * idempotency.
   */
  type: string;

  /**
   * Command idempotency key. Required when type is prompt.
   */
  id?: string;

  [k: string]: unknown;
}

export declare namespace Sessions {
  export {
    type SessionCreateParams as SessionCreateParams,
    type SessionDeleteParams as SessionDeleteParams,
    type SessionCancelParams as SessionCancelParams,
    type SessionDeleteOwnerIndexParams as SessionDeleteOwnerIndexParams,
    type SessionIndexParams as SessionIndexParams,
    type SessionIngestEventsParams as SessionIngestEventsParams,
    type SessionReplaceScopeParams as SessionReplaceScopeParams,
    type SessionRetrieveChunksParams as SessionRetrieveChunksParams,
    type SessionRetrieveEventsParams as SessionRetrieveEventsParams,
    type SessionRetrieveMessagesParams as SessionRetrieveMessagesParams,
    type SessionSearchParams as SessionSearchParams,
    type SessionSendRpcParams as SessionSendRpcParams,
  };
}
