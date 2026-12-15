// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as SessionsAPI from './sessions';
import {
  SessionCancelParams,
  SessionCreateParams,
  SessionDeleteOwnerIndexParams,
  SessionDeleteParams,
  SessionIndexParams,
  SessionIngestEventsParams,
  SessionReplaceScopeParams,
  SessionRetrieveChunksParams,
  SessionRetrieveEventsParams,
  SessionRetrieveMessagesParams,
  SessionSearchParams,
  SessionSendRpcParams,
  Sessions,
} from './sessions';

export class V1 extends APIResource {
  sessions: SessionsAPI.Sessions = new SessionsAPI.Sessions(this._client);
}

V1.Sessions = Sessions;

export declare namespace V1 {
  export {
    Sessions as Sessions,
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
