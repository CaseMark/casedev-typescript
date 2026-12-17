// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

/**
 * Vault object management, content access, and document operations
 */
export class Zips extends APIResource {
  /**
   * Starts an asynchronous zip of vault objects at the paths you choose, for
   * downloading many files at once. Files are stored without compression; zips over
   * 4 GB use ZIP64. Completion is reported through vault.zip webhooks. When
   * completed, GET /vault/{id}/zips/{zipId} returns a download URL until the zip
   * expires, 7 days after it was made. A zip is never a vault object and is not
   * indexed.
   *
   * @example
   * ```ts
   * const zip = await client.vault.zips.create('id', {
   *   entries: [{ objectId: 'objectId', path: 'path' }],
   *   filename: 'filename',
   *   'Idempotency-Key': 'x',
   * });
   * ```
   */
  create(id: string, params: ZipCreateParams, options?: RequestOptions): APIPromise<ZipCreateResponse> {
    const { 'Idempotency-Key': idempotencyKey, ...body } = params;
    return this._client.post(path`/vault/${id}/zips`, {
      body,
      ...options,
      headers: buildHeaders([{ 'Idempotency-Key': idempotencyKey }, options?.headers]),
    });
  }

  /**
   * Returns the status of a zip. A completed zip includes its size, SHA-256 and a
   * download URL that saves the file under its name. The URL is valid for 15
   * minutes; call again for a fresh one. After expiresAt the zip is deleted and its
   * status is expired.
   *
   * @example
   * ```ts
   * const zip = await client.vault.zips.retrieve('zipId', {
   *   id: 'id',
   * });
   * ```
   */
  retrieve(
    zipID: string,
    params: ZipRetrieveParams,
    options?: RequestOptions,
  ): APIPromise<ZipRetrieveResponse> {
    const { id } = params;
    return this._client.get(path`/vault/${id}/zips/${zipID}`, options);
  }
}

export interface ZipCreateResponse {
  id?: string;

  clientReference?: string;

  entryCount?: number;

  status?: 'queued' | 'processing' | 'completed' | 'failed' | 'expired';
}

export interface ZipRetrieveResponse {
  id?: string;

  clientReference?: string;

  downloadUrl?: string;

  entryCount?: number;

  error?: ZipRetrieveResponse.Error;

  expiresAt?: string;

  filename?: string;

  sha256?: string;

  sizeBytes?: number;

  sourceBytes?: number;

  status?: 'queued' | 'processing' | 'completed' | 'failed' | 'expired';

  vaultId?: string;
}

export namespace ZipRetrieveResponse {
  export interface Error {
    code?: string;

    entryIndex?: number;

    message?: string;

    retryable?: boolean;
  }
}

export interface ZipCreateParams {
  /**
   * Body param: Objects to include, in zip order. At most 100 GiB in total.
   */
  entries: Array<ZipCreateParams.Entry>;

  /**
   * Body param: Download name for the zip. ".zip" is added if missing.
   */
  filename: string;

  /**
   * Header param: Stable key for safely retrying the same zip request
   */
  'Idempotency-Key': string;

  /**
   * Body param: Your own reference, echoed in responses and webhooks.
   */
  clientReference?: string;
}

export namespace ZipCreateParams {
  export interface Entry {
    objectId: string;

    /**
     * Path inside the zip, such as "Exhibits/Exhibit 1.pdf". Relative, unique ignoring
     * case, without "." or ".." segments.
     */
    path: string;

    /**
     * Vault holding the object, when it is another vault of your organization.
     * Defaults to this vault. The zip is stored, signed and reported under this vault.
     */
    vaultId?: string;
  }
}

export interface ZipRetrieveParams {
  /**
   * Vault ID
   */
  id: string;
}

export declare namespace Zips {
  export {
    type ZipCreateResponse as ZipCreateResponse,
    type ZipRetrieveResponse as ZipRetrieveResponse,
    type ZipCreateParams as ZipCreateParams,
    type ZipRetrieveParams as ZipRetrieveParams,
  };
}
