const logo = (file) => `/images/BVP_client_logos/${file}`;

// Source of truth: public/images/BVP_client_logos/ (all 1920px-wide WebP on opaque white).
// width/height are the files' real pixel sizes; the UI derives each logo's
// natural aspect ratio from them, so nothing is stretched or cropped.
// GMR is on the supplied client list but has no logo file yet.
export const clients = [
  { name: "Infosys", logo: logo("Infosys.webp"), width: 1920, height: 822 },
  { name: "Wipro", logo: logo("Wipro.webp"), width: 1920, height: 1339 },
  { name: "Coinbase", logo: logo("Coinbase.webp"), width: 1920, height: 804 },
  { name: "Phoenix", logo: logo("Phoenix.webp"), width: 1920, height: 1001 },
  { name: "COWRKS", logo: logo("COWRKS.webp"), width: 1920, height: 641 },
  { name: "EFS Facilities Services", logo: logo("EFS_Facilities_Services.webp"), width: 1920, height: 884 },
  { name: "CBRE", logo: logo("CBRE.webp"), width: 1920, height: 1269 },
  { name: "TIFR Hyderabad", logo: logo("TIFR_Hyderabad.webp"), width: 1920, height: 1544 },
  { name: "NTT DATA", logo: logo("NTT_DATA.webp"), width: 1920, height: 774 },
  { name: "ICICI Bank", logo: logo("ICICI_Bank.webp"), width: 1920, height: 1048 },
  { name: "Virtusa", logo: logo("Virtusa.webp"), width: 1920, height: 872 },
];
