// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:opening
  motionKit.scene("opening", () => {
    const section = document.getElementById("opening");
    const view = section.querySelector(".op__view");
    const photo = section.querySelector(".op__photo");
    const still = section.querySelector(".op__still");
    const two = section.querySelector(".op__two");
    if (!view || !photo || !still || !two) throw new Error("opening: a node of the scene is missing");
    const ease = p => p < 0.5 ? 4 * p * p * p : 1 - 4 * (1 - p) ** 3;
    let last;
    motionKit.track(two, "top bottom", "bottom top", progress => {
      if (progress === last && (progress === 0 || progress === 1)) return;
      last = progress;
      const v = view.getBoundingClientRect(), box = still.getBoundingClientRect();
      const e = ease(Math.min(1, Math.max(0, 1 - two.getBoundingClientRect().top / innerHeight)));
      const radius = (parseFloat(getComputedStyle(still).borderTopLeftRadius) || 0) * e;
      const top = Math.max(0, (box.top - v.top) * e), bottom = Math.max(0, (v.bottom - box.bottom) * e);
      const left = Math.max(0, (box.left - v.left) * e), right = Math.max(0, (v.right - box.right) * e);
      motionKit.set(view, { "clip-path": `inset(${top}px ${right}px ${bottom}px ${left}px round ${radius}px)` });
    });
    motionKit.measure(() => {
      const box = still.getBoundingClientRect(), wall = two.getBoundingClientRect();
      const centre = box.top - wall.top + box.height / 2;
      const hills = photo.offsetTop + photo.offsetHeight * 0.44;
      const room = innerHeight * 0.3;
      motionKit.set(section, { "--opening-lift": `${Math.min(room, Math.max(-room, centre - hills))}px` });
    });
  });

  // scene-script:route
  motionKit.scene("route", () => {
    const make = (tag, attrs, ...children) => { const el = tag.startsWith('svg:') ? document.createElementNS('http://www.w3.org/2000/svg', tag.slice(4)) : document.createElement(tag); for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v); el.append(...children); return el; };
    document.querySelectorAll("#route .rt__stops > .rt__stop").forEach((parent, i) => parent.append(make("div", { class: "rt__lock", "aria-hidden": "true" }, ...Array.from({ length: 8 }, (_, j) => make("span", {})))));
    const line = document.querySelector("#route .rt__line");
    const marker = line.querySelector(".rt__marker");
    const stops = [...document.querySelectorAll("#route .rt__stop")];
    motionKit.measure(() => {
      const wide = matchMedia("(min-width: 861px)").matches;
      const length = wide ? line.clientWidth : line.clientHeight;
      const size = wide ? marker.offsetWidth : marker.offsetHeight;
      const travel = length - size;
      const vars = { "--route-from": `${-travel}px` };
      stops.forEach((stop, i) => {
        const spot = wide ? stop.offsetLeft + stop.offsetWidth / 2 - size / 2 : stop.offsetTop + 6;
        const at = Math.min(travel, Math.max(0, spot));
        vars[`--route-at-${i}`] = `${at - travel}px`;
        vars[`--route-done-${i}`] = (at + size) / length;
      });
      motionKit.set(line, vars);
    });
  });

  // scene-script:journeys
  motionKit.scene("journeys", () => {
    const table = document.querySelector("#journeys .jr__table");
    const tickets = [...table.querySelectorAll(".jr__ticket")];
    motionKit.measure(() => {
      const wide = matchMedia("(min-width: 861px)").matches;
      const pileX = table.clientWidth / 2, pileY = tickets[0].offsetTop + tickets[0].offsetHeight / 2;
      tickets.forEach((ticket, i) => {
        const x = wide ? pileX - (ticket.offsetLeft + ticket.offsetWidth / 2) : 0;
        const y = wide ? pileY - (ticket.offsetTop + ticket.offsetHeight / 2) : i ? tickets[i - 1].offsetTop - ticket.offsetTop : 0;
        motionKit.set(ticket, { "--journeys-from-x": `${x}px`, "--journeys-from-y": `${y}px` });
      });
    });
  });

  // scene-script:included
  motionKit.scene("included", () => {
    const main = document.querySelector("#included .in__main");
    const stub = document.querySelector("#included .in__stub");
    motionKit.measure(() => motionKit.set(stub, {
      "--included-stub-x": `${main.offsetLeft + main.offsetWidth - stub.offsetLeft}px`,
      "--included-stub-y": `${main.offsetTop + main.offsetHeight - stub.offsetTop}px`
    }));
  });

  // scene-script:private
  motionKit.scene("private", () => {
    const band = document.querySelector("#private .pv__band");
    const ribbon = document.querySelector("#private .pv__ribbon");
    motionKit.measure(() => motionKit.set(ribbon, { "--private-ribbon-y": `${band.offsetTop + band.offsetHeight / 2 - (ribbon.offsetTop + ribbon.offsetHeight / 2)}px` }));
  });
}
