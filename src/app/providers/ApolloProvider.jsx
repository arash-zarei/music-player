import {
  ApolloClient,
  InMemoryCache,
  ApolloProvider as Provider,
} from "@apollo/client";

const client = new ApolloClient({
  uri: "https://api-ca-central-1.hygraph.com/v2/cldbjwjcm000m01ugdnu61f3s/master",
  cache: new InMemoryCache(),
});

function ApolloProvider({ children }) {
  return <Provider client={client}>{children}</Provider>;
}

export default ApolloProvider;
