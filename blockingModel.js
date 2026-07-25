function slowOperation() {
  for (let i = 0; i < 10000; i++) {
    console.log("slowOperation running");
  }

  return { success: true };
}

function handlerFunction(output) {
  if (!output.success) {
    // something went wrong
  }
  console.log("handler function running");
}

const output = slowOperation();

handlerFunction(output);
