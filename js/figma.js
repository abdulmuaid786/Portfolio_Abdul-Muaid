// Figma design showcase
const DEFAULT_FIGMA = [
  { id: "slot-1", label: "FIGMA DESIGN 01", title: "Aitemaad", tag: "Live Showcase", desc: "Responsive web design for Aitemaad, designed in Figma and deployed live on Netlify. Focuses on a clean layout, clear typography and reusable UI components across desktop and mobile.", url: "https://aitemaad.netlify.app/" },
  { id: "slot-2", label: "FIGMA DESIGN 02", title: "ClipWave YT", tag: "Live Showcase", desc: "Dark-themed web design concept for ClipWave YT, a YouTube clipping and content tool. Designed in Figma and deployed live on Netlify, with a focus on a simple, clear user flow.", url: "https://clipwaveyt.netlify.app/" }
];

let figmaData = DEFAULT_FIGMA.map(x => ({ ...x }));

function renderFigma() {
  const grid = document.getElementById("figma-grid");

  // Update hero quick-card descriptions
  const h1 = document.getElementById("hero-figma-1-desc");
  const h2 = document.getElementById("hero-figma-2-desc");
  if (h1) h1.textContent = figmaData[0].desc;
  if (h2) h2.textContent = figmaData[1].desc;

  const list = figmaData;
  grid.innerHTML = list.map(slot => {
    const filled = Boolean(slot.title);
    return `
      <article class="console-card rounded-xl overflow-hidden flex flex-col min-h-[250px]">
        <div class="blueprint-grid p-5 flex-1 flex flex-col justify-between">
          <div class="flex items-center justify-between gap-2">
            <span class="font-mono text-[10px] px-2 py-0.5 rounded border border-emerald-400/35 bg-emerald-400/10 text-emerald-300">${esc(slot.label)}</span>
            <span class="font-mono text-[10px] text-[#7c8b85]">${esc(slot.tag)}</span>
          </div>
          <div class="my-5">
            ${filled
              ? `<h3 class="text-lg font-bold text-white">${esc(slot.title)}</h3><p class="text-xs text-[#b5c3bd] mt-1.5 leading-relaxed">${esc(slot.desc)}</p>`
              : `<div class="border border-dashed border-white/20 rounded-lg p-5 text-center bg-[#040706]/60"><p class="font-mono text-[11px] text-[#d6dfd9]">DROP-ZONE READY // ADD LATER</p><p class="text-xs text-[#7c8b85] mt-1">${esc(slot.desc)}</p></div>`
            }
          </div>
          <div class="flex items-center justify-between gap-2 pt-3 border-t border-white/10">
              ${slot.url ? `<a href="${esc(slot.url)}" target="_blank" rel="noopener noreferrer" class="font-mono text-[11px] text-emerald-300 hover:underline">Open Live Site ↗</a>` : `<span class="font-mono text-[10px] text-[#5e6c66]">Awaiting link</span>`}
          </div>
        </div>
      </article>
    `;
  }).join("");

}

renderFigma();
