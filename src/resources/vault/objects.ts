// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class Objects extends APIResource {
  /**
   * Retrieves metadata for a specific document in a vault and generates a temporary
   * download URL. The download URL expires after 1 hour for security. This endpoint
   * also updates the file size if it wasn't previously calculated.
   *
   * @example
   * ```ts
   * const object = await client.vault.objects.retrieve(
   *   'objectId',
   *   { id: 'id' },
   * );
   * ```
   */
  retrieve(
    objectID: string,
    params: ObjectRetrieveParams,
    options?: RequestOptions,
  ): APIPromise<ObjectRetrieveResponse> {
    const { id } = params;
    return this._client.get(path`/vault/${id}/objects/${objectID}`, options);
  }

  /**
   * Update a document's filename, folder path, or metadata. Use this to rename files
   * or organize them into virtual folders. The path is a folder, not a complete file
   * path, and is stored separately from the filename.
   *
   * @example
   * ```ts
   * const object = await client.vault.objects.update(
   *   'objectId',
   *   {
   *     id: 'id',
   *     filename: 'deposition-smith-2024.pdf',
   *     path: '/Discovery/Depositions',
   *   },
   * );
   * ```
   */
  update(
    objectID: string,
    params: ObjectUpdateParams,
    options?: RequestOptions,
  ): APIPromise<ObjectUpdateResponse> {
    const { id, ...body } = params;
    return this._client.patch(path`/vault/${id}/objects/${objectID}`, { body, ...options });
  }

  /**
   * Retrieve the objects stored in a specific vault, oldest first, including
   * document metadata, ingestion status, and processing statistics. Pass `limit` to
   * page through large vaults: when `pagination.has_more` is true, the response is
   * incomplete and `pagination.next_cursor` fetches the rest.
   *
   * @example
   * ```ts
   * const objects = await client.vault.objects.list('id');
   * ```
   */
  list(
    id: string,
    query: ObjectListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<ObjectListResponse> {
    return this._client.get(path`/vault/${id}/objects`, { query, ...options });
  }

  /**
   * Permanently deletes a document from the vault including all associated vectors,
   * chunks, graph data, and the original file. This operation cannot be undone.
   *
   * @example
   * ```ts
   * const object = await client.vault.objects.delete(
   *   'objectId',
   *   { id: 'id' },
   * );
   * ```
   */
  delete(
    objectID: string,
    params: ObjectDeleteParams,
    options?: RequestOptions,
  ): APIPromise<ObjectDeleteResponse> {
    const { id, force } = params;
    return this._client.delete(path`/vault/${id}/objects/${objectID}`, { query: { force }, ...options });
  }

  /**
   * Merges one or more PDF vault objects onto the end of an existing PDF vault
   * object. Sync mode is the default and overwrites the target in place before
   * returning. Async mode returns 202 immediately and reports completion through
   * vault.object.append webhooks. Optionally rewrites citation links in the original
   * target into internal PDF jumps and adds back links on appended pages. The target
   * object’s ingestion state is not affected; appended pages are not searchable.
   *
   * @example
   * ```ts
   * const response = await client.vault.objects.append(
   *   'objectId',
   *   { id: 'id', appendObjectIds: ['string'] },
   * );
   * ```
   */
  append(
    objectID: string,
    params: ObjectAppendParams,
    options?: RequestOptions,
  ): APIPromise<ObjectAppendResponse> {
    const { id, 'Idempotency-Key': idempotencyKey, ...body } = params;
    return this._client.post(path`/vault/${id}/objects/${objectID}/append`, {
      body,
      ...options,
      headers: buildHeaders([
        { ...(idempotencyKey != null ? { 'Idempotency-Key': idempotencyKey } : undefined) },
        options?.headers,
      ]),
    });
  }

  /**
   * Generate presigned URLs for direct S3 operations (GET, PUT, DELETE, HEAD) on
   * vault objects. This allows secure, time-limited access to files without proxying
   * through the API. Essential for large document uploads/downloads in legal
   * workflows.
   *
   * @example
   * ```ts
   * const response =
   *   await client.vault.objects.createPresignedURL(
   *     'objectId',
   *     { id: 'id' },
   *   );
   * ```
   */
  createPresignedURL(
    objectID: string,
    params: ObjectCreatePresignedURLParams,
    options?: RequestOptions,
  ): APIPromise<ObjectCreatePresignedURLResponse> {
    const { id, ...body } = params;
    return this._client.post(path`/vault/${id}/objects/${objectID}/presigned-url`, { body, ...options });
  }

  /**
   * Downloads a file from a vault by redirecting to a short-lived presigned S3 URL.
   * Useful for retrieving contracts, depositions, case files, and other legal
   * documents stored in your vault. With format=pdf, a spreadsheet or presentation
   * downloads as its PDF version (see POST /vault/{id}/objects/{objectId}/pdf); a
   * PDF downloads as usual.
   *
   * @example
   * ```ts
   * const response = await client.vault.objects.download(
   *   'objectId',
   *   { id: 'id' },
   * );
   *
   * const content = await response.blob();
   * console.log(content);
   * ```
   */
  download(objectID: string, params: ObjectDownloadParams, options?: RequestOptions): APIPromise<Response> {
    const { id, ...query } = params;
    return this._client.get(path`/vault/${id}/objects/${objectID}/download`, {
      query,
      ...options,
      headers: buildHeaders([{ Accept: 'application/octet-stream' }, options?.headers]),
      __binaryResponse: true,
    });
  }

  /**
   * Retrieves full extracted chunk text for a processed vault object. Use this after
   * search when a truncated preview is not enough and you need the exact chunk text
   * or adjacent chunks for surrounding context such as tables, exhibit lists, or
   * multi-part passages.
   *
   * @example
   * ```ts
   * const response = await client.vault.objects.getChunks(
   *   'objectId',
   *   { id: 'id' },
   * );
   * ```
   */
  getChunks(
    objectID: string,
    params: ObjectGetChunksParams,
    options?: RequestOptions,
  ): APIPromise<ObjectGetChunksResponse> {
    const { id, ...query } = params;
    return this._client.get(path`/vault/${id}/objects/${objectID}/chunks`, { query, ...options });
  }

  /**
   * Retrieves word-level OCR bounding box data for a processed PDF document. Each
   * word includes its text, normalized bounding box coordinates (0-1 range),
   * confidence score, and global word index. Use this data to highlight specific
   * text ranges in a PDF viewer based on word indices from search results.
   *
   * @example
   * ```ts
   * const response = await client.vault.objects.getOcrWords(
   *   'objectId',
   *   { id: 'id' },
   * );
   * ```
   */
  getOcrWords(
    objectID: string,
    params: ObjectGetOcrWordsParams,
    options?: RequestOptions,
  ): APIPromise<ObjectGetOcrWordsResponse> {
    const { id, ...query } = params;
    return this._client.get(path`/vault/${id}/objects/${objectID}/ocr-words`, { query, ...options });
  }

  /**
   * Retrieves the raw text of a processed vault object split by page. The object
   * must have completed ingestion before pages can be retrieved — for PDFs this
   * requires the OCR pipeline to have finished writing the per-page sidecar, so
   * freshly uploaded PDFs return 400 with the current `ingestionStatus` until
   * processing completes. For PDFs this returns the per-page OCR text. For plain
   * text files (txt, md, source code, court reporter transcripts) the text is split
   * using right-aligned page-number markers when present (preserving the original
   * document numbering, including continuations like Volume 2 starting at page 234),
   * falling back to form-feed (\f) page-break characters, and finally a single page
   * if neither signal is present. Use the optional `start` and `end` query
   * parameters to fetch a specific inclusive page range. Pages with no text are
   * omitted.
   *
   * @example
   * ```ts
   * const response = await client.vault.objects.getPages(
   *   'objectId',
   *   { id: 'id' },
   * );
   * ```
   */
  getPages(
    objectID: string,
    params: ObjectGetPagesParams,
    options?: RequestOptions,
  ): APIPromise<ObjectGetPagesResponse> {
    const { id, ...query } = params;
    return this._client.get(path`/vault/${id}/objects/${objectID}/pages`, { query, ...options });
  }

  /**
   * Retrieves the full extracted text content from a processed vault object,
   * page-numbered (--- Page N --- markers) when the source document is paginated.
   * Useful for document review, analysis, or export. The object must have completed
   * processing before text can be retrieved.
   *
   * @example
   * ```ts
   * const response = await client.vault.objects.getText(
   *   'objectId',
   *   { id: 'id' },
   * );
   * ```
   */
  getText(
    objectID: string,
    params: ObjectGetTextParams,
    options?: RequestOptions,
  ): APIPromise<ObjectGetTextResponse> {
    const { id } = params;
    return this._client.get(path`/vault/${id}/objects/${objectID}/text`, options);
  }

  /**
   * Starts an asynchronous merge that creates a new PDF vault object. Source objects
   * are unchanged. Missing searchable PDF renditions are generated on demand before
   * combining. Completion is reported through vault.object.merge webhooks.
   *
   * @example
   * ```ts
   * const response = await client.vault.objects.merge('id', {
   *   filename: 'filename',
   *   sourceObjectIds: ['string'],
   *   sourceRendition: 'original',
   *   'Idempotency-Key': 'x',
   * });
   * ```
   */
  merge(id: string, params: ObjectMergeParams, options?: RequestOptions): APIPromise<ObjectMergeResponse> {
    const { 'Idempotency-Key': idempotencyKey, ...body } = params;
    return this._client.post(path`/vault/${id}/objects/merge`, {
      body,
      ...options,
      headers: buildHeaders([{ 'Idempotency-Key': idempotencyKey }, options?.headers]),
    });
  }

  /**
   * Copies storage and search data without downloading the file through the client.
   * Moves preserve object IDs; copies return new IDs. Extracted ZIP children travel
   * with their parent. Retry failed objects with the same Idempotency-Key;
   * successful objects are replayed without transfer. Object ID order does not
   * affect the key.
   *
   * @example
   * ```ts
   * const response = await client.vault.objects.move('id', {
   *   destinationVaultId: 'destinationVaultId',
   *   mode: 'move',
   *   objectIds: ['string'],
   *   'Idempotency-Key': 'Idempotency-Key',
   * });
   * ```
   */
  move(id: string, params: ObjectMoveParams, options?: RequestOptions): APIPromise<ObjectMoveResponse> {
    const { 'Idempotency-Key': idempotencyKey, ...body } = params;
    return this._client.post(path`/vault/${id}/objects/move`, {
      body,
      ...options,
      headers: buildHeaders([{ 'Idempotency-Key': idempotencyKey }, options?.headers]),
    });
  }

  /**
   * Atomically moves up to 500 files to a folder. Authoritative transcription
   * results follow source media. Selecting a transcription result requires selecting
   * its source media too. Source and destination folders remain durable even when
   * empty. Metadata only; requires vault-wide write access and vault ownership.
   *
   * @example
   * ```ts
   * const response = await client.vault.objects.organize('id', {
   *   objectIds: ['string'],
   *   path: 'path',
   * });
   * ```
   */
  organize(
    id: string,
    body: ObjectOrganizeParams,
    options?: RequestOptions,
  ): APIPromise<ObjectOrganizeResponse> {
    return this._client.post(path`/vault/${id}/objects/organize`, { body, ...options });
  }

  /**
   * Starts making the PDF version of a spreadsheet (.xlsx, .xlsm, .xlsb, .xls, .ods,
   * .numbers, .csv, .tsv), presentation (.pptx, .pptm, .ppt, .odp) or Word document
   * (.docx, .docm, .doc, .rtf, .odt). Spreadsheets and presentations get one
   * automatically when ingested. Word documents get one only on request. You can
   * also request a PDF for objects stored without ingestion. Use force=true to
   * remake a completed PDF. Each visible sheet prints on landscape Letter at 100%
   * scale, down the rows and then across the columns, with no repeated header rows.
   * Hidden sheets, rows and columns are left out and listed. A presentation prints
   * one page per visible slide at the slide's own size, without speaker notes.
   * Hidden slides are left out, and `sheets` is empty. A Word document prints every
   * page at its own page size, without comments. Its `sheets` list is empty and
   * nothing is skipped. The PDF is a copy. The object, its text and its search index
   * are unchanged. Completion is reported through vault.object.pdf.completed or
   * vault.object.pdf.failed. Download it with GET
   * /vault/{id}/objects/{objectId}/download?format=pdf.
   *
   * @example
   * ```ts
   * await client.vault.objects.toPdf('objectId', { id: 'id' });
   * ```
   */
  toPdf(objectID: string, params: ObjectToPdfParams, options?: RequestOptions): APIPromise<void> {
    const { id, force } = params;
    return this._client.post(path`/vault/${id}/objects/${objectID}/pdf`, {
      query: { force },
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }
}

export interface ObjectRetrieveResponse {
  /**
   * Object ID
   */
  id: string;

  /**
   * MIME type
   */
  contentType: string;

  /**
   * Upload timestamp
   */
  createdAt: string;

  /**
   * Presigned S3 download URL
   */
  downloadUrl: string;

  /**
   * URL expiration time in seconds
   */
  expiresIn: number;

  /**
   * Original filename
   */
  filename: string;

  /**
   * Processing status (pending, processing, completed, failed)
   */
  ingestionStatus: string;

  /**
   * Vault ID
   */
  vaultId: string;

  /**
   * Number of text chunks created
   */
  chunkCount?: number;

  /**
   * Client-defined provenance metadata associated with the file
   */
  file_origin?: { [key: string]: unknown } | null;

  /**
   * Error details when ingestion fails
   */
  ingestionError?: string | null;

  /**
   * Whether the file was marked as AI-generated work product at upload time
   */
  is_ai_generated?: boolean;

  /**
   * Additional metadata
   */
  metadata?: unknown;

  /**
   * Number of pages (for documents)
   */
  pageCount?: number;

  /**
   * Optional folder path for hierarchy preservation
   */
  path?: string | null;

  /**
   * File size in bytes
   */
  sizeBytes?: number;

  /**
   * Length of extracted text
   */
  textLength?: number;

  /**
   * Object ID of the completed transcript (if available)
   */
  transcript_object_id?: string | null;

  /**
   * Number of embedding vectors generated
   */
  vectorCount?: number;
}

export interface ObjectUpdateResponse {
  /**
   * Object ID
   */
  id?: string;

  /**
   * MIME type
   */
  contentType?: string;

  /**
   * Updated filename
   */
  filename?: string;

  /**
   * Processing status
   */
  ingestionStatus?: string;

  /**
   * Full metadata object
   */
  metadata?: unknown;

  /**
   * Folder path for hierarchy preservation
   */
  path?: string | null;

  /**
   * File size in bytes
   */
  sizeBytes?: number;

  /**
   * Last update timestamp
   */
  updatedAt?: string;

  /**
   * Vault ID
   */
  vaultId?: string;
}

export interface ObjectListResponse {
  /**
   * Number of objects in this response. Equals the vault total only when
   * `pagination.has_more` is false; use `totals.objects` for the total across pages.
   */
  count: number;

  objects: Array<ObjectListResponse.Object>;

  pagination: ObjectListResponse.Pagination;

  /**
   * The ID of the vault
   */
  vaultId: string;

  /**
   * Present only with `include_totals=true`. Covers every object matching the
   * filters, across all pages.
   */
  totals?: ObjectListResponse.Totals;
}

export namespace ObjectListResponse {
  export interface Object {
    /**
     * Unique object identifier
     */
    id: string;

    /**
     * MIME type of the document
     */
    contentType: string;

    /**
     * Document upload timestamp
     */
    createdAt: string;

    /**
     * Original filename of the uploaded document
     */
    filename: string;

    /**
     * Processing status of the document
     */
    ingestionStatus: string;

    /**
     * Number of text chunks created for vectorization
     */
    chunkCount?: number;

    /**
     * Client-defined provenance metadata associated with the file
     */
    file_origin?: { [key: string]: unknown } | null;

    /**
     * Canonical folder path, excluding the filename even for legacy ZIP imports.
     */
    folderPath?: string;

    /**
     * Processing completion timestamp
     */
    ingestionCompletedAt?: string;

    /**
     * Failure reason when ingestion status is a failed state
     */
    ingestionError?: string | null;

    /**
     * When ingestion processing began
     */
    ingestionStartedAt?: string | null;

    /**
     * Durable workflow run ID for the active or last ingestion attempt. Null while a
     * dispatch claim is being reconciled or when no workflow applies.
     */
    ingestionWorkflowId?: string | null;

    /**
     * Whether the file was marked as AI-generated work product at upload time
     */
    is_ai_generated?: boolean;

    /**
     * Custom metadata associated with the document
     */
    metadata?: unknown;

    /**
     * Number of pages in the document
     */
    pageCount?: number;

    /**
     * Optional folder path for hierarchy preservation from source systems
     */
    path?: string | null;

    /**
     * File size in bytes
     */
    sizeBytes?: number;

    /**
     * Custom tags associated with the document
     */
    tags?: Array<string>;

    /**
     * Total character count of extracted text
     */
    textLength?: number;

    /**
     * Number of vectors generated for semantic search
     */
    vectorCount?: number;
  }

  export interface Pagination {
    /**
     * Whether more objects exist beyond this page.
     */
    has_more: boolean;

    /**
     * Page size applied, or null when every object was returned.
     */
    limit: number | null;

    /**
     * Pass as `cursor` to fetch the next page. Null on the final page.
     */
    next_cursor: string | null;
  }

  /**
   * Present only with `include_totals=true`. Covers every object matching the
   * filters, across all pages.
   */
  export interface Totals {
    /**
     * Number of matching objects
     */
    objects?: number;

    /**
     * Combined size of matching objects
     */
    totalBytes?: number;
  }
}

export interface ObjectDeleteResponse {
  deletedObject?: ObjectDeleteResponse.DeletedObject;

  success?: boolean;
}

export namespace ObjectDeleteResponse {
  export interface DeletedObject {
    /**
     * Deleted object ID
     */
    id?: string;

    /**
     * Original filename
     */
    filename?: string;

    /**
     * Size of deleted file in bytes
     */
    sizeBytes?: number;

    /**
     * Number of vectors deleted
     */
    vectorsDeleted?: number;
  }
}

export interface ObjectAppendResponse {
  id?: string;

  /**
   * Last 1-indexed page added by this append operation.
   */
  appendedPageEnd?: number;

  /**
   * First 1-indexed page added by this append operation.
   */
  appendedPageStart?: number;

  bates?: unknown;

  checksum?: string;

  contentType?: string;

  createdAt?: string;

  downloadUrl?: string;

  expiresIn?: number;

  filename?: string;

  ingestionStatus?: string;

  metadata?: unknown;

  objectId?: string;

  pageCount?: number;

  sizeBytes?: number;

  vaultId?: string;
}

export interface ObjectCreatePresignedURLResponse {
  /**
   * URL expiration timestamp
   */
  expiresAt?: string;

  /**
   * URL expiration time in seconds
   */
  expiresIn?: number;

  /**
   * Original filename
   */
  filename?: string;

  /**
   * Usage instructions and examples
   */
  instructions?: unknown;

  metadata?: ObjectCreatePresignedURLResponse.Metadata;

  /**
   * The object identifier
   */
  objectId?: string;

  /**
   * The operation type
   */
  operation?: string;

  /**
   * The presigned URL for direct S3 access
   */
  presignedUrl?: string;

  /**
   * S3 object key
   */
  s3Key?: string;

  /**
   * Which file the URL points at
   */
  variant?: 'original' | 'view';

  /**
   * The vault identifier
   */
  vaultId?: string;
}

export namespace ObjectCreatePresignedURLResponse {
  export interface Metadata {
    bucket?: string;

    contentType?: string;

    region?: string;

    /**
     * Size of the file the URL points at
     */
    sizeBytes?: number;
  }
}

export interface ObjectGetChunksResponse {
  /**
   * Full chunk objects for the requested range
   */
  chunks: Array<ObjectGetChunksResponse.Chunk>;

  /**
   * The object ID
   */
  object_id: string;

  /**
   * Total number of chunks stored for the object
   */
  total_chunks: number;

  /**
   * The vault ID
   */
  vault_id: string;
}

export namespace ObjectGetChunksResponse {
  export interface Chunk {
    /**
     * Chunk index within the document
     */
    index: number;

    /**
     * Last page covered by the chunk, if page mapping is available
     */
    page_end: number | null;

    /**
     * First page covered by the chunk, if page mapping is available
     */
    page_start: number | null;

    /**
     * Full text for the chunk
     */
    text: string;

    /**
     * Last OCR word index covered by the chunk, if available
     */
    word_end_index: number | null;

    /**
     * First OCR word index covered by the chunk, if available
     */
    word_start_index: number | null;

    /**
     * Source media timestamp for the last word in the chunk. Present only for
     * media-backed transcripts with real word timing.
     */
    end_ms?: number;

    /**
     * Source media timestamp for the first word in the chunk. Present only for
     * media-backed transcripts with real word timing.
     */
    start_ms?: number;
  }
}

export interface ObjectGetOcrWordsResponse {
  /**
   * When the OCR data was extracted
   */
  createdAt?: string;

  /**
   * The object ID
   */
  objectId?: string;

  /**
   * Total number of pages in the document
   */
  pageCount?: number;

  /**
   * Per-page word data with bounding boxes
   */
  pages?: Array<ObjectGetOcrWordsResponse.Page>;

  /**
   * Total number of words extracted from the document
   */
  totalWords?: number;
}

export namespace ObjectGetOcrWordsResponse {
  export interface Page {
    /**
     * Page number (1-indexed)
     */
    page?: number;

    words?: Array<Page.Word>;
  }

  export namespace Page {
    export interface Word {
      /**
       * Bounding box [x0, y0, x1, y1] normalized to 0-1 range
       */
      bbox?: Array<number>;

      /**
       * OCR confidence score (0-1)
       */
      confidence?: number | null;

      /**
       * The word text
       */
      text?: string;

      /**
       * Global word index across the entire document (0-based)
       */
      wordIndex?: number;
    }
  }
}

export interface ObjectGetPagesResponse {
  metadata: ObjectGetPagesResponse.Metadata;

  /**
   * Per-page OCR text in ascending page order
   */
  pages: Array<ObjectGetPagesResponse.Page>;
}

export namespace ObjectGetPagesResponse {
  export interface Metadata {
    filename: string;

    object_id: string;

    /**
     * Total number of pages with extracted text in the document
     */
    page_count: number;

    /**
     * Number of pages returned after applying the range filter
     */
    returned_pages: number;

    /**
     * Where the page text came from. `ocr` for PDFs (per-page OCR sidecar). `txt` for
     * plain-text files split on form-feed (\f) characters.
     */
    source: 'ocr' | 'txt';

    vault_id: string;

    /**
     * Echoes the end query param if provided
     */
    end?: number | null;

    /**
     * Echoes the start query param if provided
     */
    start?: number | null;
  }

  export interface Page {
    /**
     * Page number (1-indexed)
     */
    page: number;

    /**
     * OCR text for this page
     */
    text: string;
  }
}

export interface ObjectGetTextResponse {
  metadata: ObjectGetTextResponse.Metadata;

  /**
   * Full concatenated text content from all chunks
   */
  text: string;
}

export namespace ObjectGetTextResponse {
  export interface Metadata {
    /**
     * Number of text chunks the document was split into
     */
    chunk_count: number;

    /**
     * Original filename of the document
     */
    filename: string;

    /**
     * Total character count of the extracted text
     */
    length: number;

    /**
     * The object ID
     */
    object_id: string;

    /**
     * The vault ID
     */
    vault_id: string;

    /**
     * When the document processing completed
     */
    ingestion_completed_at?: string;
  }
}

export interface ObjectMergeResponse {
  clientReference?: string;

  objectId?: string;

  status?: 'processing';

  workflowId?: string;
}

export interface ObjectMoveResponse {
  destinationVaultId?: string;

  mode?: string;

  results?: Array<unknown>;

  sourceVaultId?: string;
}

export interface ObjectOrganizeResponse {
  folderPaths?: Array<string>;

  moves?: Array<ObjectOrganizeResponse.Move>;
}

export namespace ObjectOrganizeResponse {
  export interface Move {
    id?: string;

    path?: string;

    previousPath?: string;
  }
}

export interface ObjectRetrieveParams {
  /**
   * Vault ID
   */
  id: string;
}

export interface ObjectUpdateParams {
  /**
   * Path param: Vault ID
   */
  id: string;

  /**
   * Body param: New filename for the document (affects display name and downloads)
   */
  filename?: string;

  /**
   * Body param: Additional metadata to merge with existing metadata
   */
  metadata?: unknown;

  /**
   * Body param: Folder path, excluding the filename, for hierarchy preservation
   * (e.g., '/Discovery/Depositions'). Set to null or empty string to remove.
   */
  path?: string | null;
}

export interface ObjectListParams {
  /**
   * Opaque continuation cursor from `pagination.next_cursor` of the previous page.
   * Must be replayed with the same API key scope and the same `query`, `file_origin`
   * and `includeUnconfirmed` values that produced it.
   */
  cursor?: string;

  /**
   * JSON-encoded provenance object used as a partial match. For example,
   * {"provider":"clio"} returns objects whose file_origin contains that value.
   */
  file_origin?: string;

  /**
   * When `true`, adds `totals` covering every object matching the filters, not just
   * this page. Request it once per filter change rather than on every page.
   */
  include_totals?: boolean;

  /**
   * Include placeholders for uploads that were never completed (awaiting_upload) or
   * were cancelled (aborted). Excluded by default.
   */
  includeUnconfirmed?: boolean;

  /**
   * Objects per page (1-200). Omit to receive every object. Supplying a cursor
   * without a limit uses 50.
   */
  limit?: number;

  /**
   * Case-insensitive substring match on the filename.
   */
  query?: string;
}

export interface ObjectDeleteParams {
  /**
   * Path param: Vault ID
   */
  id: string;

  /**
   * Query param: Force delete a stuck document that is still in 'processing' state.
   * Use this if a document got stuck during ingestion (e.g., OCR timeout).
   */
  force?: 'true';
}

export interface ObjectAppendParams {
  /**
   * Path param: Vault ID
   */
  id: string;

  /**
   * Body param: Vault object IDs whose pages will be appended onto the target
   * object, in order. Must not include the target object itself. Sync mode accepts
   * at most 20; async mode accepts at most 1000.
   */
  appendObjectIds: Array<string>;

  /**
   * Body param: Adds back links on appended pages
   */
  backLinks?: boolean;

  /**
   * Body param: Label text for the back link. Used only when backLinks is true and
   * rendered centered at the bottom of each appended page.
   */
  backLinksText?: string;

  /**
   * Body param: Optional Bates stamping for appended source PDFs. Numbering is
   * deterministic across appendObjectIds order and does not stamp the target report
   * pages.
   */
  bates?: ObjectAppendParams.Bates;

  /**
   * Body param: Caller-provided correlation value returned in async responses and
   * webhooks.
   */
  clientReference?: string;

  /**
   * Body param: Use async to return immediately and receive completion through
   * vault.object.append webhooks.
   */
  mode?: 'sync' | 'async';

  /**
   * Body param: When true, rewrites links in the target object to internal PDF jumps
   * when the URL contains exactly one appended object ID as a standalone query
   * parameter value or decoded path segment.
   */
  rewriteLinks?: boolean;

  /**
   * Header param: Required when mode is async; stable key for safely retrying the
   * append
   */
  'Idempotency-Key'?: string;
}

export namespace ObjectAppendParams {
  /**
   * Optional Bates stamping for appended source PDFs. Numbering is deterministic
   * across appendObjectIds order and does not stamp the target report pages.
   */
  export interface Bates {
    enabled?: boolean;

    padTo?: number;

    prefix?: string;

    start?: number;

    suffix?: string;
  }
}

export interface ObjectCreatePresignedURLParams {
  /**
   * Path param: The unique identifier of the vault
   */
  id: string;

  /**
   * Body param: Content-Disposition the S3 response carries for GET (e.g.
   * `attachment; filename="report.pdf"`), so browsers save the file instead of
   * opening it. GET only.
   */
  contentDisposition?: string;

  /**
   * Body param: Content type for PUT operations (optional, defaults to object's
   * content type)
   */
  contentType?: string;

  /**
   * Body param: URL expiration time in seconds (1 minute to 7 days)
   */
  expiresIn?: number;

  /**
   * Body param: The S3 operation to generate URL for
   */
  operation?: 'GET' | 'PUT' | 'DELETE' | 'HEAD';

  /**
   * Body param: File size in bytes (optional, max 5GB for single PUT uploads). When
   * provided for PUT operations, enforces exact file size at S3 level.
   */
  sizeBytes?: number;

  /**
   * Body param: Which file to sign for GET and HEAD. 'view' returns the PDF's
   * fast-opening viewing copy when it has one, and the original otherwise. Use it
   * only to display a PDF; downloads and exports should use the original.
   */
  variant?: 'original' | 'view';
}

export interface ObjectDownloadParams {
  /**
   * Path param: Vault ID
   */
  id: string;

  /**
   * Query param: original (default) returns the file as uploaded. pdf returns a
   * spreadsheet's PDF version, or a PDF as usual.
   */
  format?: 'original' | 'pdf';
}

export interface ObjectGetChunksParams {
  /**
   * Path param: The vault ID containing the document.
   */
  id: string;

  /**
   * Query param: The last chunk index to return (inclusive). If omitted, only the
   * `start` chunk is returned. Ranges are limited to 10 chunks.
   */
  end?: number;

  /**
   * Query param: The first chunk index to return (0-based). Defaults to 0.
   */
  start?: number;
}

export interface ObjectGetOcrWordsParams {
  /**
   * Path param: The vault ID
   */
  id: string;

  /**
   * Query param: Filter to a specific page number (1-indexed). If omitted, returns
   * all pages.
   */
  page?: number;

  /**
   * Query param: Filter to words ending at this index (inclusive). Useful for
   * retrieving words for a specific chunk.
   */
  wordEnd?: number;

  /**
   * Query param: Filter to words starting at this index (inclusive). Useful for
   * retrieving words for a specific chunk.
   */
  wordStart?: number;
}

export interface ObjectGetPagesParams {
  /**
   * Path param: The vault ID
   */
  id: string;

  /**
   * Query param: Last page to return (inclusive, 1-indexed). If omitted, returns
   * through the last page with text.
   */
  end?: number;

  /**
   * Query param: First page to return (inclusive, 1-indexed). If omitted, starts at
   * the first page with text.
   */
  start?: number;
}

export interface ObjectGetTextParams {
  /**
   * The vault ID
   */
  id: string;
}

export interface ObjectMergeParams {
  /**
   * Body param: Output PDF filename
   */
  filename: string;

  /**
   * Body param: Source object IDs in output order
   */
  sourceObjectIds: Array<string>;

  /**
   * Body param
   */
  sourceRendition: 'original' | 'searchable_pdf';

  /**
   * Header param: Stable key for safely retrying the same merge request
   */
  'Idempotency-Key': string;

  /**
   * Body param
   */
  bates?: ObjectMergeParams.Bates;

  /**
   * Body param
   */
  clientReference?: string;
}

export namespace ObjectMergeParams {
  export interface Bates {
    padTo?: number;

    prefix?: string;

    start?: number;

    suffix?: string;
  }
}

export interface ObjectMoveParams {
  /**
   * Body param
   */
  destinationVaultId: string;

  /**
   * Body param
   */
  mode: 'move' | 'copy';

  /**
   * Body param
   */
  objectIds: Array<string>;

  /**
   * Header param
   */
  'Idempotency-Key': string;

  /**
   * Body param
   */
  path?: string | null;
}

export type ObjectOrganizeParams = ObjectOrganizeParams.Variant0 | ObjectOrganizeParams.Variant1;

export declare namespace ObjectOrganizeParams {
  export interface Variant0 {
    objectIds: Array<string>;

    path: string;

    /**
     * Optional current folder preconditions for the supplied object IDs only.
     * Automatically included transcription results do not require entries; supplied
     * result entries are checked.
     */
    expectedPaths?: { [key: string]: string };
  }

  export interface Variant1 {
    /**
     * Restore confirmed move receipts with optimistic concurrency checks. Include
     * every receipt for each media/transcription family. Cannot combine with objectIds
     * or path.
     */
    moves: Array<Variant1.Move>;
  }

  export namespace Variant1 {
    export interface Move {
      id: string;

      expectedPath: string;

      path: string;
    }
  }
}

export interface ObjectToPdfParams {
  /**
   * Path param: Vault ID
   */
  id: string;

  /**
   * Query param: Make the PDF version again even when one is ready
   */
  force?: boolean;
}

export declare namespace Objects {
  export {
    type ObjectRetrieveResponse as ObjectRetrieveResponse,
    type ObjectUpdateResponse as ObjectUpdateResponse,
    type ObjectListResponse as ObjectListResponse,
    type ObjectDeleteResponse as ObjectDeleteResponse,
    type ObjectAppendResponse as ObjectAppendResponse,
    type ObjectCreatePresignedURLResponse as ObjectCreatePresignedURLResponse,
    type ObjectGetChunksResponse as ObjectGetChunksResponse,
    type ObjectGetOcrWordsResponse as ObjectGetOcrWordsResponse,
    type ObjectGetPagesResponse as ObjectGetPagesResponse,
    type ObjectGetTextResponse as ObjectGetTextResponse,
    type ObjectMergeResponse as ObjectMergeResponse,
    type ObjectMoveResponse as ObjectMoveResponse,
    type ObjectOrganizeResponse as ObjectOrganizeResponse,
    type ObjectRetrieveParams as ObjectRetrieveParams,
    type ObjectUpdateParams as ObjectUpdateParams,
    type ObjectListParams as ObjectListParams,
    type ObjectDeleteParams as ObjectDeleteParams,
    type ObjectAppendParams as ObjectAppendParams,
    type ObjectCreatePresignedURLParams as ObjectCreatePresignedURLParams,
    type ObjectDownloadParams as ObjectDownloadParams,
    type ObjectGetChunksParams as ObjectGetChunksParams,
    type ObjectGetOcrWordsParams as ObjectGetOcrWordsParams,
    type ObjectGetPagesParams as ObjectGetPagesParams,
    type ObjectGetTextParams as ObjectGetTextParams,
    type ObjectMergeParams as ObjectMergeParams,
    type ObjectMoveParams as ObjectMoveParams,
    type ObjectOrganizeParams as ObjectOrganizeParams,
    type ObjectToPdfParams as ObjectToPdfParams,
  };
}
