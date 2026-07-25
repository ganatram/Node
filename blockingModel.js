function slowOperation() {
  for (let i = 0; i < 100; i++) {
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

setTimeout(slowOperation(), 0);

// const output = slowOperation();

handlerFunction(output);
