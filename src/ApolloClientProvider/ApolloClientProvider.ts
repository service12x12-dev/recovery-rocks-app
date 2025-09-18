import type {ApolloClient} from '@apollo/client';

export interface ApolloClientProvider {
  readonly client: ApolloClient;
}
