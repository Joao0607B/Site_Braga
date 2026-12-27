/*
 * ===================== PUBLICATION DATA =====================
 * Order here = order on the page (newest first is recommended).
 *
 *  authors – list of names, in paper order. Names listed in MY_AUTHOR_NAMES are shown in bold.
 *  title   – paper title (links to links.paper if present)
 *  venue   – conference / journal / workshop
 *  year    – e.g. 2026
 *  status  – "published" | "accepted" | "under-review" | "in-preparation"
 *  thumb   – optional { src, alt } small teaser image (4:3), e.g. a figure from the paper
 *  links   – optional { paper, arxiv, code, video, doi, ... } → small [text] links.
 *            doi can be just the identifier ("10.1109/...") or a full URL.
 *  note     – optional one line under the venue, e.g. your contribution
 *  abstract – optional; shown behind an [abstract] toggle
 *  bibtex   – optional; a [cite] link copies it. Hidden while it still contains "TODO".
 *
 * Empty fields (authors: [], abstract: "") are simply not shown, so an entry can go
 * online before every detail is known.
 *
 * Remove the placeholder entries below (marked TODO) and add the real ones.
 */
window.MY_AUTHOR_NAMES = [
  "J. P. B. da Silva",
  "João Pedro Braga da Silva",
  "J. P. Braga da Silva",
];

window.PUBLICATIONS = [
  {
    // TODO: paste the authors in paper order, e.g. ["A. Author", "J. P. Braga da Silva", "B. Author"]
    authors: [],
    title: "A Handheld System for Three-Dimensional Mapping of Harsh Natural Caves",
    venue: "2026 IEEE Latin American Robotics Symposium (LARS 2026) · Bogotá, Colombia",
    year: 2026,
    status: "accepted", // TODO: switch to "published" once it is on IEEE Xplore
    thumb: { src: "assets/img/pub-lars2026.jpg", alt: "Researcher in an orange suit scanning a cave wall with the handheld mapping system" },
    note: "My contribution: system hardware: power architecture, enclosure and frame, and integration of LiDAR, cameras and RTK GNSS on an NVIDIA Jetson running ROS 2.",
    abstract: "", // TODO: paste the abstract
    // Affiliation: VeRLab – Computer Vision and Robotics Laboratory, UFMG.
    // Funding: CAPES (Finance Code 001), CNPq, FAPEMIG and Vale S.A.
    bibtex: `@inproceedings{handheld_caves_lars2026,
  title     = {A Handheld System for Three-Dimensional Mapping of Harsh Natural Caves},
  author    = {TODO: Surname, Name and ...},
  booktitle = {2026 IEEE Latin American Robotics Symposium (LARS)},
  address   = {Bogot{\'a}, Colombia},
  year      = {2026},
  publisher = {IEEE}
}`,
    links: {
      // TODO: add when the LARS proceedings are on IEEE Xplore
      // paper: "https://ieeexplore.ieee.org/document/...",
      // doi: "10.1109/LARS...",
    },
  },
  {
    authors: ["W. F. Abreu", "O. R. Sandoval Rodriguez", "J. P. Braga da Silva", "M. Pita"],
    title: "Stereo Vision-Based UAV Positioning for Aircraft Inspection",
    venue: "28th International Congress of Mechanical Engineering (COBEM 2025), ABCM · Curitiba, Brazil",
    year: 2025,
    status: "accepted", // TODO: switch to "published" once the proceedings are out
    thumb: { src: "assets/img/pub-cobem2025.jpg", alt: "Inspection drone and ground station in front of an aircraft in the hangar" },
    links: {
      // TODO: ask Warley for the DOI / proceedings link
      // paper: "https://...",
      // doi: "10....",  (paper ID: COB-2025-0976)
    },
  },
];
