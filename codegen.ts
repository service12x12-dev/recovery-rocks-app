import type {CodegenConfig} from '@graphql-codegen/cli';
import type {TypeScriptPluginConfig} from '@graphql-codegen/typescript';
import type {TypeScriptDocumentsPluginConfig} from '@graphql-codegen/typescript-operations';

const config = {
  overwrite: true,
  schema: './schema.graphql',
  documents: ['src/**/*.{ts,tsx}'],
  generates: {
    './src/types/__generated__/graphql.ts': {
      plugins: ['typescript'],
      config: {} satisfies TypeScriptPluginConfig,
    },
    './src/': {
      preset: 'near-operation-file',
      presetConfig: {
        baseTypesPath: './types/__generated__/graphql.ts',
      },
      plugins: ['typescript-operations'],
      config: {
        avoidOptionals: false,
        nullability: {
          errorHandlingClient: true,
        },
        defaultScalarType: 'unknown',
        nonOptionalTypename: true, // specific to Apollo Client
        skipTypeNameForRoot: true, // specific to Apollo Client
      } satisfies TypeScriptDocumentsPluginConfig,
    },
  },
} satisfies CodegenConfig;

export default config;
