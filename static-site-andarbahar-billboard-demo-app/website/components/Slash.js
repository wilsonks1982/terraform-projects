import m from "mithril";
import { getColor } from "./utils";

const Slash = {
  view: ({ attrs: { coordinates, WinningHand, style, className, gameId } }) => {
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
        style: style,
        class: className,
        "data-winner": WinningHand,
      },
      [
        m("rect", {
          x: 1,
          y: 1,
          fill: "rgba(255, 255, 255, 0.9)",
          width: 23,
          height: 23,
        }),
        m("rect", {
          x: "2",
          y: "10.5",
          width: "20",
          height: "3",
          transform: "translate(-5 12) rotate(-45)",
          fill: getColor(gameId, WinningHand),
        }),
      ]
    );
  },
};

export default Slash;
