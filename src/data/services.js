import { photos } from "./projects";
import { bvp } from "./bvp-photos";

// Service images are BVP site photographs from related project work.
// `src`/`alt`/`position` are used on /services; `home` overrides them on the homepage.
export const services = [
  { id: "civil", name: "Civil Construction", note: "Foundations, masonry and structural work.", src: photos.lithop, alt: "Foundation and footing work on a BVP site", home: { ...bvp.retainingSlope, position: "center 70%" } },
  { id: "interiors", name: "Commercial Interior Works", note: "Office fit-outs, from ceilings and partitions to joinery and finishes.", ...bvp.boardroomRows, position: "65% center", home: { ...bvp.boardroomWall, position: "62% center" } },
  { id: "renovation", name: "Office Renovation & Modification", note: "Changes to existing offices, planned around how the space is used.", ...bvp.stairAtrium, position: "60% center", home: { ...bvp.stairHall, position: "center 50%" } },
  { id: "electrical", name: "Electrical Works", note: "Power, lighting and ceiling services coordinated with the fit-out.", src: photos.mangaloreCeiling, alt: "Ceiling grid and services installation", home: { ...bvp.hallCeiling, position: "center 20%" } },
  { id: "hvac", name: "HVAC & Plumbing", note: "Air and plumbing services installed alongside the interior works.", src: photos.restroomCeiling, alt: "Restroom ceiling with lighting and air diffusers" },
  { id: "facility", name: "Facility Maintenance", note: "Upkeep of working offices after handover.", src: photos.wipro, alt: "Office workstations on a maintained floor" },
  { id: "finishes", name: "Painting & Flooring", note: "Painting and flooring that complete the space.", src: photos.mangaloreFloor, alt: "Flooring work in a conference hall" },
  { id: "labour", name: "Labour Supply & Project Execution", note: "Site teams and coordination from mobilisation to handover.", src: photos.wiproTeam, alt: "BVP team working on site" },
];
