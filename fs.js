const path = require("path");
const fs = require("fs");

// // FILE CREATE QILISH
// fs.mkdir(path.join(__dirname, "notes"), (err) => {
//   if (err) throw new Error();

//   console.log("Folder was created successfully");
// });

// FILE ichiga file ochish
fs.writeFile(
  path.join(__dirname, "notes", "december.text"),
  "Create new course NodeJs",
  (err) => {
    if (err) throw new Error();

    (console.log("File was created successfully"),
      fs.appendFile(
        path.join(__dirname, "notes", "december.text"),
        " and microservice project",
        (err) => {
          if (err) throw new Error();

          console.log("File was changed successfully");

          fs.readFile(
            path.join(__dirname, "notes", "december.text"),
            "utf-8",
            (err, data) => {
              if (err) throw new Error();

              console.log(data);
            },
          );
        },
      ));
  },
);
