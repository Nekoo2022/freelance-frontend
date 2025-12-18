// src/lib/apolloClient.ts
import { ApolloClient, InMemoryCache, HttpLink, from } from "@apollo/client";
import { SERVER_URL } from "./constants/url.constants";
import { setContext } from "@apollo/client/link/context";

const httpLink = new HttpLink({
  uri: SERVER_URL,
  credentials: "include", // если нужна авторизация (cookies)
});

const authLink = setContext((_, { headers }) => {
  const token = typeof window !== "undefined" ? localStorage.getItem("accessToken") : null;

  return {
    headers: {
      ...headers,
      authorization: token ? `Bearer ${token}` : "",
    },
  };
});

const client = new ApolloClient({
  link: from([authLink, httpLink]),
  cache: new InMemoryCache(),
});

export default client;
