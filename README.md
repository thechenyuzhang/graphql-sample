# GraphQL sample · How many links match this page?

This link-sharing exercise separates two questions a paginated client
often asks together. How many links match a search? Which of them should
be displayed right now? Follow the query through GraphQL Yoga to a legacy
Prisma client, or run the resolver on a local stub without a database.

```graphql
query {
  feed(filter: "graph", first: 1, skip: 2, orderBy: createdAt_DESC) {
    count
    links { description url }
  }
}
```

If seven links contain `graph` in their URL or description, the count
should stay at seven while `links` holds the third newest match.
[Query.js](hackernews-react-apollo/server/src/resolvers/Query.js)
builds the predicate once. Only the list receives the offset and limit.

## Trace the example offline

From the repository root, run Node.js 18 or later.

```sh
node --test hackernews-react-apollo/server/test/feed.test.js
```

The test exercises missing, empty and nonempty filters. A fake Prisma
adapter checks the arguments received by the count and list methods.
This checks the resolver contract independently of any deployed endpoint.

## Explore the rest of the sample

- [The schema](hackernews-react-apollo/server/src/schema.graphql) defines posting, signup, login, votes and subscriptions.
- [The server](hackernews-react-apollo/server/src/index.js) imports a generated Prisma 1 client. Review its data endpoint and configure a database you control before running it. The server needs a private `APP_SECRET` of at least 32 bytes in its process environment.
- [The React entry point](hackernews-react-apollo/src/index.js) wires Apollo to `http://localhost:4000`. The visible [App](hackernews-react-apollo/src/components/App.js) remains a starter screen. The example query above belongs in a GraphQL client.

The client and server have separate Yarn lockfiles. In a compatible
legacy environment, use `yarn install --frozen-lockfile` followed by
`yarn start` in each respective directory. This archive does not include
a running data service or a populated news feed.
