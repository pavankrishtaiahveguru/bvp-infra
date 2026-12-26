import { img } from "@/lib/utils";
import { projectImages } from "./project-images";

const PG = "Phoenix Group";

// Every photo below is an actual file from public/images/BVP_projects,
// matched to its own project folder. Descriptors come from the file names.
export const photos = {
  avanceRender: img(`${PG}/Phoenix aVance 3D Design and Site Work/Phoenix_aVance_3D_Design_and_Site_Work_Architectural_3D_Exterior_Render_01.webp`),
  avanceLandscape: img(`${PG}/Phoenix aVance 3D Design and Site Work/Phoenix_aVance_3D_Design_and_Site_Work_Landscape_and_Entrance_Render_02.webp`),
  avanceBoardroom: img(`${PG}/Phoenix aVance/Phoenix_aVance_Office_Interior_Completed_View_01.webp`),
  avanceGlass: img(`${PG}/Phoenix aVance/Phoenix_aVance_Workspace_Interior_Finishing_02.webp`),
  ivyWood: img(`${PG}/Phoenix IVY/Phoenix_IVY_Office_Interior_Woodwork_02.webp`),
  equinox: img(`${PG}/Phoenix Equinox/Phoenix_Equinox_Office_Interior_Site_View_01.webp`),
  equinoxTeam: img(`${PG}/Phoenix Equinox/Phoenix_Equinox_Office_Interior_Completion_13.webp`),
  restroom: img(`${PG}/Phoenix GF Restroom Renovation/Phoenix_GF_Restroom_Renovation_Washroom_Fixture_Installation_02.webp`),
  restroomCeiling: img(`${PG}/Phoenix GF Restroom Renovation/Phoenix_GF_Restroom_Renovation_Restroom_Ceiling_and_Lighting_05.webp`),
  halcyon: img(`${PG}/Phoenix Halcyon/Phoenix_Halcyon_Building_Interior_Construction_01.webp`),
  lithop: img(`${PG}/Phoenix Lithop/Phoenix_Lithop_Construction_Execution_View_03.webp`),
  lithopDrawing: img(`${PG}/Phoenix Lithop/Phoenix_Lithop_Site_Construction_Progress_01.webp`),
  cr7: img("Infosys/Infosys CR7 TV Wall Unit/Infosys_CR7_TV_Wall_Unit_CR7_TV_Wall_Installation_01.webp"),
  bbsr: img("Infosys/Infosys BBSR MC Hall/Infosys_BBSR_MC_Hall_Conference_Hall_Interior_01.webp"),
  mangalore: img("Infosys/Infosys Mangalore VC Hall/Infosys_Mangalore_VC_Hall_Finished_VC_Hall_Interior_06.webp"),
  mangaloreCeiling: img("Infosys/Infosys Mangalore VC Hall/Infosys_Mangalore_VC_Hall_VC_Hall_Ceiling_Work_03.webp"),
  mangaloreFloor: img("Infosys/Infosys Mangalore VC Hall/Infosys_Mangalore_VC_Hall_Conference_Hall_Flooring_Work_04.webp"),
  wipro: img("Wipro/Wipro GNDC SOC/Wipro_GNDC_SOC_Workstation_Installation_10.webp"),
  wiproOpen: img("Wipro/Wipro GNDC SOC/Wipro_GNDC_SOC_Open_Office_Interior_09.webp"),
  wiproFinish: img("Wipro/Wipro GNDC SOC/Wipro_GNDC_SOC_Interior_Finishing_Progress_11.webp"),
  wiproTeam: img("Wipro/Wipro GNDC SOC/Wipro_GNDC_SOC_Construction_Team_At_Site_06.webp"),
};

export const projects = [
  { name: "Phoenix aVance", client: "Phoenix Group", scope: "Office interior", src: photos.avanceBoardroom, alt: "Completed boardroom with glazed garden wall at Phoenix aVance" },
  { name: "Phoenix Equinox", client: "Phoenix Group", scope: "Office interior fit-out", src: photos.equinox, alt: "Office interior at Phoenix Equinox" },
  { name: "Phoenix IVY", client: "Phoenix Group", scope: "Office interior & woodwork", src: photos.ivyWood, alt: "Timber ceiling and glazing at Phoenix IVY" },
  { name: "Phoenix GF Restroom Renovation", client: "Phoenix Group", scope: "Restroom renovation", src: photos.restroom, alt: "Washroom fixture installation at Phoenix ground floor restroom" },
  { name: "Phoenix Halcyon", client: "Phoenix Group", scope: "Interior construction", src: photos.halcyon, alt: "Block wall construction at Phoenix Halcyon" },
  { name: "Phoenix Lithop", client: "Phoenix Group", scope: "Construction execution", src: photos.lithop, alt: "Foundation work at Phoenix Lithop" },
  { name: "Infosys CR7 TV Wall Unit", client: "Infosys", scope: "TV wall installation", src: photos.cr7, alt: "TV wall unit installation at Infosys CR7" },
  { name: "Infosys BBSR MC Hall", client: "Infosys", scope: "Conference hall interior", src: photos.bbsr, alt: "Conference hall fit-out underway at Infosys BBSR" },
  { name: "Infosys Mangalore VC Hall", client: "Infosys", scope: "Video conference hall", src: photos.mangalore, alt: "Video conference hall works at Infosys Mangalore" },
  { name: "Wipro GNDC SOC", client: "Wipro", scope: "SOC office interior", src: photos.wipro, alt: "Workstation installation at Wipro GNDC SOC" },
];

// ---------------------------------------------------------------------------
// Stages. Every photograph is labelled so completed work, site progress and
// design renders are never mixed up. Inferred from file names (see project-images.js).
// ---------------------------------------------------------------------------
export const STAGES = {
  completed: { label: "Completed work", note: "File name describes a completed or finished space." },
  progress: { label: "Site progress", note: "Work under way on site: installation, construction or fit-out." },
  render: { label: "Design render", note: "A 3D render or design visual, not a photograph of built work." },
  photo: { label: "Project photograph", note: "A project photograph; the stage is not stated in the file name." },
};

const byFolder = (folder) => projectImages[folder] ?? [];
const stageBySrc = Object.fromEntries(Object.values(projectImages).flat().map((i) => [i.src, i.stage]));
export const stageOfSrc = (src) => stageBySrc[src] ?? "photo";

// Folder-level portfolio used by /projects. Names, clients and scopes reuse the
// wording already approved for the homepage gallery; nothing else is claimed.
const entry = (slug, folder, name, client, scope, category) => ({
  slug, name, client, scope, category, folder,
  images: byFolder(folder).map((i) => ({ ...i, alt: `${name}: ${i.label}${i.stage === "render" ? " (design render)" : ""}` })),
});

export const portfolio = [
  entry("phoenix-avance", "Phoenix Group/Phoenix aVance", "Phoenix aVance", "Phoenix Group", "Office interior", "Office interiors"),
  entry("phoenix-avance-3d", "Phoenix Group/Phoenix aVance 3D Design and Site Work", "Phoenix aVance 3D Design and Site Work", "Phoenix Group", "3D design and site work", "Design and site work"),
  entry("phoenix-equinox", "Phoenix Group/Phoenix Equinox", "Phoenix Equinox", "Phoenix Group", "Office interior fit-out", "Office interiors"),
  entry("phoenix-ivy", "Phoenix Group/Phoenix IVY", "Phoenix IVY", "Phoenix Group", "Office interior and woodwork", "Office interiors"),
  entry("phoenix-gf-restroom", "Phoenix Group/Phoenix GF Restroom Renovation", "Phoenix GF Restroom Renovation", "Phoenix Group", "Restroom renovation", "Renovation"),
  entry("phoenix-halcyon", "Phoenix Group/Phoenix Halcyon", "Phoenix Halcyon", "Phoenix Group", "Interior construction", "Construction and site work"),
  entry("phoenix-lithop", "Phoenix Group/Phoenix Lithop", "Phoenix Lithop", "Phoenix Group", "Construction execution", "Construction and site work"),
  entry("infosys-bbsr-mc-hall", "Infosys/Infosys BBSR MC Hall", "Infosys BBSR MC Hall", "Infosys", "Conference hall interior", "Conference halls"),
  entry("infosys-cr7-tv-wall", "Infosys/Infosys CR7 TV Wall Unit", "Infosys CR7 TV Wall Unit", "Infosys", "TV wall installation", "Interior fit-out"),
  entry("infosys-mangalore-vc-hall", "Infosys/Infosys Mangalore VC Hall", "Infosys Mangalore VC Hall", "Infosys", "Video conference hall", "Conference halls"),
  entry("wipro-gndc-soc", "Wipro/Wipro GNDC SOC", "Wipro GNDC SOC", "Wipro", "SOC office interior", "Office interiors"),
];

const rank = { completed: 0, photo: 1, progress: 2, render: 3 };
export const coverOf = (p) => [...p.images].sort((a, b) => rank[a.stage] - rank[b.stage] || b.w - a.w)[0];

export const categories = [...new Set(portfolio.map((p) => p.category))];
export const portfolioClients = ["Phoenix Group", "Infosys", "Wipro"];
export const photoCount = portfolio.reduce((n, p) => n + p.images.length, 0);
