
## Create .env file in root with desired values

```bash
PORT=8000
NODE_ENV=development
MONGO_URI=mongodb://....
```

Note that existing app uses Atlas connection

## Starting the server

```bash
npm run dev
```





## API Examples

```bash

curl -X POST http://localhost:8000/api/todoes  -H "Content-Type: application/json"  -d "{\"title\": \"Sample Item\", \"completed\": false}"

curl -X GET http://localhost:8000/api/todoes  -H "Content-Type: application/json"

curl -X POST http://localhost:8000/api/todoes  -H "Content-Type: application/json"  -d "{\"title\": \"Sample Item\", \"completed\": false}"

curl -X PUT http://localhost:8000/api/todoes/1763556614558  -H "Content-Type: application/json"  -d "{\"title\": \"Sample Item X\", \"description\": \"new todo Z\", \"completed\": false}"

curl -X PATCH http://localhost:8000/api/todoes/1763556614558/done  -H "Content-Type: application/json"  -d "{\"completed\": true}"

curl -X DELETE http://localhost:8000/api/todoes/1763556614558  -H "Content-Type: application/json"
```

