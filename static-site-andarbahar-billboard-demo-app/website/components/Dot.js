import m from "mithril";
const Dot = {
  view: ({ attrs }) => {
    const [y, x] = attrs.coordinates;

    return m(
      "svg",
      {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 24 24",
        width: 1,
        height: 1,
        x: x,
        y: y,
      },
      // Uncomment the circle below to render a circle instead
      // m('circle', {
      //   opacity: 0.1,
      //   cx: 12,
      //   cy: 12,
      //   r: 2,
      //   fill: '#000',
      // }),
      m("rect", {
        x: 1,
        y: 1,
        fill: "rgba(255, 255, 255, 0.9)",
        width: 23,
        height: 23,
      })
    );
  },
};

export default Dot;
