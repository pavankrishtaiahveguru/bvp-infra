# Image audit and WebP migration (2026-12-26)

## Summary

| Measure | Value |
|---|---|
| Original image files (public/ and src/app/) | 110 |
| Displayed or used by the site (after migration) | 104 |
| Not displayed but deliberately kept | 5 |
| Unused files identified and removed | 2 |
| Images converted to WebP | 91 |
| Image files now | 109 |
| Converted images, before and after | 64.80 MB to 10.93 MB (83.1% smaller) |
| All image files, before and after | 72.59 MB to 14.65 MB (57.94 MB saved, 79.8%) |

Delivered image bytes (Chrome, production build, all six routes, each scrolled and every image loaded):

| Viewport | Before | After |
|---|---|---|
| 390x844 | 2,015 KB | 1,894 KB |
| 820x1180 | 3,097 KB | 2,866 KB |
| 1440x900 | 3,458 KB | 3,199 KB |

Visitors download about 6 to 8% less, not 80% less: Next.js was already resizing and re-encoding these images. Page speed was not measured.

## Method

- Quality 82 (80 for JPEGs that first came out larger), original pixel dimensions, no cropping. Logo encoded losslessly; composited on black, white and navy it matches the PNG pixel for pixel.
- Camera metadata (EXIF, including any location data) is not carried into the WebP files.
- SVG, AVIF and already-WebP files were left as they were.

## Removed as unused

No component or data file referenced these:

- public/images/BVP/17863b0e.png (2.0 MB)
- public/images/BVP/IMG20260907172642.jpg (3.3 MB)

## Originals kept in the project

| File | Why |
|---|---|
| public/logo/bvp-logo.png | Brand master; its public URL may be in use elsewhere. The site now uses the WebP. |
| src/app/icon.png | Next.js icon files do not accept WebP. |
| src/app/opengraph-image.jpg, twitter-image.jpg | Next.js share-image files do not accept WebP, and social scrapers expect JPEG or PNG. |

All other originals are in ../bvp-infra-image-originals-2026-12-26/ (outside the repository) and in git history.

## Converted files and updated references

Each file below was replaced by a .webp of the same name in the same folder.

| Original | Before | WebP |
|---|---|---|
| public/images/BVP/IMG-20260909-WA0008.jpg | 156 KB | 121 KB |
| public/images/BVP/IMG-20260909-WA0013.jpg | 148 KB | 111 KB |
| public/images/BVP/IMG-20260909-WA0016.jpg | 170 KB | 145 KB |
| public/images/BVP/IMG-20260914-WA0027.jpg | 137 KB | 90 KB |
| public/images/BVP/IMG20260907172648.jpg | 3537 KB | 599 KB |
| public/images/BVP/IMG20260907172702.jpg | 1848 KB | 188 KB |
| public/images/BVP/IMG20260907172740.jpg | 3953 KB | 861 KB |
| public/images/BVP/IMG20260907172750.jpg | 3787 KB | 715 KB |
| public/images/BVP/IMG20261125115052.jpg | 3991 KB | 858 KB |
| public/images/BVP/IMG20261125130519.jpg | 3326 KB | 485 KB |
| public/images/BVP/IMG20261125130549.jpg | 3436 KB | 608 KB |
| public/images/BVP/IMG20261125130725.jpg | 2091 KB | 340 KB |
| public/images/BVP/IMG20261125130854.jpg | 1716 KB | 172 KB |
| public/images/BVP/IMG20261125130905.jpg | 1890 KB | 231 KB |
| public/images/BVP/IMG20261125131034.jpg | 1602 KB | 134 KB |
| public/images/BVP_projects/Infosys/Infosys BBSR MC Hall/Infosys_BBSR_MC_Hall_Auditorium_Interior_03.jpeg | 66 KB | 64 KB |
| public/images/BVP_projects/Infosys/Infosys BBSR MC Hall/Infosys_BBSR_MC_Hall_Ceiling_Installation_Work_04.png | 882 KB | 55 KB |
| public/images/BVP_projects/Infosys/Infosys BBSR MC Hall/Infosys_BBSR_MC_Hall_Ceiling_and_Lighting_Work_07.png | 612 KB | 36 KB |
| public/images/BVP_projects/Infosys/Infosys BBSR MC Hall/Infosys_BBSR_MC_Hall_Conference_Hall_Interior_01.jpeg | 98 KB | 85 KB |
| public/images/BVP_projects/Infosys/Infosys BBSR MC Hall/Infosys_BBSR_MC_Hall_Conference_Hall_Seating_Area_02.jpeg | 61 KB | 58 KB |
| public/images/BVP_projects/Infosys/Infosys BBSR MC Hall/Infosys_BBSR_MC_Hall_Conference_Hall_Site_Execution_05.png | 933 KB | 49 KB |
| public/images/BVP_projects/Infosys/Infosys BBSR MC Hall/Infosys_BBSR_MC_Hall_Final_Interior_Finishing_08.png | 496 KB | 25 KB |
| public/images/BVP_projects/Infosys/Infosys BBSR MC Hall/Infosys_BBSR_MC_Hall_Interior_Fitout_Progress_06.png | 387 KB | 23 KB |
| public/images/BVP_projects/Infosys/Infosys CR7 TV Wall Unit/Infosys_CR7_TV_Wall_Unit_CR7_TV_Wall_Installation_01.jpeg | 208 KB | 199 KB |
| public/images/BVP_projects/Infosys/Infosys Mangalore VC Hall/Infosys_Mangalore_VC_Hall_Conference_Hall_Flooring_Work_04.jpeg | 100 KB | 92 KB |
| public/images/BVP_projects/Infosys/Infosys Mangalore VC Hall/Infosys_Mangalore_VC_Hall_Finished_VC_Hall_Interior_06.jpeg | 145 KB | 140 KB |
| public/images/BVP_projects/Infosys/Infosys Mangalore VC Hall/Infosys_Mangalore_VC_Hall_Interior_Execution_Progress_05.png | 693 KB | 37 KB |
| public/images/BVP_projects/Infosys/Infosys Mangalore VC Hall/Infosys_Mangalore_VC_Hall_VC_Hall_Ceiling_Work_03.jpeg | 98 KB | 94 KB |
| public/images/BVP_projects/Infosys/Infosys Mangalore VC Hall/Infosys_Mangalore_VC_Hall_VC_Hall_Interior_Rendering_01.jpeg | 98 KB | 79 KB |
| public/images/BVP_projects/Infosys/Infosys Mangalore VC Hall/Infosys_Mangalore_VC_Hall_Video_Conference_Hall_Design_02.png | 2090 KB | 71 KB |
| public/images/BVP_projects/Phoenix Group/Phoenix Equinox/Phoenix_Equinox_Ceiling_Installation_Work_09.png | 614 KB | 38 KB |
| public/images/BVP_projects/Phoenix Group/Phoenix Equinox/Phoenix_Equinox_Ceiling_and_MEP_Work_12.png | 355 KB | 22 KB |
| public/images/BVP_projects/Phoenix Group/Phoenix Equinox/Phoenix_Equinox_Interior_Construction_Progress_10.png | 418 KB | 27 KB |
| public/images/BVP_projects/Phoenix Group/Phoenix Equinox/Phoenix_Equinox_Interior_Finishing_Detail_15.png | 548 KB | 44 KB |
| public/images/BVP_projects/Phoenix Group/Phoenix Equinox/Phoenix_Equinox_Interior_Installation_Work_06.png | 522 KB | 26 KB |
| public/images/BVP_projects/Phoenix Group/Phoenix Equinox/Phoenix_Equinox_Meeting_Area_Interior_05.png | 309 KB | 19 KB |
| public/images/BVP_projects/Phoenix Group/Phoenix Equinox/Phoenix_Equinox_Office_Interior_Completion_13.png | 314 KB | 19 KB |
| public/images/BVP_projects/Phoenix Group/Phoenix Equinox/Phoenix_Equinox_Office_Interior_Finishing_07.png | 548 KB | 27 KB |
| public/images/BVP_projects/Phoenix Group/Phoenix Equinox/Phoenix_Equinox_Office_Interior_Fitout_03.png | 601 KB | 40 KB |
| public/images/BVP_projects/Phoenix Group/Phoenix Equinox/Phoenix_Equinox_Office_Interior_Site_View_01.jpeg | 160 KB | 173 KB |
| public/images/BVP_projects/Phoenix Group/Phoenix Equinox/Phoenix_Equinox_Open_Workspace_Interior_04.png | 317 KB | 19 KB |
| public/images/BVP_projects/Phoenix Group/Phoenix Equinox/Phoenix_Equinox_Site_Execution_Team_08.png | 590 KB | 37 KB |
| public/images/BVP_projects/Phoenix Group/Phoenix Equinox/Phoenix_Equinox_Site_Inspection_Work_14.png | 721 KB | 49 KB |
| public/images/BVP_projects/Phoenix Group/Phoenix Equinox/Phoenix_Equinox_Workplace_Fitout_Execution_11.png | 352 KB | 27 KB |
| public/images/BVP_projects/Phoenix Group/Phoenix Equinox/Phoenix_Equinox_Workplace_Interior_Progress_02.png | 352 KB | 16 KB |
| public/images/BVP_projects/Phoenix Group/Phoenix GF Restroom Renovation/Phoenix_GF_Restroom_Renovation_Completed_Washroom_Interior_08.png | 396 KB | 11 KB |
| public/images/BVP_projects/Phoenix Group/Phoenix GF Restroom Renovation/Phoenix_GF_Restroom_Renovation_Restroom_Ceiling_and_Lighting_05.png | 485 KB | 15 KB |
| public/images/BVP_projects/Phoenix Group/Phoenix GF Restroom Renovation/Phoenix_GF_Restroom_Renovation_Restroom_Finishing_Work_03.png | 835 KB | 31 KB |
| public/images/BVP_projects/Phoenix Group/Phoenix GF Restroom Renovation/Phoenix_GF_Restroom_Renovation_Restroom_Interior_Detail_07.png | 509 KB | 17 KB |
| public/images/BVP_projects/Phoenix Group/Phoenix GF Restroom Renovation/Phoenix_GF_Restroom_Renovation_Restroom_Interior_Renovation_01.png | 466 KB | 12 KB |
| public/images/BVP_projects/Phoenix Group/Phoenix GF Restroom Renovation/Phoenix_GF_Restroom_Renovation_Washroom_Fixture_Installation_02.jpeg | 132 KB | 119 KB |
| public/images/BVP_projects/Phoenix Group/Phoenix GF Restroom Renovation/Phoenix_GF_Restroom_Renovation_Washroom_Interior_View_04.png | 596 KB | 21 KB |
| public/images/BVP_projects/Phoenix Group/Phoenix GF Restroom Renovation/Phoenix_GF_Restroom_Renovation_Washroom_Wall_Finishing_06.png | 434 KB | 16 KB |
| public/images/BVP_projects/Phoenix Group/Phoenix Halcyon/Phoenix_Halcyon_Building_Interior_Construction_01.jpeg | 139 KB | 144 KB |
| public/images/BVP_projects/Phoenix Group/Phoenix Halcyon/Phoenix_Halcyon_Construction_Finishing_Detail_05.png | 612 KB | 31 KB |
| public/images/BVP_projects/Phoenix Group/Phoenix Halcyon/Phoenix_Halcyon_Doorway_and_Partition_Installation_03.png | 439 KB | 20 KB |
| public/images/BVP_projects/Phoenix Group/Phoenix Halcyon/Phoenix_Halcyon_Interior_Site_Progress_04.png | 705 KB | 42 KB |
| public/images/BVP_projects/Phoenix Group/Phoenix Halcyon/Phoenix_Halcyon_Wall_Finishing_Work_02.jpeg | 99 KB | 93 KB |
| public/images/BVP_projects/Phoenix Group/Phoenix IVY/Phoenix_IVY_Ceiling_and_Glass_Partition_03.png | 558 KB | 35 KB |
| public/images/BVP_projects/Phoenix Group/Phoenix IVY/Phoenix_IVY_Finished_Office_Interior_04.png | 800 KB | 59 KB |
| public/images/BVP_projects/Phoenix Group/Phoenix IVY/Phoenix_IVY_Interior_Finishing_Detail_05.png | 630 KB | 33 KB |
| public/images/BVP_projects/Phoenix Group/Phoenix IVY/Phoenix_IVY_Office_Interior_Woodwork_02.jpeg | 145 KB | 145 KB |
| public/images/BVP_projects/Phoenix Group/Phoenix IVY/Phoenix_IVY_Wooden_Ceiling_Installation_01.png | 979 KB | 46 KB |
| public/images/BVP_projects/Phoenix Group/Phoenix Lithop/Phoenix_Lithop_Architectural_3D_Model_04.png | 1115 KB | 141 KB |
| public/images/BVP_projects/Phoenix Group/Phoenix Lithop/Phoenix_Lithop_Building_Interior_Site_Work_02.png | 886 KB | 67 KB |
| public/images/BVP_projects/Phoenix Group/Phoenix Lithop/Phoenix_Lithop_Construction_Execution_View_03.jpeg | 310 KB | 396 KB |
| public/images/BVP_projects/Phoenix Group/Phoenix Lithop/Phoenix_Lithop_Site_Construction_Progress_01.jpeg | 213 KB | 171 KB |
| public/images/BVP_projects/Phoenix Group/Phoenix aVance/Phoenix_aVance_Office_Interior_Completed_View_01.jpeg | 73 KB | 65 KB |
| public/images/BVP_projects/Phoenix Group/Phoenix aVance/Phoenix_aVance_Office_Interior_Site_Execution_03.jpeg | 72 KB | 62 KB |
| public/images/BVP_projects/Phoenix Group/Phoenix aVance/Phoenix_aVance_Workplace_Interior_Detail_04.jpeg | 132 KB | 108 KB |
| public/images/BVP_projects/Phoenix Group/Phoenix aVance/Phoenix_aVance_Workspace_Interior_Finishing_02.jpeg | 152 KB | 143 KB |
| public/images/BVP_projects/Phoenix Group/Phoenix aVance 3D Design and Site Work/Phoenix_aVance_3D_Design_and_Site_Work_Architectural_3D_Exterior_Render_01.jpeg | 150 KB | 143 KB |
| public/images/BVP_projects/Phoenix Group/Phoenix aVance 3D Design and Site Work/Phoenix_aVance_3D_Design_and_Site_Work_Construction_Site_Progress_05.png | 659 KB | 87 KB |
| public/images/BVP_projects/Phoenix Group/Phoenix aVance 3D Design and Site Work/Phoenix_aVance_3D_Design_and_Site_Work_Exterior_Architectural_Render_07.png | 801 KB | 100 KB |
| public/images/BVP_projects/Phoenix Group/Phoenix aVance 3D Design and Site Work/Phoenix_aVance_3D_Design_and_Site_Work_Foundation_Construction_Work_03.png | 1022 KB | 102 KB |
| public/images/BVP_projects/Phoenix Group/Phoenix aVance 3D Design and Site Work/Phoenix_aVance_3D_Design_and_Site_Work_Foundation_Execution_View_06.png | 735 KB | 80 KB |
| public/images/BVP_projects/Phoenix Group/Phoenix aVance 3D Design and Site Work/Phoenix_aVance_3D_Design_and_Site_Work_Landscape_and_Entrance_Render_02.jpeg | 144 KB | 135 KB |
| public/images/BVP_projects/Phoenix Group/Phoenix aVance 3D Design and Site Work/Phoenix_aVance_3D_Design_and_Site_Work_Site_Layout_and_Marking_04.png | 1102 KB | 118 KB |
| public/images/BVP_projects/Wipro/Wipro GNDC SOC/Wipro_GNDC_SOC_Completed_Meeting_Room_08.jpeg | 79 KB | 62 KB |
| public/images/BVP_projects/Wipro/Wipro GNDC SOC/Wipro_GNDC_SOC_Construction_Team_At_Site_06.jpeg | 78 KB | 75 KB |
| public/images/BVP_projects/Wipro/Wipro GNDC SOC/Wipro_GNDC_SOC_Electrical_Installation_Work_03.png | 397 KB | 20 KB |
| public/images/BVP_projects/Wipro/Wipro GNDC SOC/Wipro_GNDC_SOC_Interior_Finishing_Progress_11.jpeg | 62 KB | 49 KB |
| public/images/BVP_projects/Wipro/Wipro GNDC SOC/Wipro_GNDC_SOC_Meeting_Room_Fitout_04.png | 522 KB | 32 KB |
| public/images/BVP_projects/Wipro/Wipro GNDC SOC/Wipro_GNDC_SOC_Office_Ceiling_and_Lighting_Work_05.png | 370 KB | 17 KB |
| public/images/BVP_projects/Wipro/Wipro GNDC SOC/Wipro_GNDC_SOC_Office_Corridor_Interior_07.jpeg | 85 KB | 72 KB |
| public/images/BVP_projects/Wipro/Wipro GNDC SOC/Wipro_GNDC_SOC_Office_Interior_Completed_View_12.jpeg | 43 KB | 32 KB |
| public/images/BVP_projects/Wipro/Wipro GNDC SOC/Wipro_GNDC_SOC_Office_Interior_Site_Execution_01.png | 632 KB | 23 KB |
| public/images/BVP_projects/Wipro/Wipro GNDC SOC/Wipro_GNDC_SOC_Open_Office_Interior_09.jpeg | 109 KB | 110 KB |
| public/images/BVP_projects/Wipro/Wipro GNDC SOC/Wipro_GNDC_SOC_Workstation_Area_Interior_02.png | 569 KB | 30 KB |
| public/images/BVP_projects/Wipro/Wipro GNDC SOC/Wipro_GNDC_SOC_Workstation_Installation_10.jpeg | 92 KB | 84 KB |
| public/logo/bvp-logo.png | 1306 KB | 431 KB |

References updated: src/data/bvp-photos.js, src/data/projects.js, src/data/project-images.js, src/components/ui/Logo.jsx, public/images/BVP_projects/IMAGE_INDEX.txt, README.md.

## Verification

- npm run build and npm run lint pass.
- 36 page loads (6 routes, 3 viewports, with and without reduced motion): no broken or stretched images, no 4xx/5xx responses, no console errors or warnings, no layout shift recorded on initial load.
- Each page shows the same images with the same alt text as before.
- All 75 lightbox images load.
- Full-page screenshots match the originals apart from re-encoding noise and a 1 px height difference on the tablet Projects page.

## Open items

- Four BVP photographs are listed in src/data/bvp-photos.js but shown nowhere: IMG20261125115052, IMG20261125130519, IMG-20260914-WA0027, IMG20260907172740. Use them or delete them with their entries.
- Five WebP files are slightly larger than their already-compressed JPEG sources (about 107 KB in total, mostly Phoenix_Lithop_Construction_Execution_View_03).
- Old .jpg and .png URLs under /images/ now return 404. Add redirects if any were shared externally.
- Git history still contains the originals, so the clone size does not shrink.
- Source quality issues listed in IMAGE_REQUIREMENTS.md (low-resolution logos and photographs, AI-generated hero) are unchanged.

## Full inventory (current files)

| Filename | Folder | Format | Size | Referenced in | Status |
|---|---|---|---|---|---|
| IMG-20260909-WA0008.webp | public/images/BVP | webp | 121 KB | data/bvp-photos.js | Used: /services |
| IMG-20260909-WA0013.webp | public/images/BVP | webp | 111 KB | data/bvp-photos.js | Used: / |
| IMG-20260909-WA0016.webp | public/images/BVP | webp | 145 KB | data/bvp-photos.js | Used: / |
| IMG-20260914-WA0027.webp | public/images/BVP | webp | 90 KB | data/bvp-photos.js | Not displayed: listed in bvp-photos.js, kept |
| IMG20260907172648.webp | public/images/BVP | webp | 599 KB | data/bvp-photos.js | Used: / |
| IMG20260907172702.webp | public/images/BVP | webp | 188 KB | data/bvp-photos.js | Used: / |
| IMG20260907172740.webp | public/images/BVP | webp | 861 KB | data/bvp-photos.js | Not displayed: listed in bvp-photos.js, kept |
| IMG20260907172750.webp | public/images/BVP | webp | 715 KB | data/bvp-photos.js | Used: /about |
| IMG20261125115052.webp | public/images/BVP | webp | 858 KB | data/bvp-photos.js | Not displayed: listed in bvp-photos.js, kept |
| IMG20261125130519.webp | public/images/BVP | webp | 485 KB | data/bvp-photos.js | Not displayed: listed in bvp-photos.js, kept |
| IMG20261125130549.webp | public/images/BVP | webp | 608 KB | data/bvp-photos.js | Used: / |
| IMG20261125130725.webp | public/images/BVP | webp | 340 KB | data/bvp-photos.js | Used: /about |
| IMG20261125130854.webp | public/images/BVP | webp | 172 KB | data/bvp-photos.js | Used: / /about |
| IMG20261125130905.webp | public/images/BVP | webp | 231 KB | data/bvp-photos.js | Used: /about /services |
| IMG20261125131034.webp | public/images/BVP | webp | 134 KB | data/bvp-photos.js | Used: / |
| CBRE.webp | public/images/BVP_client_logos | webp | 38 KB | data/clients.js | Used: / /clients |
| COWRKS.webp | public/images/BVP_client_logos | webp | 49 KB | data/clients.js | Used: / /clients |
| Coinbase.webp | public/images/BVP_client_logos | webp | 38 KB | data/clients.js | Used: / /clients |
| EFS_Facilities_Services.webp | public/images/BVP_client_logos | webp | 49 KB | data/clients.js | Used: / /clients |
| ICICI_Bank.webp | public/images/BVP_client_logos | webp | 46 KB | data/clients.js | Used: / /clients |
| Infosys.webp | public/images/BVP_client_logos | webp | 49 KB | data/clients.js | Used: / /clients |
| NTT_DATA.webp | public/images/BVP_client_logos | webp | 49 KB | data/clients.js | Used: / /clients |
| Phoenix.webp | public/images/BVP_client_logos | webp | 53 KB | data/clients.js | Used: / /clients |
| TIFR_Hyderabad.webp | public/images/BVP_client_logos | webp | 64 KB | data/clients.js | Used: / /clients |
| Virtusa.webp | public/images/BVP_client_logos | webp | 64 KB | data/clients.js | Used: / /clients |
| Wipro.webp | public/images/BVP_client_logos | webp | 85 KB | data/clients.js | Used: / /clients |
| Infosys_BBSR_MC_Hall_Auditorium_Interior_03.webp | public/images/BVP_projects/Infosys/Infosys BBSR MC Hall | webp | 64 KB | data/project-images.js | Used: /projects |
| Infosys_BBSR_MC_Hall_Ceiling_Installation_Work_04.webp | public/images/BVP_projects/Infosys/Infosys BBSR MC Hall | webp | 55 KB | data/project-images.js | Used: /projects |
| Infosys_BBSR_MC_Hall_Ceiling_and_Lighting_Work_07.webp | public/images/BVP_projects/Infosys/Infosys BBSR MC Hall | webp | 36 KB | data/project-images.js | Used: /projects |
| Infosys_BBSR_MC_Hall_Conference_Hall_Interior_01.webp | public/images/BVP_projects/Infosys/Infosys BBSR MC Hall | webp | 85 KB | data/project-images.js, data/projects.js | Used: / /projects |
| Infosys_BBSR_MC_Hall_Conference_Hall_Seating_Area_02.webp | public/images/BVP_projects/Infosys/Infosys BBSR MC Hall | webp | 58 KB | data/project-images.js | Used: /projects |
| Infosys_BBSR_MC_Hall_Conference_Hall_Site_Execution_05.webp | public/images/BVP_projects/Infosys/Infosys BBSR MC Hall | webp | 49 KB | data/project-images.js | Used: /projects |
| Infosys_BBSR_MC_Hall_Final_Interior_Finishing_08.webp | public/images/BVP_projects/Infosys/Infosys BBSR MC Hall | webp | 25 KB | data/project-images.js | Used: /projects |
| Infosys_BBSR_MC_Hall_Interior_Fitout_Progress_06.webp | public/images/BVP_projects/Infosys/Infosys BBSR MC Hall | webp | 23 KB | data/project-images.js | Used: /projects |
| Infosys_CR7_TV_Wall_Unit_CR7_TV_Wall_Installation_01.webp | public/images/BVP_projects/Infosys/Infosys CR7 TV Wall Unit | webp | 199 KB | data/project-images.js, data/projects.js | Used: / /projects |
| Infosys_Mangalore_VC_Hall_Conference_Hall_Flooring_Work_04.webp | public/images/BVP_projects/Infosys/Infosys Mangalore VC Hall | webp | 92 KB | data/project-images.js, data/projects.js | Used: /services /projects |
| Infosys_Mangalore_VC_Hall_Finished_VC_Hall_Interior_06.webp | public/images/BVP_projects/Infosys/Infosys Mangalore VC Hall | webp | 140 KB | data/project-images.js, data/projects.js | Used: / /projects |
| Infosys_Mangalore_VC_Hall_Interior_Execution_Progress_05.webp | public/images/BVP_projects/Infosys/Infosys Mangalore VC Hall | webp | 37 KB | data/project-images.js | Used: /projects |
| Infosys_Mangalore_VC_Hall_VC_Hall_Ceiling_Work_03.webp | public/images/BVP_projects/Infosys/Infosys Mangalore VC Hall | webp | 94 KB | data/project-images.js, data/projects.js | Used: /services /projects |
| Infosys_Mangalore_VC_Hall_VC_Hall_Interior_Rendering_01.webp | public/images/BVP_projects/Infosys/Infosys Mangalore VC Hall | webp | 79 KB | data/project-images.js | Used: /projects |
| Infosys_Mangalore_VC_Hall_Video_Conference_Hall_Design_02.webp | public/images/BVP_projects/Infosys/Infosys Mangalore VC Hall | webp | 71 KB | data/project-images.js | Used: /projects |
| Phoenix_Equinox_Ceiling_Installation_Work_09.webp | public/images/BVP_projects/Phoenix Group/Phoenix Equinox | webp | 38 KB | data/project-images.js | Used: /projects |
| Phoenix_Equinox_Ceiling_and_MEP_Work_12.webp | public/images/BVP_projects/Phoenix Group/Phoenix Equinox | webp | 22 KB | data/project-images.js | Used: /projects |
| Phoenix_Equinox_Interior_Construction_Progress_10.webp | public/images/BVP_projects/Phoenix Group/Phoenix Equinox | webp | 27 KB | data/project-images.js | Used: /projects |
| Phoenix_Equinox_Interior_Finishing_Detail_15.webp | public/images/BVP_projects/Phoenix Group/Phoenix Equinox | webp | 44 KB | data/project-images.js | Used: /projects |
| Phoenix_Equinox_Interior_Installation_Work_06.webp | public/images/BVP_projects/Phoenix Group/Phoenix Equinox | webp | 26 KB | data/project-images.js | Used: /projects |
| Phoenix_Equinox_Meeting_Area_Interior_05.webp | public/images/BVP_projects/Phoenix Group/Phoenix Equinox | webp | 19 KB | data/project-images.js | Used: /projects |
| Phoenix_Equinox_Office_Interior_Completion_13.webp | public/images/BVP_projects/Phoenix Group/Phoenix Equinox | webp | 19 KB | data/project-images.js, data/projects.js | Used: /projects |
| Phoenix_Equinox_Office_Interior_Finishing_07.webp | public/images/BVP_projects/Phoenix Group/Phoenix Equinox | webp | 27 KB | data/project-images.js | Used: /projects |
| Phoenix_Equinox_Office_Interior_Fitout_03.webp | public/images/BVP_projects/Phoenix Group/Phoenix Equinox | webp | 40 KB | data/project-images.js | Used: /projects |
| Phoenix_Equinox_Office_Interior_Site_View_01.webp | public/images/BVP_projects/Phoenix Group/Phoenix Equinox | webp | 173 KB | data/project-images.js, data/projects.js | Used: / /projects |
| Phoenix_Equinox_Open_Workspace_Interior_04.webp | public/images/BVP_projects/Phoenix Group/Phoenix Equinox | webp | 19 KB | data/project-images.js | Used: /projects |
| Phoenix_Equinox_Site_Execution_Team_08.webp | public/images/BVP_projects/Phoenix Group/Phoenix Equinox | webp | 37 KB | data/project-images.js | Used: /projects |
| Phoenix_Equinox_Site_Inspection_Work_14.webp | public/images/BVP_projects/Phoenix Group/Phoenix Equinox | webp | 49 KB | data/project-images.js | Used: /projects |
| Phoenix_Equinox_Workplace_Fitout_Execution_11.webp | public/images/BVP_projects/Phoenix Group/Phoenix Equinox | webp | 27 KB | data/project-images.js | Used: /projects |
| Phoenix_Equinox_Workplace_Interior_Progress_02.webp | public/images/BVP_projects/Phoenix Group/Phoenix Equinox | webp | 16 KB | data/project-images.js | Used: /projects |
| Phoenix_GF_Restroom_Renovation_Completed_Washroom_Interior_08.webp | public/images/BVP_projects/Phoenix Group/Phoenix GF Restroom Renovation | webp | 11 KB | data/project-images.js | Used: /projects |
| Phoenix_GF_Restroom_Renovation_Restroom_Ceiling_and_Lighting_05.webp | public/images/BVP_projects/Phoenix Group/Phoenix GF Restroom Renovation | webp | 15 KB | data/project-images.js, data/projects.js | Used: /services /projects |
| Phoenix_GF_Restroom_Renovation_Restroom_Finishing_Work_03.webp | public/images/BVP_projects/Phoenix Group/Phoenix GF Restroom Renovation | webp | 31 KB | data/project-images.js | Used: /projects |
| Phoenix_GF_Restroom_Renovation_Restroom_Interior_Detail_07.webp | public/images/BVP_projects/Phoenix Group/Phoenix GF Restroom Renovation | webp | 17 KB | data/project-images.js | Used: /projects |
| Phoenix_GF_Restroom_Renovation_Restroom_Interior_Renovation_01.webp | public/images/BVP_projects/Phoenix Group/Phoenix GF Restroom Renovation | webp | 12 KB | data/project-images.js | Used: /projects |
| Phoenix_GF_Restroom_Renovation_Washroom_Fixture_Installation_02.webp | public/images/BVP_projects/Phoenix Group/Phoenix GF Restroom Renovation | webp | 119 KB | data/project-images.js, data/projects.js | Used: / /projects |
| Phoenix_GF_Restroom_Renovation_Washroom_Interior_View_04.webp | public/images/BVP_projects/Phoenix Group/Phoenix GF Restroom Renovation | webp | 21 KB | data/project-images.js | Used: /projects |
| Phoenix_GF_Restroom_Renovation_Washroom_Wall_Finishing_06.webp | public/images/BVP_projects/Phoenix Group/Phoenix GF Restroom Renovation | webp | 16 KB | data/project-images.js | Used: /projects |
| Phoenix_Halcyon_Building_Interior_Construction_01.webp | public/images/BVP_projects/Phoenix Group/Phoenix Halcyon | webp | 144 KB | data/project-images.js, data/projects.js | Used: / /projects |
| Phoenix_Halcyon_Construction_Finishing_Detail_05.webp | public/images/BVP_projects/Phoenix Group/Phoenix Halcyon | webp | 31 KB | data/project-images.js | Used: /projects |
| Phoenix_Halcyon_Doorway_and_Partition_Installation_03.webp | public/images/BVP_projects/Phoenix Group/Phoenix Halcyon | webp | 20 KB | data/project-images.js | Used: /projects |
| Phoenix_Halcyon_Interior_Site_Progress_04.webp | public/images/BVP_projects/Phoenix Group/Phoenix Halcyon | webp | 42 KB | data/project-images.js | Used: /projects |
| Phoenix_Halcyon_Wall_Finishing_Work_02.webp | public/images/BVP_projects/Phoenix Group/Phoenix Halcyon | webp | 93 KB | data/project-images.js | Used: /projects |
| Phoenix_IVY_Ceiling_and_Glass_Partition_03.webp | public/images/BVP_projects/Phoenix Group/Phoenix IVY | webp | 35 KB | data/project-images.js | Used: /projects |
| Phoenix_IVY_Finished_Office_Interior_04.webp | public/images/BVP_projects/Phoenix Group/Phoenix IVY | webp | 59 KB | data/project-images.js | Used: /projects |
| Phoenix_IVY_Interior_Finishing_Detail_05.webp | public/images/BVP_projects/Phoenix Group/Phoenix IVY | webp | 33 KB | data/project-images.js | Used: /projects |
| Phoenix_IVY_Office_Interior_Woodwork_02.webp | public/images/BVP_projects/Phoenix Group/Phoenix IVY | webp | 145 KB | data/project-images.js, data/projects.js | Used: / /projects |
| Phoenix_IVY_Wooden_Ceiling_Installation_01.webp | public/images/BVP_projects/Phoenix Group/Phoenix IVY | webp | 46 KB | data/project-images.js | Used: /projects |
| Phoenix_Lithop_Architectural_3D_Model_04.webp | public/images/BVP_projects/Phoenix Group/Phoenix Lithop | webp | 141 KB | data/project-images.js | Used: /projects |
| Phoenix_Lithop_Building_Interior_Site_Work_02.webp | public/images/BVP_projects/Phoenix Group/Phoenix Lithop | webp | 67 KB | data/project-images.js | Used: /projects |
| Phoenix_Lithop_Construction_Execution_View_03.webp | public/images/BVP_projects/Phoenix Group/Phoenix Lithop | webp | 396 KB | data/project-images.js, data/projects.js | Used: / /services /projects |
| Phoenix_Lithop_Site_Construction_Progress_01.webp | public/images/BVP_projects/Phoenix Group/Phoenix Lithop | webp | 171 KB | data/project-images.js, data/projects.js | Used: /about /projects |
| Phoenix_aVance_3D_Design_and_Site_Work_Architectural_3D_Exterior_Render_01.webp | public/images/BVP_projects/Phoenix Group/Phoenix aVance 3D Design and Site Work | webp | 143 KB | data/project-images.js, data/projects.js | Used: /projects |
| Phoenix_aVance_3D_Design_and_Site_Work_Construction_Site_Progress_05.webp | public/images/BVP_projects/Phoenix Group/Phoenix aVance 3D Design and Site Work | webp | 87 KB | data/project-images.js | Used: /projects |
| Phoenix_aVance_3D_Design_and_Site_Work_Exterior_Architectural_Render_07.webp | public/images/BVP_projects/Phoenix Group/Phoenix aVance 3D Design and Site Work | webp | 100 KB | data/project-images.js | Used: /projects |
| Phoenix_aVance_3D_Design_and_Site_Work_Foundation_Construction_Work_03.webp | public/images/BVP_projects/Phoenix Group/Phoenix aVance 3D Design and Site Work | webp | 102 KB | data/project-images.js | Used: /projects |
| Phoenix_aVance_3D_Design_and_Site_Work_Foundation_Execution_View_06.webp | public/images/BVP_projects/Phoenix Group/Phoenix aVance 3D Design and Site Work | webp | 80 KB | data/project-images.js | Used: /projects |
| Phoenix_aVance_3D_Design_and_Site_Work_Landscape_and_Entrance_Render_02.webp | public/images/BVP_projects/Phoenix Group/Phoenix aVance 3D Design and Site Work | webp | 135 KB | data/project-images.js, data/projects.js | Used: / /about /projects |
| Phoenix_aVance_3D_Design_and_Site_Work_Site_Layout_and_Marking_04.webp | public/images/BVP_projects/Phoenix Group/Phoenix aVance 3D Design and Site Work | webp | 118 KB | data/project-images.js | Used: /projects |
| Phoenix_aVance_Office_Interior_Completed_View_01.webp | public/images/BVP_projects/Phoenix Group/Phoenix aVance | webp | 65 KB | data/project-images.js, data/projects.js | Used: / /projects |
| Phoenix_aVance_Office_Interior_Site_Execution_03.webp | public/images/BVP_projects/Phoenix Group/Phoenix aVance | webp | 62 KB | data/project-images.js | Used: /projects |
| Phoenix_aVance_Workplace_Interior_Detail_04.webp | public/images/BVP_projects/Phoenix Group/Phoenix aVance | webp | 108 KB | data/project-images.js | Used: /projects |
| Phoenix_aVance_Workspace_Interior_Finishing_02.webp | public/images/BVP_projects/Phoenix Group/Phoenix aVance | webp | 143 KB | data/project-images.js, data/projects.js | Used: /projects |
| Wipro_GNDC_SOC_Completed_Meeting_Room_08.webp | public/images/BVP_projects/Wipro/Wipro GNDC SOC | webp | 62 KB | data/project-images.js | Used: /projects |
| Wipro_GNDC_SOC_Construction_Team_At_Site_06.webp | public/images/BVP_projects/Wipro/Wipro GNDC SOC | webp | 75 KB | data/project-images.js, data/projects.js | Used: /services /projects |
| Wipro_GNDC_SOC_Electrical_Installation_Work_03.webp | public/images/BVP_projects/Wipro/Wipro GNDC SOC | webp | 20 KB | data/project-images.js | Used: /projects |
| Wipro_GNDC_SOC_Interior_Finishing_Progress_11.webp | public/images/BVP_projects/Wipro/Wipro GNDC SOC | webp | 49 KB | data/project-images.js, data/projects.js | Used: /projects |
| Wipro_GNDC_SOC_Meeting_Room_Fitout_04.webp | public/images/BVP_projects/Wipro/Wipro GNDC SOC | webp | 32 KB | data/project-images.js | Used: /projects |
| Wipro_GNDC_SOC_Office_Ceiling_and_Lighting_Work_05.webp | public/images/BVP_projects/Wipro/Wipro GNDC SOC | webp | 17 KB | data/project-images.js | Used: /projects |
| Wipro_GNDC_SOC_Office_Corridor_Interior_07.webp | public/images/BVP_projects/Wipro/Wipro GNDC SOC | webp | 72 KB | data/project-images.js | Used: /projects |
| Wipro_GNDC_SOC_Office_Interior_Completed_View_12.webp | public/images/BVP_projects/Wipro/Wipro GNDC SOC | webp | 32 KB | data/project-images.js | Used: /projects |
| Wipro_GNDC_SOC_Office_Interior_Site_Execution_01.webp | public/images/BVP_projects/Wipro/Wipro GNDC SOC | webp | 23 KB | data/project-images.js | Used: /projects |
| Wipro_GNDC_SOC_Open_Office_Interior_09.webp | public/images/BVP_projects/Wipro/Wipro GNDC SOC | webp | 110 KB | data/project-images.js, data/projects.js | Used: /projects |
| Wipro_GNDC_SOC_Workstation_Area_Interior_02.webp | public/images/BVP_projects/Wipro/Wipro GNDC SOC | webp | 30 KB | data/project-images.js | Used: /projects |
| Wipro_GNDC_SOC_Workstation_Installation_10.webp | public/images/BVP_projects/Wipro/Wipro GNDC SOC | webp | 84 KB | data/project-images.js, data/projects.js | Used: / /services /projects |
| bvp-infrastructure-hero.webp | public/images/hero | webp | 265 KB | components/sections/Hero.jsx | Used: / |
| bvp-logo.png | public/logo | png | 1306 KB | none | Not referenced: brand master, kept |
| bvp-logo.svg | public/logo | svg | 11 KB | components/common/Preloader.jsx | Used: preloader |
| bvp-logo.webp | public/logo | webp | 431 KB | components/ui/Logo.jsx | Used: / /about /services /projects /clients /contact |
| staffarc-logo.avif | public | avif | 3.0 KB | components/common/DevelopedByStaffArc.jsx | Used: / /about /services /projects /clients /contact |
| icon.png | src/app | png | 1306 KB | file convention | Used: Next.js metadata file |
| opengraph-image.jpg | src/app | jpg | 167 KB | lib/seo.js | Used: Next.js metadata file |
| twitter-image.jpg | src/app | jpg | 167 KB | file convention | Used: Next.js metadata file |
