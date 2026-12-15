// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Casedev from 'casedev';

const client = new Casedev({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource sessions', () => {
  test('create', async () => {
    const responsePromise = client.linc.v1.sessions.create();
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('create: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.linc.v1.sessions.create(
        {
          capabilityPolicy: 'read_only',
          conversationKey: 'conversationKey',
          documentTemplateSlugs: ['string'],
          extensions: [{ content: 'content', path: 'path' }],
          idleTimeoutMs: 0,
          includeDocumentTemplates: true,
          indexEnabled: true,
          model: 'model',
          modelFallbacks: ['string'],
          ownerKey: 'ownerKey',
          runtimeRetention: 'indefinite',
          runtimeRetentionDays: 1,
          scopedApiKey: 'scopedApiKey',
          serviceTier: 'default',
          skillsDelivery: 'local',
          skillSlugs: ['string'],
          tags: { foo: 'string' },
          title: 'title',
          vaultIds: ['string'],
          vaultScopes: [{ objectIds: ['string'], vaultId: 'vaultId' }],
          workspaceKey: 'workspaceKey',
          'ai-reporting-tags': 'ai-reporting-tags',
          'ai-reporting-user': 'ai-reporting-user',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Casedev.NotFoundError);
  });

  test('delete', async () => {
    const responsePromise = client.linc.v1.sessions.delete('id');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('delete: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.linc.v1.sessions.delete('id', { reason: 'user_deleted' }, { path: '/_stainless_unknown_path' }),
    ).rejects.toThrow(Casedev.NotFoundError);
  });

  test('cancel', async () => {
    const responsePromise = client.linc.v1.sessions.cancel('id');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('cancel: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.linc.v1.sessions.cancel('id', { clearQueue: true }, { path: '/_stainless_unknown_path' }),
    ).rejects.toThrow(Casedev.NotFoundError);
  });

  test('deleteIndex', async () => {
    const responsePromise = client.linc.v1.sessions.deleteIndex('id');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('deleteOwnerIndex: only required params', async () => {
    const responsePromise = client.linc.v1.sessions.deleteOwnerIndex({ ownerKey: 'ownerKey' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('deleteOwnerIndex: required and optional params', async () => {
    const response = await client.linc.v1.sessions.deleteOwnerIndex({ ownerKey: 'ownerKey' });
  });

  test('index', async () => {
    const responsePromise = client.linc.v1.sessions.index('id');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('index: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.linc.v1.sessions.index(
        'id',
        {
          forceReindex: true,
          ownerKey: 'ownerKey',
          sync: true,
          tags: { foo: 'string' },
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Casedev.NotFoundError);
  });

  test('ingestEvents: only required params', async () => {
    const responsePromise = client.linc.v1.sessions.ingestEvents('id', {
      frames: [
        {
          event: { foo: 'bar' },
          seq: 1,
          type: 'type',
        },
      ],
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('ingestEvents: required and optional params', async () => {
    const response = await client.linc.v1.sessions.ingestEvents('id', {
      frames: [
        {
          event: { foo: 'bar' },
          seq: 1,
          type: 'type',
        },
      ],
    });
  });

  test('replaceScope', async () => {
    const responsePromise = client.linc.v1.sessions.replaceScope('id', {});
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('retrieveChunks', async () => {
    const responsePromise = client.linc.v1.sessions.retrieveChunks('id');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('retrieveChunks: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.linc.v1.sessions.retrieveChunks(
        'id',
        { end: 0, start: 0 },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Casedev.NotFoundError);
  });

  test('retrieveEvents', async () => {
    const responsePromise = client.linc.v1.sessions.retrieveEvents('id');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('retrieveEvents: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.linc.v1.sessions.retrieveEvents(
        'id',
        {
          afterSeq: 0,
          cursor: 0,
          excludeEventTypes: ['string'],
          limit: 1,
          order: 'asc',
          types: ['string'],
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Casedev.NotFoundError);
  });

  test('retrieveMessages', async () => {
    const responsePromise = client.linc.v1.sessions.retrieveMessages('id');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('retrieveMessages: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.linc.v1.sessions.retrieveMessages(
        'id',
        {
          afterSeq: 0,
          cursor: 0,
          limit: 1,
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Casedev.NotFoundError);
  });

  test('retrieveState', async () => {
    const responsePromise = client.linc.v1.sessions.retrieveState('id');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('search: only required params', async () => {
    const responsePromise = client.linc.v1.sessions.search({ query: 'x' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('search: required and optional params', async () => {
    const response = await client.linc.v1.sessions.search({
      query: 'x',
      excludeSessionIds: ['string'],
      maxChunksPerSession: 1,
      method: 'hybrid',
      ownerKey: 'ownerKey',
      sessionIds: ['string'],
      since: '2019-12-27T18:11:19.117Z',
      tags: { foo: 'string' },
      topK: 1,
      until: '2019-12-27T18:11:19.117Z',
    });
  });

  test('sendRpc: only required params', async () => {
    const responsePromise = client.linc.v1.sessions.sendRpc('id', { type: 'type' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('sendRpc: required and optional params', async () => {
    const response = await client.linc.v1.sessions.sendRpc('id', { type: 'type', id: 'id' });
  });
});
