import m from "mithril"; // Import Mithril
import { cx } from "@emotion/css"; // Import utility for combining class names
import { range } from "ramda"; // Import utility for creating ranges

import { fadeInClassName, pulseClassName } from "./style"; // Import animation styles
import { BEAD, BIG, BIG_EYE, SMALL, COCKROACH } from "./constants"; // Import constants

const importLazy = require("import-lazy"); // eslint-disable-next-line global-require
const anime = importLazy(() => require("animejs"))();

import CircleT from "./CircleT";
import Circle from "./Circle"; // Import Circle component
import Ring from "./Ring"; // Import Ring component
import Slash from "./Slash"; // Import Slash component
import Dot from "./Dot"; // Import Dot component

//Uses an itemMap constant to associate specific roles (e.g., BEAD, BIG, BIG_EYE)
// with respective components (Circle, Ring, Slash, etc.).
const itemMap = {
  [BEAD]: CircleT,
  [BIG]: CircleT,
  [BIG_EYE]: Ring,
  [SMALL]: Circle,
  [COCKROACH]: Slash,
};

function getXOffset({ fixedColumns, firstEmptyColumn, zoomed }) {
  console.log(fixedColumns, firstEmptyColumn, zoomed);
  if (!zoomed)
    return firstEmptyColumn < fixedColumns
      ? 0
      : fixedColumns - (firstEmptyColumn + 1);
  if (firstEmptyColumn < zoomed) return 0;
  return zoomed - firstEmptyColumn - 1;
}

// Mithril component
// This component renders a road map for a game, displaying items and their coordinates
// It uses SVG for rendering and supports various configurations
//1. Dynamic Configuration
//2. Item Mapping
//3. SVG Rendering
//4. Dynamic Item and Placeholder Placement
//5. Preview Rendering

const SvgRoadComponent = {
  view: ({ attrs }) => {
    const {
      role, // role for the type of road (e.g., BEAD, BIG),
      withBackground, // withBackground for background color,
      road: { rows, columns, items, firstEmptyColumn = 0 }, // road for the road data,
      columns: fixedColumns,
      rows: fixedRows,
      minColumns,
      previews,
      gridCellSpan,
      PreviewContext = {},
      gameId,
      zoomed = false,
    } = attrs;

    const previewPlayer = PreviewContext.preview || null;

    // Ensure fixedColumns and fixedRows have fallback values
    const adjustedColumns = fixedColumns || columns;
    const adjustedRows = fixedRows || rows;

    // Calculate the number of rows and columns
    const minColumnsCount = Math.max(minColumns, columns);
    const rowsCount = Math.max(adjustedRows, rows);
    const columnsCount = Math.max(adjustedColumns, minColumnsCount);

    // Adjust rows and columns to be multiples of gridCellSpan
    const adjustedRowsCount = rowsCount + (rowsCount % gridCellSpan);
    const adjustedColumnsCount = columnsCount + (columnsCount % gridCellSpan);

    const Item = itemMap[role]; // Get component for the role
    const ITEM_TEXT_COLOR = role === BIG ? "#FFF" : undefined; // Determine text color

    const xOffset = getXOffset({
      fixedColumns,
      columnsCount: adjustedColumnsCount,
      firstEmptyColumn,
      zoomed,
    });

    console.log("XOffset=", xOffset);

    // Generate placeholder coordinates
    const placeholdersCoordinates = (() => {
      const itemsPositions = items.map(
        ({ coordinates }) => coordinates[0] + coordinates[1] * adjustedRows
      );
      const coordinates = [];
      const nbColumns = Math.max(adjustedColumns, columns);
      let forPreviewExcluded = false;

      range(0, adjustedRows).forEach((_y) =>
        range(0, nbColumns).forEach((_x) => {
          const placeholderPosition = _y + _x * adjustedRows;

          if (itemsPositions.includes(placeholderPosition)) {
            return;
          }

          if (
            !forPreviewExcluded &&
            previewPlayer &&
            previews[previewPlayer][role]
          ) {
            const previewCoordinates =
              previews[previewPlayer][role].coordinates;

            if (
              placeholderPosition ===
              previewCoordinates[0] + previewCoordinates[1] * adjustedRows
            ) {
              forPreviewExcluded = true;
              return;
            }
          }

          coordinates.push([_y, _x]);
        })
      );
      return coordinates;
    })();

    // Return the Mithril component view
    return m(
      "svg",
      {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: `0 0 ${adjustedColumnsCount + xOffset} ${adjustedRowsCount}`,
        width: adjustedColumnsCount + xOffset,
        height: adjustedRowsCount,
      },
      m(
        "svg",
        {
          "data-zoom": true,
          viewBox: `0 0 ${adjustedColumnsCount} ${adjustedRowsCount}`,
          x: 0 + xOffset,
          y: 0,
          width: adjustedColumnsCount,
          height: adjustedRowsCount,
        },
        withBackground &&
          m("rect", {
            x: 0,
            y: 0,
            fill: "#121539",
            width: adjustedColumnsCount,
            height: adjustedRowsCount,
          }),
        placeholdersCoordinates.map(([y, x]) =>
          m(Dot, {
            key: `${y}-${x}`,
            coordinates: [y, x],
          })
        ),
        items.map((item) =>
          m(Item, {
            key: item.roundId,
            ...item,
            className: fadeInClassName,
            gameId: gameId,
            textColor: ITEM_TEXT_COLOR,
          })
        ),
        previewPlayer &&
          previews[previewPlayer][role] &&
          m(Item, {
            ...previews[previewPlayer][role],
            className: cx(fadeInClassName, pulseClassName),
            gameId: gameId,
          })
      )
    );
  },
};

export default SvgRoadComponent;
