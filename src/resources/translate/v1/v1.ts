// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as JobsAPI from './jobs';
import { JobRetrieveResponse, Jobs } from './jobs';
import { APIPromise } from '../../../core/api-promise';
import { type Uploadable } from '../../../core/uploads';
import { RequestOptions } from '../../../internal/request-options';
import { multipartFormRequestOptions } from '../../../internal/uploads';

/**
 * Language detection and translation for multilingual legal workflows
 */
export class V1 extends APIResource {
  jobs: JobsAPI.Jobs = new JobsAPI.Jobs(this._client);

  /**
   * Detect the language of text. Returns the most likely language code and
   * confidence score. Supports batch detection for multiple texts.
   *
   * @example
   * ```ts
   * const response = await client.translate.v1.detect({
   *   q: 'string',
   * });
   * ```
   */
  detect(body: V1DetectParams, options?: RequestOptions): APIPromise<V1DetectResponse> {
    return this._client.post('/translate/v1/detect', { body, ...options });
  }

  /**
   * Get the list of languages supported for translation. Optionally specify a target
   * language to get translated language names.
   *
   * @example
   * ```ts
   * const response = await client.translate.v1.listLanguages();
   * ```
   */
  listLanguages(
    query: V1ListLanguagesParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<V1ListLanguagesResponse> {
    return this._client.get('/translate/v1/languages', { query, ...options });
  }

  /**
   * Translate text between languages with Case.dev Interpres. Supports 100+
   * languages, automatic language detection, HTML preservation, and batch
   * translation. The request returns 202 with a job; poll GET
   * /translate/v1/jobs/{id} for the result, or subscribe a webhook to
   * translation.job.completed and translation.job.failed.
   *
   * @example
   * ```ts
   * const response = await client.translate.v1.translate({
   *   q: 'string',
   *   target: 'es',
   * });
   * ```
   */
  translate(body: V1TranslateParams, options?: RequestOptions): APIPromise<V1TranslateResponse> {
    return this._client.post('/translate/v1/translate', { body, ...options });
  }

  /**
   * Translate one TXT, DOCX, or PDF document with Case.dev Interpres, keeping the
   * source format and as much layout as possible. Every PDF page is OCRed and billed
   * at the OCR rate. The request returns 202 with a job; poll GET
   * /translate/v1/jobs/{id} and download the translated file from GET
   * /translate/v1/jobs/{id}/download, or subscribe a webhook to
   * translation.job.completed and translation.job.failed.
   *
   * @example
   * ```ts
   * const response =
   *   await client.translate.v1.translateDocument({
   *     file: fs.createReadStream('path/to/file'),
   *     target: 'es',
   *   });
   * ```
   */
  translateDocument(
    body: V1TranslateDocumentParams,
    options?: RequestOptions,
  ): APIPromise<V1TranslateDocumentResponse> {
    return this._client.post(
      '/translate/v1/document',
      multipartFormRequestOptions({ body, ...options }, this._client),
    );
  }
}

export interface V1DetectResponse {
  data?: V1DetectResponse.Data;
}

export namespace V1DetectResponse {
  export interface Data {
    detections?: Array<Array<Data.Detection>>;
  }

  export namespace Data {
    export interface Detection {
      /**
       * Confidence score (0-1)
       */
      confidence?: number;

      /**
       * Whether the detection is reliable
       */
      isReliable?: boolean;

      /**
       * Detected language code (ISO 639-1)
       */
      language?: string;
    }
  }
}

export interface V1ListLanguagesResponse {
  data?: V1ListLanguagesResponse.Data;
}

export namespace V1ListLanguagesResponse {
  export interface Data {
    languages?: Array<Data.Language>;
  }

  export namespace Data {
    export interface Language {
      /**
       * Language code (ISO 639-1)
       */
      language?: string;

      /**
       * Language name (if target specified)
       */
      name?: string;
    }
  }
}

export interface V1TranslateResponse {
  /**
   * Translation job ID
   */
  id: string;

  /**
   * Translation engine
   */
  engine: 'interpres';

  /**
   * Initial job status
   */
  status: 'queued';

  /**
   * URL of the job status endpoint
   */
  statusUrl: string;
}

export interface V1TranslateDocumentResponse {
  /**
   * Translation job ID
   */
  id: string;

  /**
   * Translation engine
   */
  engine: 'interpres';

  /**
   * Initial job status
   */
  status: 'queued';

  /**
   * URL of the job status endpoint
   */
  statusUrl: string;
}

export interface V1DetectParams {
  /**
   * Text to detect language for. Can be a single string or an array for batch
   * detection.
   */
  q: string | Array<string>;
}

export interface V1ListLanguagesParams {
  /**
   * Translation model to check language support for
   */
  model?: 'nmt' | 'base';

  /**
   * Target language code for translating language names (e.g., 'es' for Spanish
   * names)
   */
  target?: string;
}

export interface V1TranslateParams {
  /**
   * Text to translate. Can be a single string or an array for batch translation.
   */
  q: string | Array<string>;

  /**
   * Target language code (ISO 639-1)
   */
  target: string;

  /**
   * Format of the source text. Use 'html' to preserve HTML tags.
   */
  format?: 'text' | 'html';

  /**
   * Translation model. 'nmt' (Neural Machine Translation) is recommended for
   * quality.
   */
  model?: 'nmt' | 'base';

  /**
   * Source language code (ISO 639-1). If not specified, language is auto-detected.
   */
  source?: string;
}

export interface V1TranslateDocumentParams {
  /**
   * TXT, DOCX, or PDF document (max 20MB)
   */
  file: Uploadable;

  /**
   * Target BCP-47 language code
   */
  target: string;

  /**
   * Optional source BCP-47 language code. Auto-detected when omitted.
   */
  source?: string;
}

V1.Jobs = Jobs;

export declare namespace V1 {
  export {
    type V1DetectResponse as V1DetectResponse,
    type V1ListLanguagesResponse as V1ListLanguagesResponse,
    type V1TranslateResponse as V1TranslateResponse,
    type V1TranslateDocumentResponse as V1TranslateDocumentResponse,
    type V1DetectParams as V1DetectParams,
    type V1ListLanguagesParams as V1ListLanguagesParams,
    type V1TranslateParams as V1TranslateParams,
    type V1TranslateDocumentParams as V1TranslateDocumentParams,
  };

  export { Jobs as Jobs, type JobRetrieveResponse as JobRetrieveResponse };
}
