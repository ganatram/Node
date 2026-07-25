let fs = require("node:fs");

function letsRead(fileName) {
  return new Promise(function (resolve, reject) {
    // [reject]
    fs.readFile(fileName, { encoding: "utf-8" }, function (err, contents) {
      // checking for errors
      if (err) {
        reject(err);
        return;
      }
      //read process succeded
      resolve(contents);
    });
  });
}

let p1 = letsRead("example1.txt"); //  // [reject] -- thenable

p1.then(
  function (contents) {
    console.log("from p1" + contents);
  },
  function (err) {
    console.log(err.message);
  },
);
