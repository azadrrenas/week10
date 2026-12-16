
In this lab, I updated the Task Board application to use a PostgreSQL
database. I used Prisma ORM to connect the application to the database.

I created the Prisma schema for users, projects, and tasks. I also
created a shared Prisma client.

I moved database operations into repository files. The application now
uses these files to list, create, and update tasks. I removed the old
in-memory store.

I added pagination to show five tasks on each page. I also added error
handling to display clear messages when a problem occurs.
Reflection
A page should not access the ORM directly because database operations
should stay in the repository layer.

The redirect sends users to the last available page if they request a
page that does not exist.

Users should see simple error messages instead of technical database
details.

This lab helped me understand how to connect a web application to
PostgreSQL using Prisma. I also learned how to organize database code,
add pagination, and handle errors.