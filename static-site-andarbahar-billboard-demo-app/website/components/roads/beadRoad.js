// Constants defining the default number of rows and minimum columns for the grid
const ROWS_COUNT = 10; // Default number of rows
const COLUMNS_COUNT = 30; // Minimum number of columns

/**
 * Calculates the grid's rows and columns based on the number of items.
 * Ensures the grid adheres to the minimum column requirement and adjusts if there are extra empty spaces.
 *
 * @param {Object} acc - The accumulator object containing the items array.
 * @returns {Object} - An object with grid properties (rows, columns, count, and firstEmptyColumn).
 */
export function getBeadRowsAndColumns(acc) {
  const count = acc.items.length; // Total number of items
  const rows = ROWS_COUNT; // Fixed number of rows
  let columns = Math.ceil(count / ROWS_COUNT); // Calculate columns needed to fit items

  // Ensure columns meet the minimum requirement
  columns = columns < COLUMNS_COUNT ? COLUMNS_COUNT : columns;

  // Adjust columns if there are too few empty spaces in the grid
  if (columns > COLUMNS_COUNT) {
    const diff = columns * rows - count; // Calculate unused slots in the grid
    if (diff < ROWS_COUNT) columns += 1; // Add an extra column if the unused slots are less than ROWS_COUNT
  }

  return {
    rows, // Total rows in the grid
    columns, // Total columns in the grid
    count, // Total number of items
    firstEmptyColumn: Math.ceil(count / ROWS_COUNT), // The first column that has an empty slot
  };
}

/**
 * Determines the coordinates of the next bead item based on the previous item's coordinates.
 * Items are placed row-by-row, moving to the next column when a row is full.
 *
 * @param {Array} prev - The coordinates of the previous item [row, column].
 * @returns {Array} - The coordinates of the next item [row, column].
 */
export function getBeadItemCoordinates(prev) {
  if (prev == null) return [0, 0]; // If no previous item, start at the top-left corner (row 0, column 0)
  const [r, c] = prev; // Destructure previous row and column

  // If the current row is not the last row, move to the next row; otherwise, reset row to 0 and move to the next column
  return +r < ROWS_COUNT - 1 ? [+r + 1, +c] : [0, +c + 1];
}

/**
 * Maps a bead item object with its calculated coordinates.
 *
 * @param {Object} acc - The accumulator object containing the items array.
 * @param {Object} item - The bead item to be mapped.
 * @returns {Object} - The bead item with its coordinates added.
 */
export function mapBeadItemCoordinates(acc, item) {
  const prevItem = acc.items[acc.items.length - 1]; // Get the last item in the grid

  return {
    ...item, // Copy the existing properties of the item
    coordinates: getBeadItemCoordinates((prevItem || {}).coordinates), // Calculate the coordinates for this item
  };
}

/**
 * Adds a new bead item to the grid, updates the grid's layout, and returns the updated accumulator.
 *
 * @param {Object} acc - The accumulator object containing the items array and grid metadata.
 * @param {Object} _item - The new bead item to be added to the grid.
 * @returns {Object} - The updated accumulator with the new item added.
 */
export function plotBeadItems(acc, { ..._item }) {
  // Map the item with its coordinates and add it to the list of items
  const items = [...acc.items, mapBeadItemCoordinates(acc, _item)];
  const item = mapBeadItemCoordinates(acc, _item);

  const updatedAcc = {
    ...acc, // Copy the existing accumulator properties
    items, // Add the new item to the items array
    ...getBeadRowsAndColumns({ ...acc, items }), // Recalculate the grid layout with the updated items
    latest: item, // Store the latest item for reference
  };

  return updatedAcc; // Return the updated accumulator
}
