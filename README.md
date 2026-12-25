# @sphericon/node

A typed client of Sphericon's external API (`/api`) for your server: upsert contacts, record
events, send transactional email and everything else the API offers. Every function is generated
from the OpenAPI document of the API, so its names and types follow the contract.

Generated from Sphericon v0.21.0.

## Install

The package is installed from this repository, with npm, pnpm or another package manager:

```sh
npm install github:getsphericon/sphericon-sdk-node
```

Add `#` and a [release](https://github.com/getsphericon/sphericon-sdk-node/releases)'s tag to pin a
version. Your code imports it as `@sphericon/node`. It needs Node 22 or later.

## Set it up

Create an API token in the workspace's **Settings → API access** with the scopes your server needs,
such as `contacts:write` and `events:write`. Keep it on the server. Then give it to the client once,
at startup:

```ts
import { configure } from '@sphericon/node'

configure({ token: process.env.SPHERICON_TOKEN! })
```

The client calls `https://api.sphericon.app`. **If you host Sphericon yourself, give it your
instance's HTTPS API URL**: `/api` on the app's address, or the root of the API's own host if it has
one. Without it your requests, with the data in them, go to `api.sphericon.app`:

```ts
configure({
  token: process.env.SPHERICON_TOKEN!,
  baseUrl: 'https://crm.example.com/api',
})
```

`configure` also makes every call send `Sphericon-Version`, the API version this package was
generated against, so an instance that upgrades does not change what your server is answered.

## Call the API

Each operation of the API is one function named after it: `contactsBatchUpsert`, `eventsCreate`,
`emailsSend`, `segmentsList` and so on. A call returns `{ data, status, headers }`. For an HTTP
refusal, `data` contains RFC 9457 Problem Details. The response headers include `Sphericon-Version`
and, when the server asks for a retry, `Retry-After`.

```ts
import { contactsBatchUpsert, contactsList, eventsCreate } from '@sphericon/node'

await contactsBatchUpsert({
  contacts: [{ email: 'ada@example.com', subjectId: 'user_42', firstName: 'Ada' }],
})

await eventsCreate({
  events: [
    {
      action: 'Order Completed',
      subjectId: 'user_42',
      properties: { order_id: '1001', total: 27.5, currency: 'USD' },
    },
  ],
})

const { data, status, headers } = await contactsList({ page: 2, pageSize: 50 })
if (status !== 200) {
  console.error(data.detail, headers.get('Retry-After'))
}
```

The request and response types of every operation are exported too, such as `UpsertContactsInput`
and `eventsCreateResponseSuccess`.

## Reference

- [Node SDK reference](https://getsphericon.com/docs/sdk/node/reference/): every function and
  type of this package, generated from its doc comments.
- [API guide](https://getsphericon.com/docs/guide/api): tokens and scopes, ids, pagination,
  batches, errors.
- [API reference](https://getsphericon.com/docs/api/): every operation, its parameters and its
  answers. The function of an operation is named after its `operationId`.
- [Tracking guide](https://getsphericon.com/docs/guide/tracking): server-side events, backfill, orders
  and revenue.

## Develop

`mise install` brings the tools, `mise run test` runs the checks and `mise run generate` writes
`src/generated/`, `api.typedoc.json` and `dist/` again; run it after a change of `src/` too, since
applications install the committed `dist/`. `src/transport.ts` supplies the configured URL, token
and API version. An operation or a type that is wrong is reported to
[Sphericon](https://github.com/getsphericon/sphericon/issues), whose contract the client is generated
from.
