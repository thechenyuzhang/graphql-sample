# GraphQL · One link on screen, seven matches

Suppose a feed has 100 links. Seven contain `graph` in their URL or description. A reader asks for the third newest match. Returning `1` as the count hides the remaining pages. Returning `100` lets the reader browse empty ones.

```graphql
query {
  feed(filter: "graph", first: 1, skip: 2, orderBy: createdAt_DESC) {
    count
    links { description url }
  }
}
```

| Resolver operation | Filter | Pagination | Expected result |
| --- | --- | --- | --- |
| Count matching links | `graph` | None | `7` |
| List links by creation date | `graph` | Skip 2, take 1 | Third newest match |

[Query.js](hackernews-react-apollo/server/src/resolvers/Query.js) builds the search predicate once and passes it to both Prisma operations. Ordering and pagination belong to the list alone. The numbers above illustrate the contract with hypothetical data.

## Trace the example offline

From the repository root, run Node.js 18 or later.

```sh
node --test hackernews-react-apollo/server/test/feed.test.js
```

The test exercises missing, empty and nonempty filters. A fake Prisma
adapter checks the arguments received by the count and list methods.
This checks the resolver contract independently of any deployed endpoint.

<details>
<summary>GraphQL Yoga, the legacy Prisma service and the React starter</summary>

- [The schema](hackernews-react-apollo/server/src/schema.graphql) defines posting, signup, login, votes and subscriptions.
- [The server](hackernews-react-apollo/server/src/index.js) imports a generated Prisma 1 client. Review its data endpoint and configure a database you control before running it. The server needs a private `APP_SECRET` of at least 32 bytes in its process environment.
- [The React entry point](hackernews-react-apollo/src/index.js) wires Apollo to `http://localhost:4000`. The visible [App](hackernews-react-apollo/src/components/App.js) remains a starter screen. The example query above belongs in a GraphQL client.

The client and server have separate Yarn lockfiles. In a compatible
legacy environment, use `yarn install --frozen-lockfile` followed by
`yarn start` in each respective directory. This archive does not include
a running data service or a populated news feed.

</details>
