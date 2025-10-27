const asideContainer = document.querySelector(".aside-section")
const gallerySection = document.querySelector(".gallery-section")
const footerSection = document.querySelector(".footer-section")
const image1 =
  "https://plus.unsplash.com/premium_photo-1683910767532-3a25b821f7ae?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZnJlZSUyMGltYWdlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600"

const image2 =
  "https://plus.unsplash.com/premium_photo-1669357657874-34944fa0be68?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8ZnJlZSUyMGltYWdlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600"

const image3 =
  "https://images.unsplash.com/photo-1544894079-e81a9eb1da8b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGZyZWUlMjBpbWFnZXN8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600"

const image4 =
  "https://images.unsplash.com/photo-1586810724476-c294fb7ac01b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGZyZWUlMjBpbWFnZXN8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600"

const gallery = [
  { title: "Sunset Horizons", image: image1 },
  { title: "Urban Vibes", image: image2 },
  { title: "Nature's Palette", image: image3 },
  { title: "Frames of Memory", image: image4 },
  { title: "Ocean's Whisper", image: image2 },
  { title: "Monochrome Stories", image: image3 },
  { title: "Art in Focus", image: image4 },
  { title: "The Golden Hour", image: image2 },
  { title: "Dreamscapes", image: image3 },
  { title: "Everyday Magic", image: image4 },
  { title: "City Lights", image: image2 },
  { title: "Wilderness Wonders", image: image3 },
  { title: "Through the Lens", image: image1 },
  { title: "Textures & Patterns", image: image4 },
  { title: "Serenity Scenes", image: image3 },
  { title: "Colors of Life", image: image1 },
  { title: "Reflections & Shadows", image: image2 },
  { title: "Hidden Gems", image: image4 },
  { title: "Moments in Motion", image: image1 },
  { title: "Abstract Wonders", image: image2 },
]

declare global {
  interface Window {
    setVisibility: () => void
  }
}

type State = {
  asideMode: "hidden" | "shown"
}

const state: State = {
  asideMode: "hidden",
}

function renderAsideContainer() {
  if (!asideContainer) throw Error("Aside element not defined")
  const smallScreenSize = MediaSize("(max-width: 640px)")
  window.setVisibility = function setVisibility() {
    setState(
      "asideMode",
      state.asideMode === "hidden" ? "shown" : "hidden",
      renderAsideContainer
    )
  }
  const isVisible = state.asideMode === "hidden"

  const Aside = `
    <aside class="rounded relative">
      <button aria-label="toggle aside visibility" class="cursor-pointer flex sm:hidden w-full bg-white rounded px-4 py-2" onclick="setVisibility()" > Menu </button>
      <ul class="bg-white h-fit px-2 z-10 max-h-80 w-full sm:min-w-50 sm:max-w-md sm:max-h-full overflow-y-auto 
      ${smallScreenSize ? "absolute top-[calc(100%+2px)]" : ""} ${
    smallScreenSize && !isVisible ? "hidden" : "grid"
  } ">
        ${gallery.map((item) => AsideItem({ title: item.title })).join(" ")}
      </ul>
    </aside>
  `

  asideContainer.innerHTML = Aside
}

function renderGallerySection() {
  if (!gallerySection) throw Error("Gallery section element not defined")

  const Images = `
    <div class="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-1 gap-y-1 w-full">
    ${gallery
      .sort((a, b) => a.title.localeCompare(b.title))
      .map((item) => Image(item))
      .join(" ")}
    <div>
  `

  gallerySection.innerHTML = Images
}

function renderFooterSection() {
  if (!footerSection) throw Error("Footer element not defined")

  const footer = `
    © Copyright ${new Date().getFullYear()} Mr. Tindanzor Simon
  `

  footerSection.innerHTML = footer
}

function AsideItem({ title }: { title: string }) {
  return `
    <li>
      <a 
      href="#${title.split(" ").join("-")}"
      onclick="setVisibility()"
      class="py-2 flex hover:text-green-600"
      >${title}</a>
    </li>
  `
}

function Image({ title, image }: { title: string; image: string }) {
  return `
    <figure class="hover:drop-shadow relative bg-white group p-4 grid grid-rows-[1fr_auto] h-100 sm:max-h-70 cursor-pointer" id="${title
      .split(" ")
      .join("-")}">
      <img src="${image}" alt="${title}" class="rounded-md object-cover group-hover:scale-95 transtion transition-transform ease-in-out duration-150 size-full overflow-hidden" />
      <figcaption class="group-hover:text-green-600 ">${title}<figurecaption>
    </figure>
  `
}

function MediaSize(query: string) {
  return window.matchMedia(query).matches
}

renderGallerySection()
renderAsideContainer()
renderFooterSection()

function setState<T extends keyof State>(
  key: keyof State,
  value: State[T],
  render: () => void
) {
  state[`${key}`] = value

  render()
}

window.addEventListener("resize", renderAsideContainer)
