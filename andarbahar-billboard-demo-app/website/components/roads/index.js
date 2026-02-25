import {
  BEAD, // Identifier for the "Bead" road
  BIG, // Identifier for the "Big" road
  BIG_EYE,
  COCKROACH,
  SMALL,
  BAHAR,
  ANDAR,
} from "../constants";

import { plotBeadItems } from "./beadRoad"; // Function to update the "Bead" road
import { plotBigItems } from "./bigRoad"; // Function to update the "Big" road
import { plotDerivedItems } from "./derivedRoad"; // Function to update derived road items

// Initial state object defining the structure and default values for roads and results
export const ROWS_COUNT = 6;
export const COLUMNS_COUNT = 12;

const INITIAL_BEAD_ROAD_STATE = {
  items: [],
  rows: ROWS_COUNT,
  columns: COLUMNS_COUNT,
  count: 0,
};

const INITIAL_BIG_ROAD_STATE = {
  items: [],
  rows: ROWS_COUNT,
  columns: COLUMNS_COUNT,
  count: 0,
};

const INITIAL_BIG_EYE_ROAD_STATE = {
  items: [],
  rows: ROWS_COUNT,
  columns: COLUMNS_COUNT,
  count: 0,
};

const INITIAL_SMALL_ROAD_STATE = {
  items: [],
  rows: ROWS_COUNT,
  columns: COLUMNS_COUNT,
  count: 0,
};
const INITIAL_COCKROACH_ROAD_STATE = {
  items: [],
  rows: ROWS_COUNT,
  columns: COLUMNS_COUNT,
  count: 0,
};

export const INITIAL_STATE = {
  bead: INITIAL_BEAD_ROAD_STATE,
  big: INITIAL_BIG_ROAD_STATE,
  bigEye: INITIAL_BIG_EYE_ROAD_STATE,
  small: INITIAL_SMALL_ROAD_STATE,
  cockroach: INITIAL_COCKROACH_ROAD_STATE,
  results: [],
};

/**
 * Updates the game roads state by processing a list of game items.
 *
 * @param {Array} items - Array of game events or results to process.
 * @param {Object} prevState - Current state of the game roads (default is INITIAL_STATE).
 * @returns {Object} - Updated state object with new road data.
 */
export function getRoads(items, prevState = INITIAL_STATE) {
  const { preview, ...state } = prevState; // Exclude preview data from the state

  return items.reduce(
    (acc, r) => {
      if (typeof r === "undefined") return acc; // Skip undefined items
      const bead = plotBeadItems(acc.bead, r); // Update the "Bead" road
      const big = plotBigItems(acc.big, r); // Update the "Big" road

      const bigEye = plotDerivedItems({
        startFrom: [1, 1],
        skip: 0,
        columnsMatrix: big.columnsMatrix,
        name: BIG_EYE,
      })(acc.bigEye, r);

      const small = plotDerivedItems({
        startFrom: [1, 2],
        skip: 1,
        columnsMatrix: big.columnsMatrix,
        name: SMALL,
      })(acc.small, r);

      const cockroach = plotDerivedItems({
        startFrom: [1, 3],
        skip: 2,
        columnsMatrix: big.columnsMatrix,
        name: COCKROACH,
      })(acc.cockroach, r);

      return {
        ...acc,
        bead,
        big,
        bigEye,
        small,
        cockroach,
      };
    },
    {
      ...state, // Start with the existing state
    }
  );
}

/**
 * Generates a preview object for the "Andar" hand.
 *
 * @returns {Object} - Preview object for the "Andar" hand.
 */
function getAndarPreview() {
  return {
    WinningHand: ANDAR, // Set winning hand to "Andar"
    CardHandValue: "A", // Example card value
    roundId: "preview", // Identifier for preview round
  };
}

/**
 * Generates a preview object for the "Bahar" hand.
 *
 * @returns {Object} - Preview object for the "Bahar" hand.
 */
function getBaharPreview() {
  return {
    WinningHand: BAHAR, // Set winning hand to "Bahar"
    CardHandValue: "B", // Example card value
    roundId: "preview", // Identifier for preview round
  };
}

export function getPreviews(roads) {
  const bahar = getRoads([getBaharPreview()], roads);
  const andar = getRoads([getAndarPreview()], roads);

  return {
    Bahar: {
      [BEAD]: bahar.bead.latest,
      [BIG]: bahar.big.latest,
      [BIG_EYE]: bahar.bigEye.latest,
      [SMALL]: bahar.small.latest,
      [COCKROACH]: bahar.cockroach.latest,
    },
    Andar: {
      [BEAD]: andar.bead.latest,
      [BIG]: andar.big.latest,
      [BIG_EYE]: andar.bigEye.latest,
      [SMALL]: andar.small.latest,
      [COCKROACH]: andar.cockroach.latest,
    },
  };
}

/**
 * Generates road previews for a specific game item.
 *
 * @param {Object} item - Game item to process.
 * @returns {Object} - Updated state object with road previews for the item.
 */
export function previewItem(item) {
  return getRoads(item); // Generate roads for the provided item
}
