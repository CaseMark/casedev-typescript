// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import { APIPromise } from '../../../core/api-promise';
import { buildHeaders } from '../../../internal/headers';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

/**
 * Language detection and translation for multilingual legal workflows
 */
export class Jobs extends APIResource {
  /**
   * Status and result of a translation job created by POST /translate/v1/translate
   * or POST /translate/v1/document. Text jobs carry the translation in `result`;
   * document jobs link the translated file in `document.downloadUrl`.
   *
   * @example
   * ```ts
   * const job = await client.translate.v1.jobs.retrieve('id');
   * ```
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<JobRetrieveResponse> {
    return this._client.get(path`/translate/v1/jobs/${id}`, options);
  }

  /**
   * Redirects (302) to a short-lived URL for a completed document job's translated
   * file, in the source format.
   *
   * @example
   * ```ts
   * const response = await client.translate.v1.jobs.download(
   *   'id',
   * );
   *
   * const content = await response.blob();
   * console.log(content);
   * ```
   */
  download(id: string, options?: RequestOptions): APIPromise<Response> {
    return this._client.get(path`/translate/v1/jobs/${id}/download`, {
      ...options,
      headers: buildHeaders([{ Accept: 'application/octet-stream' }, options?.headers]),
      __binaryResponse: true,
    });
  }
}

export interface JobRetrieveResponse {
  /**
   * Translation job ID
   */
  id: string;

  createdAt: string;

  currency: 'USD';

  engine: 'interpres';

  kind: 'text' | 'document';

  status: 'queued' | 'processing' | 'completed' | 'failed';

  targetLanguage: string;

  completedAt?: string | null;

  /**
   * Translation charge once completed. OCR is billed separately.
   */
  cost?: number | null;

  detectedSourceLanguage?: string | null;

  /**
   * Document jobs only
   */
  document?: JobRetrieveResponse.Document;

  error?: string | null;

  /**
   * Text jobs only. Contains translations in input order once completed, otherwise
   * null.
   */
  result?: JobRetrieveResponse.Result | null;

  sourceLanguage?: string | null;

  startedAt?: string | null;

  usage?: JobRetrieveResponse.Usage | null;
}

export namespace JobRetrieveResponse {
  /**
   * Document jobs only
   */
  export interface Document {
    /**
     * GET this URL for the translated file once the job completes
     */
    downloadUrl?: string | null;

    filename?: string | null;

    mimeType?: string | null;

    outputFilename?: string | null;

    outputMimeType?: string | null;

    outputSizeBytes?: number | null;
  }

  /**
   * Text jobs only. Contains translations in input order once completed, otherwise
   * null.
   */
  export interface Result {
    translations?: Array<Result.Translation>;
  }

  export namespace Result {
    export interface Translation {
      detectedSourceLanguage?: string;

      model?: string;

      translatedText?: string;
    }
  }

  export interface Usage {
    completionTokens?: number;

    googleCharacters?: number;

    promptTokens?: number;

    totalTokens?: number;
  }
}

export declare namespace Jobs {
  export { type JobRetrieveResponse as JobRetrieveResponse };
}
