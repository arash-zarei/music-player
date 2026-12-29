import { ApolloClient, InMemoryCache, HttpLink } from "@apollo/client";
import { ApolloProvider as Provider } from "@apollo/client/react";

const httpLink = new HttpLink({
  uri: "https://api-ca-central-1.hygraph.com/v2/cldbjwjcm000m01ugdnu61f3s/master",
});

const client = new ApolloClient({
  link: httpLink,
  cache: new InMemoryCache(),
});

function ApolloProvider({ children }) {
  return <Provider client={client}>{children}</Provider>;
}

export default ApolloProvider;
