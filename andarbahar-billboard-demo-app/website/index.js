import m from "mithril";

import SvgRoadComponent from "./components/SvgRoadComponents";
import { BIG } from "./components/constants";
import { getPreviews } from "./components/roads";
import { plotBeadItems } from "./components/roads/beadRoad";
import { plotBigItems } from "./components/roads/bigRoad";
import { plotDerivedItems } from "./components/roads/derivedRoad";

const INIT_STATE = {
  roads: {
    bead: {
      items: [],
      rows: 6,
      columns: 30,
      count: 0,
    },
    big: {
      items: [],
      rows: 6,
      columns: 30,
      count: 0,
      firstEmptyColumn: 0,
      columnsMatrix: [],
    },
    bigEye: {
      items: [],
      rows: 6,
      columns: 20,
      count: 0,
      firstEmptyColumn: 0,
      columnsMatrix: [],
    },
    small: {
      items: [],
      rows: 6,
      columns: 20,
      count: 0,
      firstEmptyColumn: 0,
      columnsMatrix: [],
    },
    cockroach: {
      items: [],
      rows: 6,
      columns: 20,
      count: 0,
      firstEmptyColumn: 0,
      columnsMatrix: [],
    },
    results: [], // Array to store results ("Andar" or "Bahar")
  },
  counters: {
    andar: 0,
    bahar: 0,
  },
  trends: {
    andar: "",
    bahar: "",
  },
  betting: {
    tableId: "123",
    firstBet: {
      min: 100,
      max: 1000,
    },
    secondBet: {
      min: 200,
      max: 2000,
    },
  },
};

// Centralized state management
var state = INIT_STATE;

function regenerateRoads(result) {
  const { bead, big, bigEye, small, cockroach } = state.roads;

  // Update the roads with new data
  state.roads.bead = plotBeadItems(bead, result);
  state.roads.big = plotBigItems(big, result);

  state.roads.bigEye = plotDerivedItems({
    startFrom: [1, 1],
    skip: 0,
    columnsMatrix: state.roads.big.columnsMatrix,
    name: "bigEye",
  })(bigEye, result);

  state.roads.small = plotDerivedItems({
    startFrom: [1, 2],
    skip: 1,
    columnsMatrix: state.roads.big.columnsMatrix,
    name: "small",
  })(small, result);

  state.roads.cockroach = plotDerivedItems({
    startFrom: [1, 3],
    skip: 2,
    columnsMatrix: state.roads.big.columnsMatrix,
    name: "cockroach",
  })(cockroach, result);

  // Add the result to the results array
  state.roads.results.push(result);
  console.log("Updated roads:", state.roads);
  state.counters.andar = state.roads.results.filter(
    (item) => item.WinningHand === "Andar"
  ).length;
  state.counters.bahar = state.roads.results.filter(
    (item) => item.WinningHand === "Bahar"
  ).length;
  state.trends.andar = (
    (100 * state.counters.andar) /
    state.roads.results.length
  ).toFixed(2);
  state.trends.bahar = (
    (100 * state.counters.bahar) /
    state.roads.results.length
  ).toFixed(2);
  m.redraw(); // Trigger a redraw of the Mithril component
}

const MyApp = {
  oncreate: () => {
    console.log("App created");

    const app = document.getElementById("app");

    window.addEventListener("keydown", handleKeyDown);

    var lastKey = 13;
    function handleKeyDown(event) {
      switch (event.keyCode) {
        case 13: // Enter key
          switch (lastKey) {
            case 49: // 1 key
            case 97: // NumPad 1
              console.log("Andar Wins");
              showAndarWin();
              break;
            case 50: // 2 key
            case 98: // NumPad 2
              console.log("Bahar Wins");
              showBaharWin();
              break;
            case 8: // Backspace key
            case 46: // Delete key
              //remove last element from results
              switch (state.roads.results.length) {
                case 0:
                  console.log("No last win to clear");
                  break;
                case 1:
                  clearRoads();
                  break;
                default:
                  // Remove the last element from the results array
                  const lastResult = state.roads.results.pop();
                  const saveResults = [...state.roads.results];
                  clearRoads();
                  saveResults.forEach((result) => regenerateRoads(result));
              }

              break;
            case 189: // Minus key
            case 109: // NumPad Minus
              console.log("Clear Roads");
              clearRoads();
              break;
            default:
              break;
          }
          lastKey = event.keyCode;
          break;
        case 49: // 1 key
        case 97: // NumPad 1
          lastKey = event.keyCode;
          break;
        case 50: // 2 key
        case 98: // NumPad 2
          lastKey = event.keyCode;
          break;
        case 189: // Minus key
        case 109: // NumPad Minus
          lastKey = event.keyCode;
          break;
        case 8: // Backspace key
        case 46: // Delete key
          lastKey = event.keyCode;
          break;

        default:
          break;
      }
    }
    function clearRoads() {
      state.roads.bead = {
        items: [],
        rows: 6,
        columns: 30,
        count: 0,
      };
      state.roads.big = {
        items: [],
        rows: 6,
        columns: 30,
        count: 0,
      };
      state.roads.bigEye = {
        items: [],
        rows: 6,
        columns: 20,
        count: 0,
      };
      state.roads.small = {
        items: [],
        rows: 6,
        columns: 20,
        count: 0,
      };
      state.roads.cockroach = {
        items: [],
        rows: 6,
        columns: 20,
        count: 0,
      };
      state.roads.results = [];
      state.counters.andar = 0;
      state.counters.bahar = 0;
      state.trends.andar = "";
      state.trends.bahar = "";
      console.log("Updated roads on Clear Roads:", state.roads);
      m.redraw();
    }

    function showAndarLastWin() {
      const andarLastWinElement = document.querySelector(".last-win-andar");
      const baharLastWinElement = document.querySelector(".last-win-bahar");
      baharLastWinElement.classList.remove("visible");
      andarLastWinElement.classList.add("visible");
    }

    function showBaharLastWin() {
      const andarLastWinElement = document.querySelector(".last-win-andar");
      const baharLastWinElement = document.querySelector(".last-win-bahar");
      andarLastWinElement.classList.remove("visible");
      baharLastWinElement.classList.add("visible");
    }

    // Show the andar-win element for 2 seconds
    function showAndarWin() {
      const andarWinElement = document.querySelector(".andar-wins");
      andarWinElement.classList.add("visible");
      setTimeout(() => {
        andarWinElement.classList.remove("visible");
        const roundId = state.roads.results.length + 1;
        regenerateRoads({
          roundId: roundId,
          WinningHand: "Andar",
        });
        showAndarLastWin();
      }, 2000);
    }

    //Show the bahar-win element for 2 seconds
    function showBaharWin() {
      const baharWinElement = document.querySelector(".bahar-wins");
      baharWinElement.classList.add("visible");
      setTimeout(() => {
        baharWinElement.classList.remove("visible");
        const roundId = state.roads.results.length + 1;
        regenerateRoads({
          roundId: roundId,
          WinningHand: "Bahar",
        });
        showBaharLastWin();
      }, 2000);
    }

    function getScaleRatio() {
      const { innerWidth, innerHeight } = window;
      const r = Math.min(innerWidth / 1920, innerHeight / 1080);
      window.scaleRatio = r;
      return r;
    }

    function scaleUI() {
      const ratio = getScaleRatio();
      app.style.transform = `scale(${ratio})`;
    }

    function setupResponsive() {
      var timeout;
      window.addEventListener(
        "resize",
        function () {
          if (timeout) {
            window.cancelAnimationFrame(timeout);
          }

          timeout = window.requestAnimationFrame(scaleUI);
        },
        false
      );

      scaleUI();
    }
    setupResponsive();
    const styleTag = document.createElement("style");
    styleTag.innerHTML = `
        @import url('https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Oswald:wght@200..700&display=swap');

        * {
            box-sizing: border-box;
            list-style: none;
            font-family: 'Roboto', sans-serif;
            font-weight: 700;
            font-size: 13px;

        }
        html,body,#app,#root{
            width:100%;
            height:100%;
            margin:0;
        }
        body {
            position:relative;
            display:flex;
            align-items:center;
            justify-content:center;
        }

        #app{
            width:1920px;
            height:1080px;
            flex:none;
            flex-shrink:0;
            transform-origin:center;
            overflow:hidden;
        }

        #root{
            background:transparent;
        }

    `;
    document.head.appendChild(styleTag);
  },
  view: function () {
    return m("div", { class: "background-container" }, [
      m("div", { class: "golden-border-container" }, [
        m("div", { class: "game-title" }),
        m("div", { class: "logo-right" }),
        m("div", { class: "logo-left" }),
        m("div", { class: "betting-box" }, [
          m("div", { class: "table-id" }, state.betting.tableId),
          m("div", { class: "firstbet-min" }, state.betting.firstBet.min),
          m("div", { class: "firstbet-max" }, state.betting.firstBet.max),
          m("div", { class: "secondbet-min" }, state.betting.secondBet.min),
          m("div", { class: "secondbet-max" }, state.betting.secondBet.max),
        ]),
        m("div", { class: "trend-box" }, [
          m(
            "div",
            { class: "andar-trend" },
            state.trends.andar ? state.trends.andar + "%" : ""
          ),
          m(
            "div",
            { class: "bahar-trend" },
            state.trends.bahar ? state.trends.bahar + "%" : ""
          ),
        ]),
        m("div", { class: "lastgame-box" }),
        m("div", { class: "game-count-box" }, [
          m("div", { class: "andar-count" }, state.counters.andar),
          m("div", { class: "bahar-count" }, state.counters.bahar),
        ]),
        m("div", { class: "legend-box" }),
        m("div", { class: "andar-wins" }),
        m("div", { class: "bahar-wins" }),
        m("div", { class: "last-win-andar" }),
        m("div", { class: "last-win-bahar" }),
        m("div", { class: "big-road" }, [
          m(SvgRoadComponent, {
            role: BIG,
            road: state.roads.big,
            columns: 30,
            rows: 6,
            minColumns: 30,
            gridCellSpan: 1,
            withBackground: false,
            previews: getPreviews(state.roads),
            PreviewContext: {},
            gameId: "game-123",
          }),
        ]),
        m("div", { class: "big-eye-road" }, [
          m(SvgRoadComponent, {
            role: "bigEye",
            road: state.roads.bigEye,
            columns: 20,
            rows: 6,
            minColumns: 20,
            gridCellSpan: 1,
            withBackground: false,
            previews: getPreviews(state.roads),
            PreviewContext: {},
            gameId: "game-123",
          }),
        ]),
        m("div", { class: "small-road" }, [
          m(SvgRoadComponent, {
            role: "small",
            road: state.roads.small,
            columns: 20,
            rows: 6,
            minColumns: 20,
            gridCellSpan: 1,
            withBackground: false,
            previews: getPreviews(state.roads),
            PreviewContext: {},
            gameId: "game-123",
          }),
        ]),
        m("div", { class: "cockroach-road" }, [
          m(SvgRoadComponent, {
            role: "cockroach",
            road: state.roads.cockroach,
            columns: 20,
            rows: 6,
            minColumns: 20,
            gridCellSpan: 1,
            withBackground: false,
            previews: getPreviews(state.roads),
            PreviewContext: {},
            gameId: "game-123",
          }),
        ]),
      ]),
    ]);
  },
};
m.mount(document.getElementById("root"), MyApp);
