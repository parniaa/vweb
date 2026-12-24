// Light lab: colours are the app's own scene colours (LightScene.swift).
{
  const scenes = {
    day: ["#fffaf0", "Day, 5600 K. Clear daylight. The strictest check for foundation and blending."],
    office: ["#ffedd6", "Office, 4000 K. Neutral indoor light, close to most workplaces."],
    candle: ["#ffab6e", "Candle, 1900 K. Very warm. Reds deepen and pale shimmer turns gold."],
    golden: ["#ffd6a1", "Golden, 3200 K. The glow of late afternoon, kind to bronzer."],
    party: ["#ffc7d6", "Party, pink. A soft pink light for nights out."],
    evening: ["#ffc496", "Evening, 2700 K. Warm lamps at home or in a restaurant."],
  };
  const lab = document.getElementById("light"), say = document.getElementById("say"), chip = document.getElementById("chip");
  const set = (name) => { lab.style.setProperty("--glow", scenes[name][0]); say.textContent = scenes[name][1]; chip.textContent = name[0].toUpperCase() + name.slice(1); };
  for (const r of lab.querySelectorAll("input[type=radio]")) {
    r.addEventListener("change", () => set(r.value));
    if (r.checked) set(r.value);
  }
  const amount = document.getElementById("strength");
  const strength = () => lab.style.setProperty("--tint", amount.value / 100);
  amount.addEventListener("input", strength); strength();
}

// Magnifier demo: points are measured on face-1200.jpg, as fractions.
{
  const spots = { Eyes: [0.325, 0.335], Brows: [0.29, 0.21], Lips: [0.543, 0.676] };
  const face = document.getElementById("face"), loupe = document.getElementById("loupe");
  const image = face.querySelector("img");
  let spot = "Eyes", zoom = 3;
  const draw = () => {
    const [x, y] = spots[spot], w = face.clientWidth, h = face.clientHeight, r = loupe.clientWidth / 2;
    loupe.style.left = x * 100 + "%"; loupe.style.top = y * 100 + "%";
    loupe.style.backgroundImage = `url("${image.currentSrc}")`;
    loupe.style.backgroundSize = `${w * zoom}px ${h * zoom}px`;
    loupe.style.backgroundPosition = `${r - x * w * zoom}px ${r - y * h * zoom}px`;
  };
  document.getElementById("mag").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.spot) spot = b.dataset.spot; else zoom = +b.dataset.zoom;
    for (const o of b.parentElement.querySelectorAll("button")) o.setAttribute("aria-pressed", o === b);
    draw();
  });
  image.addEventListener("load", draw);
  const resize = new ResizeObserver(draw); resize.observe(face);
}
