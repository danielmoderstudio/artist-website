// Add portfolio pieces here. `projects` accepts one or more project keys.
// Set `wide: true` to let an image span both columns on larger screens.
const portfolioImages = [
  { alt: "Baseball cups", projects: ["fiber"], wide: true, src: "https://images.prismic.io/danielmoderart/2YrGiOecyu6fRHXA_baseball-2.jpeg?auto=format,compress" },
  { alt: "Baseball tea set", projects: ["fiber"], wide: true, src: "https://images.prismic.io/danielmoderart/MDhmA6TtPAsp0mgk_baseball-3.jpeg?auto=format,compress" },
  { alt: "Bottle spectrum", projects: ["ceramic"], wide: true, src: "https://images.prismic.io/danielmoderart/sdq20IIEYexKXQtW_bottle_spectrum.jpg?auto=format,compress" },
  { alt: "Cast bottles", projects: ["ceramic"], src: "https://images.prismic.io/danielmoderart/k9LJ-GWK3FGiI9e-_Bottles.jpg?auto=format,compress" },
  { alt: "Bottle circle", projects: ["ceramic"], src: "https://images.prismic.io/danielmoderart/nDdlLWCujHBu1WQI_bottle_cirlce.jpg?auto=format,compress" },
  { alt: "Balloon stitched", projects: ["fiber",], src: "https://images.prismic.io/danielmoderart/4Ssg4vXeRzL6oO-f_balloon_hole.jpg?auto=format,compress" },
  { alt: "Baseball stitched vase", projects: ["fiber"], src: "https://images.prismic.io/danielmoderart/olNgTp58TGWDHPam_baseball-stitched-pot.jpeg?auto=format,compress" },
  { alt: "Wallpaper mugs", projects: ["ceramic"], wide: true, src: "https://images.prismic.io/danielmoderart/uFK8mDePfIZs2TYK_Mugs.jpg?auto=format,compress" },
  { alt: "Cow head", projects: ["ceramic"], src: "https://images.prismic.io/danielmoderart/QntXeKS_XeI9_-9C_Cow.jpg?auto=format,compress" },
  { alt: "Balloon light", projects: ["ceramic"], src: "https://images.prismic.io/danielmoderart/tSOYmpark-nioZD7_Balloon-light.jpg?auto=format,compress" },
  { alt: "Balloons in tree", projects: ["ceramic"], wide: true, src: "https://images.prismic.io/danielmoderart/JHT15YjNtilcRTSB_Balloons.jpg?auto=format,compress" },
  { alt: "Crochet vase", projects: ["fiber"], src: "https://images.prismic.io/danielmoderart/zMs0r3vIxmt4hSa2_crochet.jpeg?auto=format,compress" },
  { alt: "Crochet circle vase", projects: ["fiber"], src: "https://images.prismic.io/danielmoderart/sLW_GQt-49k632Pm_crochet-green.jpeg?auto=format,compress" },
  { alt: "Macrame patina vase", projects: ["fiber"], src: "https://images.prismic.io/danielmoderart/dT80zzaw6z3BG35G_macrame-copper-patina.jpeg?auto=format,compress" },
  { alt: "Metal macrame vase", projects: ["alternative", "ceramic"], src: "https://images.prismic.io/danielmoderart/sUTJ4EszsxIl7GVG_metal_macrame.jpg?auto=format,compress" },
  { alt: "Crochet pit fire", projects: ["alternative", "ceramic"], src: "https://images.prismic.io/danielmoderart/dl_uXcyBgsi7G44C_ribcage.jpg?auto=format,compress" },
  { alt: "Metal crochet pit fire", projects: ["alternative", "ceramic"], src: "https://images.prismic.io/danielmoderart/bDbxzzgjXBFqY8EE_metal_crochet.jpg?auto=format,compress" },
  { alt: "Copper mesh raku", projects: ["alternative", "ceramic"], src: "https://images.prismic.io/danielmoderart/A5yFyC3FgqLtlCT__copper-raku-green.jpg?auto=format,compress" },
  { alt: "City Rhythm", projects: ["drawing"], src: "https://images.prismic.io/danielmoderart/1MxBwKKQFDU8Kg7q_people.jpg?auto=format,compress" },
  { alt: "Self portrait", projects: ["drawing"], src: "https://images.prismic.io/danielmoderart/QH8rjjSegFuxYSFX_painting-self-portrait.jpg?auto=format,compress" },
  { alt: "Seams", projects: ["drawing"], src: "https://images.prismic.io/danielmoderart/QuSlqVsHX-zcfkaH_drawing-baseball.jpg?auto=format,compress" },
  { alt: "Collis", projects: ["drawing"], src: "https://images.prismic.io/danielmoderart/QGjm4JZZQpCt8-O4_collis-drawing.jpg?auto=format,compress" },
  { alt: "House at Mink Brook", projects: ["drawing"], src: "https://images.prismic.io/danielmoderart/rcqh7lE5YfMabve1_drawing-house.jpg?auto=format,compress" },
  { alt: "Circles", projects: ["drawing"], src: "https://images.prismic.io/danielmoderart/VzMtEUy0f3VS_wZu_painting-circles.jpeg?auto=format,compress", wide: true },

];

const projectDetails = {
  ceramic: {
    name: "Ceramics",
    description: "A selection of ceramic works, including sculptural vessels, bottles, mugs, and other forms."
  },
  fiber: {
    name: "Fiber & Clay",
    description: "Clay pieces that explore fiber-inspired forms and details, including crochet, macramé, and stitched surfaces."
  },
  alternative: {
    name: "Alternative-Fired Ceramics",
    description: "Despite knowing exactly how these pieces came to be, I still see each of them as a little magic trick. A significant amount of original research went into developing the techniques used in these pieces; I am grateful to Ken Turner, Vicente Garcia, and Marcia Selsor for passing on their own knowledge, on which mine is based."
  },
  drawing: {
    name: "Drawing & Painting",
    description: "My formal art education up through undergrad focused on drawing and painting. Though I am not actively working in these media, I often find myself returning to the ideas I began exploring in this work."
  }
};

const selectedProject = new URLSearchParams(window.location.search).get("project");
const project = projectDetails[selectedProject];
const gallery = document.querySelector("#portfolio-gallery");

if (project) {
  document.querySelector("h1").textContent = project.name;
  document.querySelector("#project-description-copy").textContent = project.description;
  document.querySelector("#project-description").hidden = false;
}

const visibleImages = project
  ? portfolioImages.filter((image) => image.projects.includes(selectedProject))
  : portfolioImages;

gallery.innerHTML = visibleImages.map((image) => {
  const tags = image.projects.join(" ");
  const widthClass = image.wide ? "md:col-span-2" : "";
  const galleryGroup = project ? `project-${selectedProject}` : "portfolio-all";
  return `
    <div class="p-1 ${widthClass}">
      <div class="overflow-hidden h-full w-full">
        <a href="${image.src}" data-fancybox="${galleryGroup}">
          <img data-projects="${tags}" alt="${image.alt}"
            class="block h-full w-full object-cover object-center opacity-0 animate-fade-in transition duration-500 transform scale-100 hover:scale-110"
            src="${image.src}" />
        </a>
      </div>
    </div>`;
}).join("");

Fancybox.bind("[data-fancybox]", {});
