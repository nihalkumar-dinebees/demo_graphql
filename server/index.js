const express = require("express");
const { graphqlHTTP } = require("express-graphql");
const { buildSchema } = require("graphql");
const cors = require("cors");
const path = require('path');

const app = express();
app.use(cors());

// Schema
const schema = buildSchema(`
  type User {
    name: String
    email: String
  }

  type Query {
    users: [User]
  }

  type Mutation {
    addUser(name: String!, email: String!): User
  }
`);

// Dummy in-memory data
let users = [];

// Resolvers
const root = {
  users: () => users,
  addUser: ({ name, email }) => {
    const newUser = { name, email };
    users.push(newUser);
    return newUser;
  },
};

// Middleware
app.use(
  "/graphql",
  graphqlHTTP({
    schema,
    rootValue: root,
    graphiql: true,
  })
);

// Serve frontend form
app.use('/', express.static(path.join(__dirname, 'public')));

const PORT = 4000;
app.listen(PORT, () => console.log(`🚀 GraphQL running on http://localhost:${PORT}/graphql`));
