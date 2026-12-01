# Express + MongoDB ბექენდი

REST API Express.js-ზე, მონაცემები ინახება MongoDB-ში (Mongoose-ით).
სამი რესურსი, თითოეულს აქვს CRUD: წაკითხვა (GET), დამატება (POST), რედაქტირება (PUT), წაშლა (DELETE).

## გაშვება

1. დააყენეთ პაკეტები:
   ```bash
   npm install
   ```
2. შექმენით MongoDB ბაზა [MongoDB Atlas](https://account.mongodb.com/)-ზე (იხილეთ ქვემოთ).
3. დააკოპირეთ `.env.example` და დაარქვით `.env`. ჩაწერეთ თქვენი `MONGODB_URI`.
4. გაუშვით:
   ```bash
   npm start
   ```

## MongoDB Atlas-ის მომზადება

1. დარეგისტრირდით და შექმენით უფასო (M0) კლასტერი.
2. **Database Access**: დაამატეთ მომხმარებელი (username და პაროლი).
3. **Network Access**: დაამატეთ IP მისამართი (სწავლისთვის შეიძლება `0.0.0.0/0`).
4. **Connect → Drivers**: დააკოპირეთ connection string და ჩასვით `.env`-ში. `<password>` ჩაანაცვლეთ თქვენი პაროლით, ბაზის სახელად ჩაწერეთ `express-backend`.
   თუ პაროლში სპეციალური სიმბოლოებია (`@`, `#`, `/`...), დაშიფრეთ URL encoding-ით.

`.env` ფაილი არ იტვირთება GitHub-ზე (`.gitignore`-შია), რადგან შეიცავს პაროლს.

## მარშრუტები

| რესურსი | GET (ყველა) | GET (ერთი) | POST | PUT | DELETE |
|---|---|---|---|---|---|
| მომხმარებლები | `/api/users` | `/api/users/:id` | `/api/users` | `/api/users/:id` | `/api/users/:id` |
| პროექტები | `/api/projects` | `/api/projects/:id` | `/api/projects` | `/api/projects/:id` | `/api/projects/:id` |
| დავალებები | `/api/tasks` | `/api/tasks/:id` | `/api/tasks` | `/api/tasks/:id` | `/api/tasks/:id` |

დამატებით: `GET /api/tasks?done=true` აბრუნებს მხოლოდ შესრულებულ დავალებებს.

## მოდელები

- **User**: `name` (სავალდებულო), `email` (სავალდებულო, უნიკალური), `github`, `role`, `skills[]`
- **Project**: `title` (სავალდებულო), `description`, `technologies[]`, `url`
- **Task**: `title` (სავალდებულო), `done` (ნაგულისხმევი false), `priority` (`low` / `medium` / `high`), `dueDate`

## მაგალითები (curl)

```bash
# დამატება
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"ლერი","email":"leri@example.com","skills":["React","Express"]}'

# წაკითხვა
curl http://localhost:3000/api/users

# რედაქტირება (ჩაანაცვლეთ <id> ბაზიდან მიღებული _id-ით)
curl -X PUT http://localhost:3000/api/users/<id> \
  -H "Content-Type: application/json" \
  -d '{"role":"Backend დეველოპერი"}'

# წაშლა
curl -X DELETE http://localhost:3000/api/users/<id>
```

მოსახერხებელია [Postman](https://www.postman.com/)-ით ტესტირებაც.

## სტატუს კოდები

| კოდი | როდის |
|---|---|
| 200 | წარმატებული წაკითხვა, რედაქტირება, წაშლა |
| 201 | წარმატებით შეიქმნა (POST) |
| 400 | არასწორი ID, არასწორი JSON ან ვალიდაციის შეცდომა |
| 404 | ჩანაწერი ან მარშრუტი ვერ მოიძებნა |
| 409 | უნიკალური ველი (email) უკვე არსებობს |
| 500 | სერვერის შიდა შეცდომა |
