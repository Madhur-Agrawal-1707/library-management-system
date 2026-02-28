# library-management-system

this is a librabry management API backend for the management of users and the books

#routes and the Endpoints

## /users
GET: get all the list of users in the system
POST: Create/registor a new user

## /users/{id}
GET: get a user by the ID
PUT: Updating a user by their ID
DELETE: Deleting a user by their ID (check if the user still has an issued book) && {is there any fine/penalty to be collected}

## /users/subscription-details/{id}
GET: Get a user subscription details by their ID
    >> Date of subcription
    >> valid till ?
    >> fine if any?

## /books
GET: get all the books in the system
POST: Add a new book to the system

## /books{id}
GET: Get a book by its id
PUT: update a book by its ID
DELETE: delete a book by its ID

## /books/issued
GET: Get all the issued books

## /books/issued/withFine
GET: get all issued books with the fine amount



### Subscription Types
    >> Basic (3 months)
    >> Standard (6 months)
    >> premium (12 months)



>> if a user misses the renewal date, them user should be collected with $100
>> if you misses his subscription, then user is expected to pay $100
>> if a user misses both renewal & subcription, then the collected amount should be 200$



## Commands:
npm init
npm i express
npm i nodemon --save-dev

npm run dev


to restore node modules and package-lock.json --> npm i/npm install