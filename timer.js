// timers may not be accurate - example
const expectedDelay = 100;
const start = Date.now();

console.log(`1. Setting a timer for ${expectedDelay}ms...`);

// 1. Set the timer
setTimeout(() => {
  const actualDelay = Date.now() - start;
  console.log(`\n3. Timer Executed!`);
  console.log(`   Expected delay : ${expectedDelay}ms`);
  console.log(`   Actual delay   : ${actualDelay}ms`);
}, expectedDelay);

console.log(
  "2. Starting a heavy synchronous task (blocking the Event Loop)...",
);

// 2. Block the thread artificially for 5000 milliseconds or 5 seconds
const blockUntil = Date.now() + 5000;
while (Date.now() < blockUntil) {
  // The CPU is spinning here, doing nothing but checking the time.
  // Because JavaScript is single-threaded, the Event Loop is completely stuck.
}

console.log("   Heavy task finished!");
