import { photos } from "./projects";

// Service images are BVP site photographs from related project work.
export const services = [
  { id: "civil", name: "Civil Construction", note: "Foundations, masonry and structural work.", src: photos.lithop, alt: "Foundation and footing work on a BVP site" },
  { id: "interiors", name: "Commercial Interior Works", note: "Office fit-outs, from ceilings and partitions to joinery and finishes.", src: photos.wiproOpen, alt: "Commercial office interior with TV wall" },
  { id: "renovation", name: "Office Renovation & Modification", note: "Changes to existing offices, planned around how the space is used.", src: photos.wiproFinish, alt: "Renovated office room with marble-effect flooring" },
  { id: "electrical", name: "Electrical Works", note: "Power, lighting and ceiling services coordinated with the fit-out.", src: photos.mangaloreCeiling, alt: "Ceiling grid and services installation" },
  { id: "hvac", name: "HVAC & Plumbing", note: "Air and plumbing services installed alongside the interior works.", src: photos.restroomCeiling, alt: "Restroom ceiling with lighting and air diffusers" },
  { id: "facility", name: "Facility Maintenance", note: "Upkeep of working offices after handover.", src: photos.wipro, alt: "Office workstations on a maintained floor" },
  { id: "finishes", name: "Painting & Flooring", note: "Painting and flooring that complete the space.", src: photos.mangaloreFloor, alt: "Flooring work in a conference hall" },
  { id: "labour", name: "Labour Supply & Project Execution", note: "Site teams and coordination from mobilisation to handover.", src: photos.wiproTeam, alt: "BVP team working on site" },
];
