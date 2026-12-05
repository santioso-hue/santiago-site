import type { Publication } from "./types";

/**
 * Publications, shown as a citation list on the home page (newest first).
 * Mark your own name with `isMe: true` so it renders in bold. Provide a `doi`
 * (without the https://doi.org/ prefix) to render a Paper pill.
 */
export const publications: Publication[] = [
  {
    id: "md-dmri-tdcs-pd",
    authors: [
      { name: "S. Osorio Jurado", isMe: true },
      { name: "M. Skorpil" },
      { name: "P. Svenningsson" },
      { name: "R. Moreno" },
      { name: "C. Olsson" },
    ],
    title:
      "Anisotropic conductivity modeling for tDCS in Parkinson's disease using multidimensional diffusion MRI",
    venue: "Frontiers in Human Neuroscience, 20, Article 1972676",
    year: 2026,
    type: "journal",
    doi: "10.3389/fnhum.2026.1972676",
    bibtex: `@article{osorio2026anisotropic,
  title   = {Anisotropic conductivity modeling for tDCS in Parkinson's disease
             using multidimensional diffusion MRI},
  author  = {Osorio Jurado, Santiago and Skorpil, Mikael and Svenningsson, Per
             and Moreno, Rodrigo and Olsson, Christoffer},
  journal = {Frontiers in Human Neuroscience},
  volume  = {20},
  pages   = {1972676},
  year    = {2026},
  doi     = {10.3389/fnhum.2026.1972676}
}`,
  },
  {
    id: "hc-tdcs-2025",
    authors: [
      { name: "K. Donnery" },
      { name: "M. FallahRad" },
      { name: "S. Osorio", isMe: true },
      { name: "M. Belali Koochesfahani" },
      { name: "N. Khadka" },
      { name: "M. Saw" },
      { name: "J. Mo" },
      { name: "B. Babaev" },
      { name: "R. Bhuiyan" },
      { name: "J. M. Elwassif" },
      { name: "M. Bikson" },
    ],
    title: "High-Capacity transcranial Direct Current Stimulation (HC-tDCS)",
    venue: "Brain Stimulation, 19(6), Article 103233",
    year: 2026,
    type: "journal",
    doi: "10.1016/j.brs.2026.103233",
  },
];

/** Manuscripts submitted or in preparation, listed after published work. */
export const unpublished: Publication[] = [
  {
    id: "fnirs-dose",
    authors: [
      { name: "J. Mo†" },
      { name: "Y. Abdalla†" },
      { name: "M. FallahRad" },
      { name: "M. Belali Koochesfahani" },
      { name: "K. Donnery" },
      { name: "S. Osorio Jurado", isMe: true },
      { name: "M. Bikson" },
    ],
    title:
      "Hemodynamic responses measured with fNIRS scale with transcranial direct current stimulation intensity up to 6 mA",
    summary:
      "I simulated the brain electric field at 2, 4, and 6 mA with an MRI-derived head model for this fNIRS study of hemodynamic responses in 14 adults.",
    venue: "Submitted to Brain Stimulation. †Equal contribution. bioRxiv preprint",
    year: 2026,
    type: "preprint",
    doi: "10.64898/2026.11.27.767075",
  },
  {
    id: "msa-cerebellar-trial",
    authors: [
      { name: "Y. E. Huh†" },
      { name: "S. Oh†" },
      { name: "J. Ahn" },
      { name: "S.-H. You" },
      { name: "S. Osorio Jurado", isMe: true },
      { name: "M. Belali Koochesfahani" },
      { name: "M. Bikson" },
      { name: "H. Park" },
      { name: "J. Youn" },
      { name: "J. W. Cho" },
    ],
    title:
      "Home-based cerebellar transcranial direct current stimulation for cerebellar variant of multiple system atrophy",
    summary:
      "I built head models for 13 patients to test whether the electric field in the cerebellum related to improvement.",
    venue: "Submitted to npj Parkinson's Disease. †Equal contribution",
    year: 2026,
    type: "submitted",
  },
  {
    id: "tp-review",
    authors: [
      { name: "S. Osorio Jurado", isMe: true },
      { name: "B. Wang" },
      { name: "M. Bikson" },
    ],
    title: "Transverse polarization in neuromodulation",
    summary:
      "A review of transverse polarization: the change in electrical charge across a neuron's diameter rather than along its length, which cable models neglect.",
    year: 2026,
    type: "in-preparation",
  },
];
