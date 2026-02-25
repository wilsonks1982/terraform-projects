// Function to create a rows-based matrix object with empty arrays as rows
export function createRowsMatrix(r) {
  const matrix = {};

  // Iterate from 0 to r-1 to create r rows
  for (let i = 0; i < r; i++) {
    const row = [];
    matrix[i] = row; // Assign an empty array to each row index
  }
  return matrix;
}

// Function to create a columns-based matrix (currently returns an empty array)
export function createColumnsMatrix() {
  return []; // Placeholder for future implementation
}

// Function to check if an object has no keys (i.e., is empty)
export function isEmptyObj(obj) {
  return Object.keys(obj).length === 0; // Check key count in the object
}

// Function to check if a specific spot in the matrix is an empty object
export function isEmptySpot([r, c], matrix) {
  try {
    return isEmptyObj(matrix[r][c]); // Check if the matrix spot is an empty object
  } catch (e) {
    return false; // Return false if indices are out of bounds or invalid
  }
}

// Function to limit a value x to a maximum value
export function clip(x, max) {
  return x > max ? max : x; // Return max if x exceeds max, otherwise return x
}

// Function to increment a number by 1
export function addOne(x) {
  return +x + 1; // Convert to number and add 1
}

// Function to return the input value without modification
export function identity(x) {
  return +x; // Convert to number and return
}

// Function to always return 0
export function alwaysZero() {
  return 0; // Constant return value
}

// Function to apply two transformations (f and g) to elements of a tuple
export function bimap([f, g]) {
  return ([a, b]) => [f(a), g(b)]; // Apply f to the first element and g to the second
}
