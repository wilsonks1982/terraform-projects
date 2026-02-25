import m from "mithril";
import { getColor } from "./utils";

const Ring = {
  view: ({ attrs }) => {
    const {
      coordinates: [y, x],
      WinningHand,
      isBankerPair,
      isPlayerPair,
      isNaturalHand,
      tieCount,
      style,
      className,
      gameId,
      textColor = "#FFF",
    } = attrs;

    return m(
      "svg",
      {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 24 24",
        width: "1",
        height: "1",
        x,
        y,
        style,
        class: className,
      },
      [
        m("rect", {
          x: 1,
          y: 1,
          fill: "rgba(255, 255, 255, 0.9)",
          width: 23,
          height: 23,
        }),
        isNaturalHand &&
          m("circle", {
            cx: "12",
            cy: "12",
            r: "5",
            fill: "#ffd400",
          }),
        m("circle", {
          cx: "12",
          cy: "12",
          r: "7",
          fill: "rgba(255, 255, 255, 0.0)",
          stroke: getColor(gameId, WinningHand),
          style: "stroke-width: 3;",
        }),
        tieCount &&
          m("rect", {
            x: "2",
            y: "10.5",
            width: "20",
            height: "3",
            transform: "translate(-5 12) rotate(-45)",
            fill: getColor(gameId, "Tie"),
          }),
        isBankerPair &&
          m("circle", {
            cx: "5.5",
            cy: "7.5",
            r: "3",
            fill: getColor(gameId, "Andar"),
            strokeWidth: "1.5",
            stroke: "#fff",
          }),
        isPlayerPair &&
          m("circle", {
            cx: "17.5",
            cy: "16.5",
            r: "3",
            fill: getColor(gameId, "Bahar"),
            strokeWidth: "1.5",
            stroke: "#fff",
          }),
        m(
          "text",
          {
            x: "50%",
            y: "50%",
            textAnchor: "middle",
            dominantBaseline: "central",
            fontSize: "12",
          },
          tieCount > 1 ? tieCount : ""
        ),
      ]
    );
  },
};

export default Ring;
