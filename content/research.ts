import type { ResearchEntry } from "./types";

/**
 * Research entries, shown as rows on the home page.
 * Add, remove, or reorder freely. Each needs a unique `id`.
 */
export const research: ResearchEntry[] = [
  {
    id: "tdcs-head-models",
    title: "MRI-derived head models for tDCS studies",
    affiliation: "CCNY Neural Engineering Group (Prof. Marom Bikson)",
    period: "Aug 2026 – Present",
    logo: { src: "/logos/ccny-mark.png", alt: "The City College of New York" },
    description:
      "I build MRI-derived finite-element head models (SimNIBS, Simpleware, COMSOL) that predict the electric field (E-field) tDCS delivers to each person's brain. The lab's clinical and physiological studies use them to relate the delivered dose to outcomes.",
    summary:
      "I build **MRI-derived finite-element head models** that predict the electric field (E-field) tDCS delivers to each person's brain. The lab's clinical and physiological studies use them to relate the delivered dose to outcomes.",
    tags: ["tDCS", "Finite element modeling", "SimNIBS", "Simpleware", "COMSOL"],
    links: [
      {
        label: "Preprint (fNIRS study, bioRxiv)",
        short: "Preprint",
        href: "https://doi.org/10.64898/2026.11.27.767075",
        note: "Mo, Abdalla et al., 2026, bioRxiv",
      },
      {
        label: "Code (head-model pipeline, GitHub)",
        short: "Code",
        href: "https://github.com/santioso-hue/tDCS-head-model",
        note: "Builds a SimNIBS head model from one T1 MRI and simulates the tDCS E-field",
      },
    ],
  },
  {
    id: "pd-neurostim",
    title: "Using diffusion MRI to personalize tDCS in Parkinson's",
    affiliation: "KTH Royal Institute of Technology (Prof. Rodrigo Moreno)",
    period: "Jun – Aug 2026",
    logo: { src: "/logos/kth-mark.png", alt: "KTH Royal Institute of Technology", lightInDark: true },
    visual: {
      src: "/images/research/tdcs-field-render.png",
      alt: "Finite-element tDCS simulation rendered on a translucent head: the cortical surface is colored by electric-field magnitude, with the red anode over the left motor cortex and the blue cathode above the right eye.",
      width: 439,
      height: 620,
    },
    links: [
      {
        label: "Paper (Frontiers in Human Neuroscience)",
        short: "Paper",
        href: "https://doi.org/10.3389/fnhum.2026.1972676",
        note: "Osorio Jurado et al., 2026, Frontiers in Human Neuroscience",
      },
    ],
    description:
      "Anisotropic tDCS head models usually take brain conductivity from diffusion tensor imaging (DTI). I built, to our knowledge, the first pipeline that derives it from multidimensional diffusion MRI instead, then compared the predicted E-fields with DTI and isotropic models in 29 people with Parkinson's disease and controls, across four electrode montages.",
    summary:
      "I built, to our knowledge, **the first tDCS head-model pipeline that derives brain conductivity from multidimensional diffusion MRI**. Its E-fields differed from a standard DTI model by 6.6% or less, so individual anatomy shapes the dose more than the choice of diffusion model.",
    tags: ["Parkinson's disease", "tDCS", "MD-dMRI", "SimNIBS", "Finite element modeling"],
  },
  {
    id: "hc-tdcs",
    title: "High-capacity tDCS (HC-tDCS)",
    affiliation: "CCNY Neural Engineering Group (Prof. Marom Bikson)",
    period: "Jan 2025 – May 2026",
    logo: { src: "/logos/ccny-mark.png", alt: "The City College of New York" },
    photo: {
      src: "/images/research/hc-tdcs-electrodes.jpg",
      alt: "Santiago Osorio Jurado wearing two high-capacity tDCS electrodes on his forehead during a bench test at the CCNY Neural Engineering Group.",
      width: 900,
      height: 1125,
    },
    description:
      "Conventional tDCS is usually limited to 2 mA because the electrode-skin interface becomes painful at higher currents. HC-tDCS uses multilayer hydrogel electrodes to deliver 6 mA, three times the usual dose. In a single-blind study of 10 healthy volunteers, pain at 6 mA was comparable to standard sponge electrodes at 2 mA.",
    summary:
      "Electrodes that deliver tDCS at **6 mA, three times the conventional dose**, with pain comparable to standard 2 mA tDCS. In the MRI-derived head models I developed, the peak E-field in the brain at 6 mA was 2.25 to 3.26 V/m, about four times that of conventional tDCS.",
    tags: ["tDCS", "Electrode design", "COMSOL", "Finite element modeling", "Linear mixed-effects models", "Human subjects research"],
    links: [
      {
        label: "Paper (Brain Stimulation)",
        short: "Paper",
        href: "https://doi.org/10.1016/j.brs.2026.103233",
        note: "Donnery et al., 2026, Brain Stimulation",
      },
    ],
  },
  {
    id: "darkfield-ml",
    title: "Machine learning for darkfield microscopy",
    affiliation: "UC Berkeley, Computational Imaging Lab (Prof. Laura Waller)",
    period: "Jun – Aug 2025",
    logo: {
      src: "/logos/berkeley-mark.png",
      alt: "University of California, Berkeley",
    },
    description:
      "Short exposures freeze moving samples but leave darkfield images very noisy. I benchmarked two deep-learning denoisers, SID and SNR-Aware. SID denoised better and kept finer detail, reaching a peak signal-to-noise ratio of 37.7 dB against 24.5 dB on experimental targets.",
    summary:
      "I compared two deep-learning models, SID and SNR-Aware, for denoising short-exposure darkfield microscopy. SID scored higher on both datasets, reaching **37.7 dB against 24.5 dB** peak signal-to-noise ratio on experimental phase targets.",
    tags: ["Deep learning", "PyTorch", "Computational imaging", "Image restoration", "Vision transformers"],
    video: { youtubeId: "NfUxkJLmI1U", title: "SUPERB 2025 Presentation" },
    links: [
      {
        label: "Poster",
        href: "/posters/darkfield-microscopy-superb-2025.jpg",
      },
    ],
  },
  {
    id: "photon-counting-ct",
    title: "Photon-counting CT optimization",
    affiliation: "KTH Royal Institute of Technology (Prof. Mats Persson)",
    period: "May – Sep 2024",
    logo: { src: "/logos/kth-mark.png", alt: "KTH Royal Institute of Technology", lightInDark: true },
    description:
      "I optimized iodine contrast-to-noise ratio on a Siemens NAEOTOM Alpha photon-counting CT. At a clinically relevant dose, 90 kVp with 40 keV virtual monoenergetic reconstruction gave the highest contrast-to-noise ratio.",
    tags: ["Photon-counting CT", "Image quality", "CNR optimization", "Medical imaging"],
    links: [
      {
        label: "Poster",
        href: "/posters/photon-counting-ct-cnr.jpg",
      },
    ],
  },
  {
    id: "thermal-stimulator",
    title: "Thermal stimulator for automated rodent pain testing",
    affiliation: "Senior design capstone, CCNY",
    period: "Aug 2025 – May 2026",
    visual: {
      src: "/images/thermal-stimulator.jpg",
      alt: "Labeled CAD breakdown of the thermal stimulator: probe assembly with ceramic heater and soldering-iron tip, K-type thermocouple, waterproof magnetic-mount housing, Peltier air-cooling chamber, and Arduino control-stack housing.",
      width: 1600,
      height: 678,
    },
    description:
      "A thermal-stimulus module for Tactorum's [Automated Reproducible Mechano-Stimulator](https://tactorum.com) that runs rodent thermal pain tests from 30 to 60 °C. I designed and validated its closed-loop PID temperature controller, which holds ±0.5 °C.",
    tags: ["Embedded systems", "PID control", "Arduino", "Control systems"],
  },
];
