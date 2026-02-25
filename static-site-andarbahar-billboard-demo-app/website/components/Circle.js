import m from "mithril";
import { getColor } from "./utils";

const Circle = {
  view: function (vnode) {
    const {
      coordinates,
      WinningHand,
      gameId,
      textColor = "#000",
    } = vnode.attrs;

    const [y, x] = coordinates;

    return m(
      "svg",
      {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 24 24",
        width: "1",
        height: "1",
        x: x,
        y: y,
      },
      [
        m("rect", {
          x: 1,
          y: 1,
          fill: "rgba(255, 255, 255, 0.9)",
          width: 23,
          height: 23,
        }),
        m("circle", {
          opacity: 1.0,
          cx: 12,
          cy: 12,
          r: 10,
          fill: getColor(gameId, WinningHand),
        }),
      ]
    );
  },
};

export default Circle;
