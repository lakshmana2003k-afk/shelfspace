# ShelfSpace

A personal library and lending tracker for people who share books, films and games with friends. Catalog your collection by status and type, log every loan, and see at a glance what's overdue and who has it.

**Deployed URL:** [[ShelfSpace](https://shelfspace-2m9y.onrender.com/)]
**Demo video:** [[video](https://youtu.be/bisOfnPMA0Y)]

## Authors

- **Tor Ekstrom**: Lending Log (`loans` collection, routes and React components)
- **Thejaswini Srinivasan Manjula**: Personal Library (`media` collection, routes and React components)

Each of us built the full stack for our own feature: MongoDB collection, Express routes and React components.

## Class

Built for **CS 5610 Web Development** at Northeastern University: https://johnguerra.co/classes/webDevelopment_online_fall_2026/

## Project objective

It's easy to lose track of what you own, what you've read, and who still has the DVD you lent out months ago. ShelfSpace gives you one place to:

- **Catalog** your books, movies, video games and tabletop games, and track whether you want to read them, are reading them, or have finished them.
- **Log every loan**: who borrowed what, when it went out and when it's due back.
- **See what's overdue** and who has it, with the borrower's contact details, so you can follow up without searching through old messages.

Every user has a private account and sees only their own library and loans.

**Presentation slides** - https://docs.google.com/presentation/d/1DUDTVkraOM9RASDtZ-4q8smU2Mqq4_mqNepx4EeJYeM/edit?usp=sharing

**Design Document** - https://github.com/thejuu5/shelfspace/blob/shelfspace_finalproject/misc/Design%20Document%20Project%204.pdf

**Usability reports** - see [Usability study](#usability-study)

## Features

### Personal Library

- Catalog books, movies, video games, and tabletop games, each with its own relevant fields (author and ISBN for books, director and runtime for movies, platform and ESRB rating for video games, player count and designer for tabletop games).
- Add, edit, and delete items from your collection at any time.
- Search by title and filter by type (Book, Movie, Video Game, Tabletop Game) to quickly find what you’re looking for. View by status groups your items under Wishlist, In Progress and Finished.

### Lending Log

- Create a loan by choosing an item from your library and entering the borrower's name, email, date out and due date.
- Edit a loan, mark it returned in one click, or delete it.
- Filter loans by **Active**, **Overdue** or **Returned**. Overdue status is calculated from the due date, so loans become overdue on their own with no manual updates.
- Prevents lending an item that is already out.

## Usability study

Each author tested the app with participants and wrote a usability report. A combined and anonymized usability report is available here: [ShelfSpace Usability Report (PDF)](misc/Shelfspace%20Usability%20Report.pdf)

## What changed from Project 3

ShelfSpace started as Project 3. For the final project we kept the same app and improved it. Each author describes the changes to their own part.

### Thejaswini Srinivasan Manjula: accounts and Personal Library

**Accounts**

- Sign up now asks for a first name and last name, with inline checks on the page and the same rules on the server. Emails are saved in lowercase, so logging in does not depend on capital letters.
- Signing up no longer logs the user in automatically. A pop-up confirms the account was created and waits until the user continues to the login page. Logging in takes the user to My Library.
- The seed data now creates a first and last name for every user (see `misc/dataDictionary.md`).

**My Library**

- My Library is now a home page. It shows a welcome message, the number of items in each status, and three action cards: **Browse library**, **Add an item** and **View by status**. Before, it opened straight to a search bar and an Add button, which confused users.
- **Browse library** searches by title and filters by type, and shows items as full-width cards. **View by status** groups items under Wishlist, In Progress and Finished, with a status filter.
- Deleting an item still asks for confirmation, and then shows a message with an **Undo** link that brings the item back.
- Video games show "Currently playing" and tabletop games show "Currently playing" and "Played" in place of "In Progress" and "Finished". Only the wording changed. The stored values are the same.
- If the session has expired, the library pages send the user to the login page instead of showing a blank page.

**Add and update items**

- Add Item is now two steps: pick the type, then fill in the details. Update uses the same form.
- Every field is checked, with a clear message under it (for example, no numbers in an author's name, exactly 12 digits for a UPC, and 10 to 2000 pages). Hints appear only on fields that have a range or a fixed format.
- After an item is added, a success message appears and the form clears for the next item. Both pages have a **Discard changes** button and a **Back to your library** link.
- The minimum page count is now 10 pages instead of 120.

**Accessibility and code quality**

- Lighthouse accessibility score of 100. Text and placeholder colors were darkened to reach a 4.5:1 contrast ratio, the show and hide password buttons are larger, Update and Delete have descriptive labels, and every page has a `<main>` landmark.
- The item form is built from reusable components (`FormTextInput`, `FormSelectInput` and `FormSection`), each in its own folder with PropTypes and its own CSS file.
- The frontend ESLint config ignores the build folder, so `npm run lint` finishes quickly, and all code is formatted with Prettier.

**Fixes from the usability study**

- My Library is now a home page with three action cards (Browse library, Add an item, View by status), so adding an item is offered first. An empty library also tells the user to choose Add an item.
- Fields with limits show helper text under them (release year, page count, runtime, UPC, min and max players), and every field shows an inline message when its value is not valid.
- Sign up requires a password of at least 8 characters and a valid email, with messages under each field.
- The status starts as Wishlist, and any required field left empty shows a clear message under it.
- Video games and tabletop games show "Currently playing", and tabletop games show "Played". The stored values are unchanged, so the Lending Log is not affected.
- The "Change type" button is gone. All four types are always shown in step 1 beside the form.
- After deleting an item, a message confirms it and offers an Undo link.

### Tor Ekstrom: Lending Log

**Lending page**

- My Loans is now called **Lending**. It has a heading and a short description at the top.
- The status dropdown is replaced by four status cards: **All**, **Active**, **Overdue** and **Returned**. Each card shows how many loans have that status, and clicking a card filters the list. The counts come from a new `GET /api/loans/summary` route.
- A search box finds loans by borrower name or item title. A sort menu shows the newest loans first or the loans due soonest first.
- The selected status and sort are saved in the URL (for example `/loans?status=overdue`), so a filtered view can be bookmarked and survives a page refresh.
- An empty list now says why it is empty (for example "Nothing overdue. Everything's on schedule!") and offers a link to record a first loan.
- After a loan is added, updated or deleted, a message confirms it. Errors appear in a message on the page instead of a browser alert. Both messages can be dismissed.
- A "What do these mean?" link next to the status cards opens the Help page section that explains each status.

**Add and edit loans**

- The form title says **Add a loan** or **Edit loan** instead of "Add or Update Loan".
- A new loan starts with today's date as the date out and a due date 14 days later.
- The return date field appears only when editing a loan, since a new loan has not been returned yet. The borrower email is marked as optional.
- The delete button on the edit page now reads "Delete loan" instead of "Delete item".

**Home page, navigation and Help**

- The home page has a welcome message and four feature tiles with icons (Catalog, Lend, Set a return date, Track overdue items). It shows **Sign up** and **Log in** buttons to visitors, and **Go to My Library** to users who are logged in.
- The navigation bar now appears on the home page too. It shows My Library, Lending, Help and Log out to users who are logged in, and Log in and Sign up to everyone else.
- A new **Help** page explains how to get started, add and find items, lend an item, check what is overdue, mark a loan returned, and what each loan status means.

**Accessibility and code quality**

- Every focusable element shows the same clear outline when reached with the keyboard. Each page sets its own browser tab title.
- Search text is escaped on the server before it is used in a database query, so characters such as parentheses are matched literally.
- Unused test dependencies (Jest) were removed from the backend.

**Fixes from the usability study**

- All three participants found the old home page hard to read: too much text, and the purpose was buried under "How it works." The home page now leads with a short tagline and four picture tiles, and the step-by-step instructions moved to the new Help page.
- One participant read "My Loans" as items they had borrowed, and another said "loan" sounded like money. The page and the nav link are now called **Lending**, with a line explaining that it tracks what you've lent out.
- Two participants confused the due date with the return date when creating a loan. The return date field now appears only when editing a loan, and new loans start with sensible dates filled in.
- Participants worried about finding things in long lists. The Lending page now has search by borrower or item, a sort menu, and status cards with counts in place of the dropdown.
- Participants wanted to know when an action worked. Adding, updating and deleting a loan now shows a confirmation message, and errors appear on the page.
- Participants asked to be told what to do next. An empty loan list now explains why it is empty and links to recording a first loan, and the Help page answers common questions.

## How to use ShelfSpace

1. **Sign up** from the home page with your name, email and password, then log in. A demo account comes with the seed data (see [Seeding the database](#4-seed-the-database)).
2. **My Library** shows how many items you have in each status and three choices:
   - **Add an item**: pick the type (book, movie, video game or tabletop game), then fill in the details.
   - **Browse library**: search by title, filter by type, and update or delete items.
   - **View by status**: see your items grouped under Wishlist, In Progress and Finished.
3. **Lending** lists everything you've lent.
   - **+ Add Loan**: choose the item, then enter who borrowed it. The date out and a due date two weeks later are filled in for you.
   - Click a status card (**All**, **Active**, **Overdue** or **Returned**) to filter the list. Each card shows how many loans it holds.
   - Search by borrower or item title, and sort by newest loan or soonest due date.
   - **Mark Returned** when an item comes back. **Edit Details** fixes mistakes, and **Delete** removes a loan entirely.
4. **Help** in the navigation bar explains each task and what the loan statuses mean.
5. **Log out** from the navigation bar when you're done.

## Tech stack

| Layer          | Technology                                                          |
| -------------- | ------------------------------------------------------------------- |
| Frontend       | React 19 with hooks, React Router, PropTypes, built with Vite       |
| Backend        | Node.js, Express 5                                                  |
| Database       | MongoDB with the official native driver (no Mongoose)               |
| Authentication | Passport (local strategy), express-session, bcrypt password hashing |
| Seed data      | Faker                                                               |
| Code quality   | ESLint, Prettier                                                    |

The frontend is client-side rendered and talks to the backend only through `fetch` calls to `/api/...`. In development, Vite proxies those requests to Express, so no CORS library is needed.

## Screenshots

![Home Page](misc/landingpage.png)
![My Library Page](misc/my_library_page.png)
![Add Item Page](misc/add_item_page.png)
![Update Item Page](misc/update_item_page.png)
![Delete Item Page](misc/delete_item.png)
![My Loans Page](misc/my_loans_page.png)
![add or update loans page](misc/add_or_update_loan_page.png)
![Delete Loans Page](misc/delete_loan_page.png)
![Help Page](misc/help_page.png)

## Build and run locally

### Prerequisites

- [Node.js](https://nodejs.org/) 22 or newer (developed on Node 24)
- A MongoDB database: a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster or a local MongoDB server

### 1. Clone and install

The backend and frontend each have their own `package.json`, so install dependencies in both folders:

```bash
git clone https://github.com/thejuu5/shelfspace.git
cd shelfspace
npm install
cd frontend
npm install
cd ..
```

### 2. Configure environment variables

Copy the example file and fill in your own values:

```bash
cp .env.example .env
```

| Variable         | Required | Description                                                                   |
| ---------------- | -------- | ----------------------------------------------------------------------------- |
| `MONGODB_URI`    | Yes      | Your MongoDB connection string                                                |
| `DB_NAME`        | Yes      | Database name, e.g. `shelfspace`                                              |
| `SESSION_SECRET` | Yes      | A long random string used to sign session cookies (see below)                 |
| `PORT`           | No       | Port for the Express server. Defaults to `3000`, which the Vite proxy expects |

Generate a session secret with:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

`.env` is gitignored. Never commit real credentials.

### 3. Start the servers

Run the backend and frontend in **two separate terminals**:

```bash
# Terminal 1: Express API on http://localhost:3000 (restarts on file changes)
npm run dev
```

```bash
# Terminal 2: React app on http://localhost:5173
cd frontend
npm run dev
```

Open **http://localhost:5173**.

> **Note:** sessions are stored in server memory, so every time the backend restarts (including automatic restarts when you save a backend file), you'll need to log in again.

### 4. Seed the database

To fill the database with synthetic data (50 users, 1,000 media items and around 3,000 loans):

```bash
node dataGeneration/loadMongo.js
```

> **Warning:** this **deletes everything** in the `users`, `media` and `loans` collections before reseeding.

You can then sign up for your own account from the home page. The seed data also includes a demo account that owns a large share of the seeded library. Its login is set in `dataGeneration/generateUser.js`, and it is for development only.

### Other scripts

| Where       | Command          | Does                                     |
| ----------- | ---------------- | ---------------------------------------- |
| root        | `npm start`      | Run the backend without auto-restart     |
| root        | `npm run lint`   | Lint the backend with ESLint             |
| root        | `npm run format` | Format all files with Prettier           |
| `frontend/` | `npm run build`  | Build the React app into `frontend/dist` |
| `frontend/` | `npm run lint`   | Lint the frontend with ESLint            |

## Project structure

```
shelfspace/
├── app.js                   # Express app: sessions, Passport, API routes
├── bin/www                  # Server entry point
├── server/
│   ├── db.js                # MongoDB connection
│   ├── passport-config.js   # Local login strategy, session (de)serialization
│   ├── middleware/          # requireAuth
│   ├── routes/              # auth.js, media.js, loans.js
│   ├── validators/          # Request body validation for media and loans
│   └── utils/               # Loan status calculation and filters
├── dataGeneration/          # Faker seed scripts and loader
├── misc/
│   ├── Design Document.pdf
│   ├── Design Document Project 4.pdf
│   ├── Shelfspace Usability Report.pdf
│   ├── dataDictionary.md    # Collections, fields and relationships
│   └── *.png                # Screenshots used in this README
└── frontend/
    ├── index.html
    ├── vite.config.js       # Dev server + /api proxy to Express
    └── src/
        ├── App.jsx          # Routes
        ├── components/      # One folder per component: .jsx + matching .css
        └── constants/       # Dropdown options shared by forms and filters
```

## API

All routes except signup and login require a logged-in session, and every query is limited to the current user's data.

| Method | Route                | Description                                                                                                                                       |
| ------ | -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| POST   | `/api/signup`        | Create an account (does not log in)                                                                                                               |
| POST   | `/api/login`         | Log in                                                                                                                                            |
| POST   | `/api/logout`        | Log out                                                                                                                                           |
| GET    | `/api/me`            | The current user, or 401                                                                                                                          |
| GET    | `/api/media`         | List your items. Optional `?status=`, `?genre=`, `?mediaType=`, `?search=`                                                                        |
| GET    | `/api/media/:id`     | One item                                                                                                                                          |
| POST   | `/api/media`         | Create an item                                                                                                                                    |
| PUT    | `/api/media/:id`     | Update an item                                                                                                                                    |
| DELETE | `/api/media/:id`     | Delete an item                                                                                                                                    |
| GET    | `/api/loans`         | List your loans with each item's title. Optional `?status=active\|overdue\|returned`, `?search=` (borrower name or item title), `?sort=lent\|due` |
| GET    | `/api/loans/summary` | How many of your loans are in each status: `{ all, active, overdue, returned }`                                                                   |
| GET    | `/api/loans/:id`     | One loan                                                                                                                                          |
| POST   | `/api/loans`         | Create a loan (the item must be yours and not already lent out)                                                                                   |
| PUT    | `/api/loans/:id`     | Edit a loan's borrower and dates                                                                                                                  |
| PATCH  | `/api/loans/:id`     | Mark a loan returned                                                                                                                              |
| DELETE | `/api/loans/:id`     | Delete a loan                                                                                                                                     |

See [misc/dataDictionary.md](misc/dataDictionary.md) for every field in each collection and how they relate.

## Limitations

- The design document identifies these items as outside the approved scope:
- Online notifications or automated email/SMS reminders for overdue loans.
- Borrower accounts: borrowers are not app users and cannot log in to see their own loan history.
- Barcode or ISBN/UPC scanning to auto-fill item details.
- Image or cover art uploads for library items.
- Public or shared libraries: each user’s library and loans are private to that account only.
- Payment or rental fee tracking between owner and borrower.

## Use of AI

- This README was drafted with the help of Claude (Anthropic) and reviewed by the authors.
- Claude (Anthropic) helped debug Passport authentication and MongoDB connection issues, help understand and debug per-media-type validation logic, understand the React form components. All AI-assisted code was reviewed and tested before committing

## License

[MIT](LICENSE)
