import debug from "debug";

// This assignment fails with Rolldown:
// TypeError: Cannot set property log of [object Object] which has only a getter
//
// Rolldown generates: import_src.log = ...
// Should generate:    import_src.default.log = ...
debug.log = (...args: any[]) => {
  console.log("[custom]", ...args);
};

const testNamespace = debug("test");
testNamespace("Hello from test namespace");

console.log("Success! debug.log was reassigned correctly.");
