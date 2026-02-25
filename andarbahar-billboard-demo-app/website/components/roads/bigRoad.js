import update from "immutability-helper"; // Library for immutably updating objects and arrays
import { TIE } from "../constants"; // Constant for tie result

import {
  alwaysZero,
  addOne,
  bimap,
  clip,
  identity,
  isEmptySpot,
  createRowsMatrix,
} from "./helpers"; // Various helper functions used in the logic

const ROWS_COUNT = 6; // Constant defining the number of rows in the grid

// Mapping of result types to coordinate transformation functions
const bigRoadCoordinatesMap = {
  Init: [alwaysZero, alwaysZero], // Initial coordinates
  "Andar-Andar": [addOne, identity], // Increment row, keep column the same
  "Andar-Bahar": [alwaysZero, identity], // No row increment, keep column the same
  "Bahar-Bahar": [addOne, identity], // Increment row, keep column the same
  "Bahar-Andar": [alwaysZero, identity], // No row increment, keep column the same
};

// Calculates the rows, columns, and other grid properties for the big road
export function getBigRowsAndColumns(
  { columns, items, firstEmptyColumn = 0 },
  isPop
) {
  const [prev] = items.slice(-1); // Get the last item
  const [, c] = prev.coordinates; // Extract column from coordinates

  if (!isPop) items[items.length - 1].addsColumn = c === columns - 1; // Add column if needed
  if (c === columns - 1) {
    columns += 1; // Increment column count if needed
  }

  return {
    rows: ROWS_COUNT, // Total rows
    columns, // Updated columns count
    firstEmptyColumn: c < firstEmptyColumn ? firstEmptyColumn : c + 1, // Determine the first empty column
    count: items.length, // Total number of items
  };
}

// Determines the coordinates for a new item based on the previous item
export function getBigItemCoordinates(prev) {
  if (prev == null) return [0, 0]; // Return initial coordinates if no previous item
  const [r, c] = prev; // Extract row and column

  return +r < 5 ? [+r + 1, +c] : [0, +c + 1]; // Increment row if less than 5, otherwise move to the next column
}

// Finds the next empty spot in the grid starting from given coordinates
function findNextEmptySpot([r, c], rowsMatrix) {
  if (!rowsMatrix[r][c + 1] || isEmptySpot([r, c + 1], rowsMatrix)) {
    return [r, c + 1]; // Return the next column if empty
  }
  return findNextEmptySpot([r, c + 1], rowsMatrix); // Recursively find the next empty spot
}

// Finds the first empty spot in the grid, scanning backwards
function findFirstEmptySpot([r, c], rowsMatrix) {
  if (c === 0) return [r, c]; // If at the first column, return coordinates

  if (!rowsMatrix[r][c - 1]) {
    return findFirstEmptySpot([r, c - 1], rowsMatrix); // Recursively find the first empty spot
  }
  return [r, c]; // Return the found empty spot
}

// Maps coordinates for a new item based on its type and the grid state
export function mapBigItemCoordinates(item, temp, rows, rowsMatrix) {
  const [_r, c] = temp; // Temporary coordinates
  const r = clip(_r, rows - 1); // Ensure the row value is within bounds

  if (!rowsMatrix[r][c] || isEmptySpot([r, c], rowsMatrix)) {
    if (r === 0 && c > 0) {
      item.coordinates = findFirstEmptySpot([r, c], rowsMatrix); // Use the first empty spot if row is 0 and column > 0
    } else {
      item.coordinates = [r, c]; // Assign the current coordinates
    }
  } else if (_r >= rows) {
    item.coordinates = findNextEmptySpot([r, c], rowsMatrix); // Use the next empty spot if row exceeds bounds
  } else {
    item.coordinates = findNextEmptySpot(
      [r - 1 < 0 ? r : r - 1, c],
      rowsMatrix
    ); // Adjust row and find the next empty spot
  }
}

// Updates an item with tie-specific properties
const getTieItem = (item, prev) => ({
  ...item,
  ...prev,
  tieCount: (prev.tieCount || 0) + 1, // Increment tie count
});

// Helper to get the rows matrix from the accumulator
const getRowMatrix = (acc) => ({
  ...(acc.rowsMatrix || createRowsMatrix(acc.rows, acc.columns)), // Create rows matrix if not already present
});

// Helper to get the columns matrix from the accumulator
const getColumnsMatrix = (acc) => [...(acc.columnsMatrix || [])]; // Return columns matrix

// Determines the first result to be used based on whether the last result was a tie
const getFirstResult = (lastResultWasTie, prev) =>
  lastResultWasTie ? prev.color || TIE : prev.WinningHand;

// Plots items into the grid, updating their coordinates and other properties
export function plotBigItems(acc, { ...item }) {
  const items = [...acc.items]; // Copy existing items
  const prev = items.pop(); // Get the last item

  let rowsMatrix = getRowMatrix(acc); // Extract rows matrix
  let columnsMatrix = getColumnsMatrix(acc); // Extract columns matrix

  if (prev) {
    // If there is a previous item, update the current item's coordinates
    const previousResultWasTie = prev.WinningHand === TIE; // Check if the previous result was a tie

    if (item.WinningHand === TIE) {
      item = getTieItem(item, prev); // Update item for tie
      items.push(item);
    } else {
      const first = getFirstResult(previousResultWasTie, prev); // Get the first result type
      const key = `${first}-${item.WinningHand}`; // Generate the key for coordinate mapping

      mapBigItemCoordinates(
        item,
        bimap(bigRoadCoordinatesMap[key])(prev.coordinates), // Map coordinates using the big road map
        acc.rows,
        rowsMatrix
      );
      items.push(prev); // Add the previous item back
      items.push(item); // Add the new item

      if (item.WinningHand !== prev.WinningHand) {
        columnsMatrix = [...columnsMatrix, [{ ...item, derived: {} }]]; // Start a new column if winning hand changes
      } else if (columnsMatrix[columnsMatrix.length - 1]) {
        columnsMatrix = update(columnsMatrix, {
          [columnsMatrix.length - 1]: {
            $push: [
              // Add to the current column
              {
                ...item,
                derived: {},
              },
            ],
          },
        });
      }
    }
  } else {
    item.coordinates = [0, 0]; // Set initial coordinates for the first item
    if (item.WinningHand === TIE) {
      item.tieCount = 1; // Initialize tie count
      item.color = TIE; // Set color to TIE
      columnsMatrix = [...columnsMatrix, []]; // Add an empty column
    } else {
      columnsMatrix = [...columnsMatrix, [item]]; // Add the item to a new column
    }

    items.push(item); // Add the item to the list
  }

  const [r, c] = item.coordinates; // Extract the item's coordinates
  rowsMatrix = { ...rowsMatrix, [r]: { ...rowsMatrix[r], [c]: { ...item } } }; // Update the rows matrix

  return {
    ...acc,
    items, // Updated list of items
    rowsMatrix, // Updated rows matrix
    columnsMatrix, // Updated columns matrix
    ...getBigRowsAndColumns({ ...acc, rowsMatrix, items }, false), // Update grid properties
    latest: { ...item }, // Store the latest item
  };
}
