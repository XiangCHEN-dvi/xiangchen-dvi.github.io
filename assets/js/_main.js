/* ==========================================================================
   Plotly integration script so that Markdown codeblocks will be rendered
   ========================================================================== */

async function renderPlotlyCharts(codeBlocks) {
  const [{ plotlyLightLayout }] = await Promise.all([
    import("./theme.js"),
    import("../plotly/plotly.min.js"),
  ]);

  await Promise.all(codeBlocks.map(async (codeBlock) => {
    const source = codeBlock.parentElement;
    const chart = document.createElement("div");
    try {
      const { data, layout = {} } = JSON.parse(codeBlock.textContent);
      source.after(chart);
      await window.Plotly.react(chart, data, {
        ...layout,
        template: { ...plotlyLightLayout, ...layout?.template },
      });
      source.classList.add("hidden");
    } catch (error) {
      chart.remove();
      console.error("Could not render Plotly chart", error);
    }
  }));
}

const plotlyBlocks = Array.from(document.querySelectorAll("pre > code.language-plotly"));
if (plotlyBlocks.length > 0) {
  renderPlotlyCharts(plotlyBlocks).catch((error) => {
    console.error("Could not load Plotly", error);
  });
}

/* ==========================================================================
   Actions that should occur when the page has been fully loaded
   ========================================================================== */

$(document).ready(function () {
  // SCSS SETTINGS - These should be the same as the settings in the relevant files 
  const scssLarge = 925;          // pixels, from /_sass/_themes.scss
  const scssMastheadHeight = 70;  // pixels, from /_sass/theme/_default_light.scss

  updateNav();

  // Recheck both the viewport and table after a resize or font load.
  const tableObserver = new ResizeObserver(entries => {
    for (const entry of entries) {
      const region = entry.target.closest(".table-scroll");
      const overflow = region.scrollWidth > region.clientWidth;
      region.classList.toggle("can-scroll", overflow);
      region.tabIndex = overflow ? 0 : -1;
    }
  });
  document.querySelectorAll(".table-scroll, .table-scroll table").forEach(el => tableObserver.observe(el));

  // Enable the sticky footer
  var bumpIt = function () {
    $("body").css("padding-bottom", "0");
    $("body").css("margin-bottom", $(".page__footer").outerHeight(true));
  }
  $(window).resize(function () {
    didResize = true;
  });
  setInterval(function () {
    if (didResize) {
      didResize = false;
      bumpIt();
    }}, 250);
  var didResize = false;
  bumpIt();

  // FitVids init
  fitvids();

  // Follow menu drop down
  $(".author__urls-wrapper button").on("click", function () {
    $(".author__urls").fadeToggle("fast", function () { });
    $(".author__urls-wrapper button").toggleClass("open");
  });

  // Clear mobile dropdown styles when crossing the sidebar breakpoint.
  matchMedia(`(min-width: ${scssLarge}px)`).addEventListener("change", () => {
    $(".author__urls").stop(true, true).css("display", "");
    $(".author__urls-wrapper button").removeClass("open");
  });

  // Init smooth scroll, this needs to be slightly more than then fixed masthead height
  $("a").smoothScroll({
    offset: -scssMastheadHeight,
    preventDefault: false,
  });

});
