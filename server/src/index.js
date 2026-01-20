import {ApolloServer} from '@apollo/server';
import {startStandaloneServer} from '@apollo/server/standalone';


//1.schema
const typeDefs=`
type Query{
    hello: String
}
`;

//2.resolvers
const resolvers={
    Query:{
        hello: ()=> 'Hello world!'
    }
};

//3.server
const server=new ApolloServer({
    typeDefs,
    resolvers,
});

//4.start the server
const start =async()=>{
    const {url}=await startStandaloneServer(server,{
        listen:{port:4000},
    });
    console.log(`Server ready at ${url}`);
}
start();

