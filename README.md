# Assignment 2 - Expenses API with Express (MVC)

The Expenses API from Assignment 1, rebuilt with Express 5 in an MVC structure with custom middleware. Data is stored in `data/expenses.json`.

## Student

| | |
|---|---|
| Full name | Aisyerik Yerbol |
| Group | SE-2536 |
| Last digit of student ID | 9 |
| Variant | 9 - Expenses (`/api/expenses`, filter by `category`) |

GitHub repository: <PASTE YOUR REPOSITORY LINK HERE>

## Install and run

Requires Node.js 22 or newer.

```bash
npm install        # installs Express 5, the only package
npm start          # runs the server on http://localhost:3000
npm run dev        # same, but restarts on file changes (node --watch)
```

Set another port with the `PORT` environment variable, for example `PORT=4000 npm start`.

## Endpoints

| Method | Path | Action | Success | Errors |
|---|---|---|---|---|
| GET | `/` | API info | 200 | - |
| GET | `/api/expenses` | List expenses, optional `?category=` filter (case-insensitive) | 200 | - |
| GET | `/api/expenses/:id` | Get one expense | 200 | 404 |
| POST | `/api/expenses` | Create an expense | 201 + `Location` | 400 |
| PUT | `/api/expenses/:id` | Replace an expense (all fields required) | 200 | 400, 404 |
| PATCH | `/api/expenses/:id` | Update only the fields sent | 200 | 400, 404 |
| DELETE | `/api/expenses/:id` | Delete an expense | 204, empty body | 404 |

A known path with an unsupported method returns 405 with an `Allow` header. Any other path returns 404. Requests with a body must use the header `Content-Type: application/json`.

Fields: `description` (non-empty string), `amount` (number greater than 0), `category` (non-empty string), `date` (real date, `YYYY-MM-DD`). The server sets `id`, `createdAt` and `updatedAt`.

Validation runs before the controller, so an invalid body returns 400 even when the id does not exist.

## Architecture

A request first passes through the middleware in `app.js`: the request ID middleware gives it an id, the logger prepares the log line, and `express.json()` parses the body. The router in `src/routes/` matches the method and path and runs the route's middleware, such as `validate`, which checks the body with the rules from the model. Then it calls a controller function in `src/controllers/`, which reads `req`, calls the model, picks the status code and sends the JSON response. The model in `src/models/` is the only layer that reads and writes `data/expenses.json`, and it never uses `req` or `res`. If a path matches no route, `notFound` sends 404, and any error, including one thrown in async code, goes to the `errorHandler`, which is registered last.

```
src/
  app.js, server.js
  routes/        expenses.routes.js, info.routes.js
  controllers/   expenses.controller.js, info.controller.js
  models/        expense.model.js        (file access and validation rules)
  middleware/    requestId, logger, validate, methodNotAllowed, notFound, errorHandler
data/expenses.json
postman/assignment2.postman_collection.json
```

## What Express replaced

Compared with Assignment 1 (built-in `http` module only), Express now does these things for me:

1. **Routing:** `router.route('/:id').get(...).put(...)` replaced my `matchPath` and `findRoute` functions, which split the path by hand and looked for `:id`.
2. **Reading the request body:** `express.json()` replaced my `readBody` and `parseBody` functions that collected the stream chunks and called `JSON.parse`.
3. **Parsing the URL and query:** `req.params.id` and `req.query.category` replaced `new URL(...)` and `url.searchParams.get(...)`.
4. **Sending responses:** `res.status(201).json(...)` replaced my `sendJson`, which set the status, the `Content-Type` header and called `JSON.stringify`. `res.set(...)` replaced the headers object for `Allow` and `Location`.
5. **Catching errors:** Express 5 sends errors from async functions to the error handler, so I do not need a `try/catch` around every call as in the top-level code of `server.js` in Assignment 1.
6. **Handling a wrong method:** `.all()` on a route replaced my list of `allowedMethods` in `findRoute`.

## Testing

Import `postman/assignment2.postman_collection.json` (Collection v2.1) into Postman and run the folders from top to bottom. It has one request for each of the 7 endpoints and 5 error cases (invalid JSON, validation error, record not found, method not allowed, unknown path). The `baseUrl` collection variable is `http://localhost:3000`.

## AI usage statement

I used Claude (Anthropic) to generate the first version of the code, the README and the Postman collection from the assignment text, and to test the server with curl and Postman. I reviewed the code and can explain it.
