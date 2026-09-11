# HTTP Module
It is built in node.js module which allows developers to create web server and web client without installing any external package.
one of the most important module in node.js originally designed for building scalable network application and web servers.
1. create web servers
2. handle client request
3. build REST APIs
4. Non - blocking I/0
5. foundation of express.js

hhtp - hyper text transfer protocol
html- hyper text markup language 
## http status codes -> res.writeHead(),res.statusCode

- 200 -> OK
- 201 -> CREATED
- 400 -> BAD REQUEST
- 401 -> UNAUTHORIZED
- 403 -> FORBIDDEN
- 404 -> NOT FOUND
- 500 -> INTERNAL SERVER ERROR

### server can send to the client
1. html contents -> prg1, prg2, prg3
2. html file
3. json data
4. plain file
5. js file
6. any file to download
7. etc 

## type of information -> res.writeHead(), res.setHeader()
1. text/html -> for html file/contents
2. text/json -> for json data
3. text/css -> for css file/contents
4. application -> for file
5. text/plain -> for plain text file

### note: .gitignore -> this file contains the list of files or folder that is not added to git, these files/folder will not push on GitHub