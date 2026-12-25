import { defineConfig } from 'orval'

export default defineConfig({
  external: {
    input: './tmp/external.openapi.json',
    output: {
      tsconfig: './tsconfig.json',
      packageJson: './package.json',
      client: 'fetch',
      target: './src/generated/external/client.ts',
      schemas: { path: './src/generated/external/models.ts', mode: 'single' },
      headers: true,
      urlEncodeParameters: true,
      baseUrl: {
        runtime: 'externalConfig.baseUrl',
        imports: [{ name: 'externalConfig', importPath: '../../transport.ts' }],
      },
      override: {
        requestOptions: {
          headers: {
            Authorization: 'Bearer ${externalConfig.token}',
            'Sphericon-Version': '${externalConfig.version}',
          },
        },
        // The SDK exposes HTTP refusals with their status, body, and retry/version headers.
        fetch: { forceSuccessResponse: false },
      },
    },
  },
})
