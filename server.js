import http from "node:http";
import fs from "node:fs";
import { DatabaseSync } from "node:sqlite";


// =================================
// Open/Create SQLite database
// =================================

const db = new DatabaseSync(
    "students.db"
);


// =================================
// Create Students table
// =================================

db.exec(`
    CREATE TABLE IF NOT EXISTS Students (

        cwid TEXT PRIMARY KEY,

        firstName TEXT,

        lastName TEXT,

        department TEXT

    )
`);



// =================================
// Create HTTP server
// =================================

const server = http.createServer(
    (request, response) => {

        console.log(
            request.method,
            request.url
        );


        // =================================
        // GET /
        // Download index.html
        // =================================

        if (request.method === "GET" &&
            request.url === "/") {


            fs.readFile(
                "index.html",
                (error, data) => {

                    if (error) {

                        response.statusCode =
                            500;

                        response.end(
                            "Error loading page"
                        );

                        return;
                    }


                    response.writeHead(
                        200,
                        {
                            "Content-Type":
                                "text/html"
                        }
                    );


                    response.end(
                        data
                    );

                }
            );


            return;
        }



        // =================================
        // GET *.css
        // Download CSS file
        // =================================

        if (request.method === "GET" &&
            request.url.endsWith(".css")) {


            const fileName =
                request.url.substring(1);


            fs.readFile(
                fileName,
                (error, data) => {

                    if (error) {

                        response.statusCode =
                            404;

                        response.end(
                            "CSS file not found"
                        );

                        return;
                    }


                    response.writeHead(
                        200,
                        {
                            "Content-Type":
                                "text/css"
                        }
                    );


                    response.end(
                        data
                    );

                }
            );


            return;
        }



        // =================================
        // GET *.js
        // Download JavaScript file
        // =================================

        if (request.method === "GET" &&
            request.url.endsWith(".js")) {


            const fileName =
                request.url.substring(1);


            fs.readFile(
                fileName,
                (error, data) => {

                    if (error) {

                        response.statusCode =
                            404;

                        response.end(
                            "JavaScript file not found"
                        );

                        return;
                    }


                    response.writeHead(
                        200,
                        {
                            "Content-Type":
                                "text/javascript"
                        }
                    );


                    response.end(
                        data
                    );

                }
            );


            return;
        }



        // =================================
        // GET /students
        // Return all students as JSON
        // =================================

        if (request.method === "GET" &&
            request.url === "/students") {


            try {


                const statement =
                    db.prepare(`
                        SELECT *
                        FROM Students
                    `);


                const students =
                    statement.all();


                response.writeHead(
                    200,
                    {
                        "Content-Type":
                            "application/json"
                    }
                );


                response.end(
                    JSON.stringify(
                        students
                    )
                );


            }
            catch (error) {


                console.log(error);


                response.statusCode =
                    500;


                response.end(
                    "Database error"
                );

            }


            return;
        }



        // =================================
        // GET /student
        // Original GET request demo
        // =================================

        if (request.method === "GET" &&
            request.url.startsWith(
                "/student?"
            )) {


            const url =
                new URL(
                    request.url,
                    "http://localhost:3000"
                );


            const name =
                url.searchParams.get(
                    "name"
                );


            response.writeHead(
                200,
                {
                    "Content-Type":
                        "text/html"
                }
            );


            response.end(`
                <h1>
                    GET Request Received
                </h1>

                <p>
                    Student name:
                    ${name}
                </p>
            `);


            return;
        }



        // =================================
        // POST /student
        // Insert student into database
        // =================================

        if (request.method === "POST" &&
            request.url === "/student") {


            let body = "";


            request.on(
                "data",
                chunk => {

                    body +=
                        chunk.toString();

                }
            );


            request.on(
                "end",
                () => {


                    console.log(
                        "POST body:",
                        body
                    );


                    const parameters =
                        new URLSearchParams(
                            body
                        );


                    const cwid =
                        parameters.get(
                            "cwid"
                        );


                    const firstName =
                        parameters.get(
                            "firstName"
                        );


                    const lastName =
                        parameters.get(
                            "lastName"
                        );


                    const department =
                        parameters.get(
                            "department"
                        );


                    try {


                        const statement =
                            db.prepare(`
                                INSERT INTO Students
                                (
                                    cwid,
                                    firstName,
                                    lastName,
                                    department
                                )

                                VALUES (?, ?, ?, ?)
                            `);


                        statement.run(
                            cwid,
                            firstName,
                            lastName,
                            department
                        );


                        response.writeHead(
                            200,
                            {
                                "Content-Type":
                                    "text/plain"
                            }
                        );


                        response.end(
                            "Student added"
                        );


                    }
                    catch (error) {


                        console.log(error);


                        response.statusCode =
                            500;


                        response.end(
                            "Error adding student"
                        );

                    }

                }
            );


            return;
        }



        // =================================
        // DELETE /student?cwid=...
        // Delete student from database
        // =================================

        if (request.method === "DELETE" &&
            request.url.startsWith(
                "/student?"
            )) {


            const url =
                new URL(
                    request.url,
                    "http://localhost:3000"
                );


            const cwid =
                url.searchParams.get(
                    "cwid"
                );


            try {


                const statement =
                    db.prepare(`
                        DELETE FROM Students
                        WHERE cwid = ?
                    `);


                const result =
                    statement.run(
                        cwid
                    );


                response.writeHead(
                    200,
                    {
                        "Content-Type":
                            "text/plain"
                    }
                );


                if (result.changes > 0) {

                    response.end(
                        "Student deleted"
                    );

                }
                else {

                    response.end(
                        "Student not found"
                    );

                }


            }
            catch (error) {


                console.log(error);


                response.statusCode =
                    500;


                response.end(
                    "Error deleting student"
                );

            }


            return;
        }



        // =================================
        // 404
        // =================================

        response.statusCode =
            404;


        response.end(
            "Page not found"
        );

    }
);



// =================================
// Start server
// =================================

server.listen(
    3000,
    () => {

        console.log(
            "Server running at " +
            "http://localhost:3000"
        );

    }
);