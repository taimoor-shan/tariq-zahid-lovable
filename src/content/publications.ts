export interface Publication {
  id: string;
  slug: string;
  year: number;
  type: "Article" | "Chapter" | "Report" | "Review";
  authors: string;
  title: string;
  venue: string;
}

export const publications = {
  eyebrow: "Publications",
  heading: "Peer-reviewed articles, chapters & reports",
  googleScholarUrl: "https://scholar.google.com/citations?user=FeacmWcAAAAJ",
  orcidUrl: "https://orcid.org/0000-0002-0733-4375",
  googleScholarLabel: "Google Scholar profile",
  orcidLabel: "ORCID record",
  list: [
    {
      id: "pub-2025-bioremediation-blue19",
      slug: "bioremediation-reactive-blue-19-serrata-marcescens",
      year: 2025,
      type: "Article" as const,
      authors:
        "Mustafa, G., Younas, A., Zahid, M. T., Kim, D. W., Jamil, I., Yadav, N., ... & Jeon, B. H.",
      title:
        "Bioremediation of reactive blue 19 dye by laccase-producing Serratia marcescens AY4 strain",
      venue: "Journal of Environmental Chemical Engineering, 13(2), 115605 (IF: 7.2)",
    },
    {
      id: "pub-2025-scorpion-venom",
      slug: "scorpion-venom-peripheral-nerve-injury",
      year: 2025,
      type: "Article" as const,
      authors: "Khan, A., Raza, C., Zahid, M. T., Faseeh ur Rehman, H., Sharif, S., & Khan, K. U.",
      title:
        "Scorpion (Hottentotta tamulus) venom pre-exposure delays functional recovery in mice following peripheral nerve injury",
      venue: "PLOS One, 20(8), e0330600 (IF: 2.6)",
    },
    {
      id: "pub-2024-microalgal-dyes",
      slug: "microalgal-activated-sludge-textile-dyes",
      year: 2024,
      type: "Article" as const,
      authors:
        "Mustafa, G., Zahid, M. T., Kurade, M. B., Alvi, A., Ullah, F., Yadav, N., ... & Jeon, B. H.",
      title: "Microalgal and activated sludge processing for biodegradation of textile dyes",
      venue: "Environmental Pollution, 349, 123902 (IF: 7.3)",
    },
    {
      id: "pub-2024-amoebae-chlorine",
      slug: "free-living-amoebae-chlorinated-waters",
      year: 2024,
      type: "Article" as const,
      authors:
        "Zahid, M. T., Mustafa, G., Sajid, R., Razzaq, A., Waheed, M., Khan, M. A., ... & Jeon, B. H.",
      title:
        "Surviving chlorinated waters: bleaching sensitivity and persistence of free-living amoebae",
      venue: "Environmental Science and Pollution Research, 31(35), 48073–48084",
    },
    {
      id: "pub-2024-acinetobacter-dye",
      slug: "acinetobacter-baumannii-reactive-blue-224",
      year: 2024,
      type: "Article" as const,
      authors:
        "Ullah, F., Mustafa, G., Zahid, M. T., Jamil, I., Abbas, S. Z., Jeon, B. H., ... & Rafatullah, M.",
      title:
        "Role of Acinetobacter baumannii in decolorization of reactive blue 224 dye and functional analysis of azoreductase gene",
      venue: "Journal of King Saud University – Science, 36(7), 103279 (IF: 3.6)",
    },
    {
      id: "pub-2024-vermamoeba",
      slug: "vermamoeba-vermiformis-swimming-pools-lahore",
      year: 2024,
      type: "Article" as const,
      authors:
        "Zahid, M. T., Chayyan, A., Ullah, A., Razzaq, A., Sajid, R., Ikhlaq, A., Khan, K. U., & Mustafa, G.",
      title:
        "Isolation and characterization of Vermamoeba vermiformis from swimming pools in Lahore, Pakistan",
      venue: "Bioscientific Review, 6(4), 13–27",
    },
    {
      id: "pub-2023-iput-phycoremediation",
      slug: "integrated-phycoremediation-ultrasonic-pharmaceuticals",
      year: 2023,
      type: "Article" as const,
      authors:
        "Kurade, M. B., Mustafa, G., Zahid, M. T., Awasthi, M. K., Chakankar, M., Pollmann, K., ... & Jeon, B. H.",
      title:
        "Integrated phycoremediation and ultrasonic-irradiation treatment (iPUT) for the enhanced removal of pharmaceutical contaminants in wastewater",
      venue: "Chemical Engineering Journal, 455, 140884 (IF: 16.7)",
    },
    {
      id: "pub-2023-azoreductase",
      slug: "molecular-characterization-azoreductase-dye-decolorization",
      year: 2023,
      type: "Article" as const,
      authors:
        "Mustafa, G., Zahid, M. T., Kurade, M. B., Patil, S. M., Shakoori, F. R., Shafiq, Z., ... & Jeon, B. H.",
      title:
        "Molecular characterization of azoreductase and its potential for the decolorization of Remazol Red R and Acid Blue 29",
      venue: "Environmental Pollution, 335, 122253 (IF: 7.3)",
    },
    {
      id: "pub-2022-paramecium-dyes",
      slug: "paramecium-caudatum-textile-azo-dyes",
      year: 2022,
      type: "Article" as const,
      authors:
        "Ramzan, U., Shakoori, F. R., Zahid, M. T., Majeed, W., Zahra, I., Abbas, S. Z., ... & Mutery, A. A.",
      title:
        "Biodegradation and decolorization of textile azo dyes by Paramecium caudatum isolated from industrial wastewater",
      venue: "Water (Switzerland), 14(21), 3553 (IF: 3.5)",
    },
    {
      id: "pub-2021-klebsiella-dye",
      slug: "klebsiella-pneumoniae-disperse-blue-284",
      year: 2021,
      type: "Article" as const,
      authors: "Mustafa, G., Zahid, M. T., Ali, S., Abbas, S. Z., & Rafatullah, M.",
      title:
        "Biodegradation and discoloration of disperse blue-284 textile dye by Klebsiella pneumoniae GM-04 bacterial isolate",
      venue: "Journal of King Saud University – Science, 33, 101442 (IF: 3.8)",
    },
    {
      id: "pub-2020-lead-toxicity",
      slug: "dose-duration-lead-acetate-chicks",
      year: 2020,
      type: "Article" as const,
      authors:
        "Hussain, S., Ali, S., Mumtaz, S., Shakir, H. A., Ahmad, F., Tahir, H. M., ... & Zahid, M. T.",
      title: "Dose and duration-dependent toxicological evaluation of lead acetate in chicks",
      venue: "Environmental Science and Pollution Research, 27(13), 15149–15164 (IF: 5.2)",
    },
    {
      id: "pub-2020-scorpion-venom-review",
      slug: "scorpion-venom-applications-review",
      year: 2020,
      type: "Review" as const,
      authors: "Tobassum, S., Tahir, H. M., Arshad, M., Zahid, M. T., Ali, S., & Ahsan, M. M.",
      title: "Nature and applications of scorpion venom: an overview",
      venue: "Toxin Reviews, 39(3), 214–225 (IF: 3.2)",
    },
    {
      id: "pub-2020-sericin-nanoparticles",
      slug: "sericin-conjugated-silver-nanoparticles-antimicrobial",
      year: 2020,
      type: "Article" as const,
      authors:
        "Tahir, H. M., Saleem, F., Ali, S., Ain, Q. U., Fazal, A., Summer, M., ... & Zahid, M. T.",
      title:
        "Synthesis of sericin-conjugated silver nanoparticles and their potential antimicrobial activity",
      venue: "Journal of Basic Microbiology, 60(5), 458–467 (IF: 2.7)",
    },
    {
      id: "pub-2018-scorpion-venom-milking",
      slug: "milking-method-scorpion-venom-production",
      year: 2018,
      type: "Article" as const,
      authors: "Tobassum, S., Tahir, H. M., Zahid, M. T., Gardner, Q. A., & Ahsan, M. M.",
      title: "Effect of milking method, diet, and temperature on venom production in scorpions",
      venue: "Journal of Insect Science, 18(4), 1–7 (IF: 2.0)",
    },
    {
      id: "pub-2018-tetrahymena-copper",
      slug: "tetrahymena-farahensis-copper-metallothionein",
      year: 2018,
      type: "Article" as const,
      authors: "Zahid, M. T., Shakoori, F. R., Zulfiqar, S., Al-Ghanim, K. A., & Shakoori, A. R.",
      title:
        "Growth characteristics, metal uptake and expression analysis of copper metallothionein in a newly reported ciliate, Tetrahymena farahensis",
      venue: "Pakistan Journal of Zoology, 50(3), 1171–1181 (IF: 0.7)",
    },
    {
      id: "pub-2016-copper-metallothionein",
      slug: "copper-metallothionein-gene-tetrahymena-farahensis",
      year: 2016,
      type: "Article" as const,
      authors:
        "Zahid, M. T., Shakoori, F. R., Zulfiqar, S., Ahmed, I., Al-Ghanim, K., Mehboob, S., & Shakoori, A. R.",
      title:
        "Molecular characterization of a copper metallothionein gene from a ciliate Tetrahymena farahensis",
      venue: "Journal of Cellular Biochemistry, 117, 1843–1854 (IF: 4.5)",
    },
    {
      id: "pub-2014-tetrahymena-new-species",
      slug: "tetrahymena-farahensis-new-ciliate-species",
      year: 2014,
      type: "Article" as const,
      authors: "Zahid, M. T., Shakoori, F. R., Zulfiqar, S., Jahan, N., & Shakoori, A. R.",
      title:
        "A new ciliate species, Tetrahymena farahensis, isolated from industrial wastewater and its phylogenetic relationship with other members of the genus Tetrahymena",
      venue: "Pakistan Journal of Zoology, 46(5), 1433–1445 (IF: 0.7)",
    },
    {
      id: "pub-2014-arsenic-bacteria",
      slug: "arsenic-resistant-bacteria-wastewater",
      year: 2014,
      type: "Article" as const,
      authors:
        "Abbas, S. Z., Riaz, M., Ramzan, N., Zahid, M. T., Shakoori, F. R., & Rafatullah, M.",
      title: "Isolation and characterization of arsenic resistant bacteria from wastewater",
      venue: "Brazilian Journal of Microbiology, 45(4), 1309–1315 (IF: 2.2)",
    },
    {
      id: "pub-2025-bioreactors-bioethanol-chapter",
      slug: "novel-bioreactors-lignocellulose-bioethanol",
      year: 2025,
      type: "Chapter" as const,
      authors:
        "Mustafa, G., Alvi, A., Batool, S. T., Ilyas, H., Zahid, M. T., Jeon, B. H., ... & Rafatullah, M.",
      title:
        "Design of novel bioreactors for efficient bioconversion of lignocellulose into bioethanol",
      venue: "In: Biofuels and Sustainability (Chapter 24), pp. 395–421. Elsevier",
    },
    {
      id: "pub-2025-mutations-chapter",
      slug: "mutations-and-mechanisms-gene-manipulation",
      year: 2025,
      type: "Chapter" as const,
      authors: "Zahid, M. T., Ramzan, H., Mustafa, G., Shakoori, F. R., & Bhat, T. A.",
      title: "Mutations and mechanisms",
      venue:
        "In: Principles of Gene Manipulation and Genomics (Chapter 10), pp. 185–198. CRC Press / Apple Academic Press",
    },
    {
      id: "pub-2023-bioremediation-textile-chapter",
      slug: "sustainable-bioremediation-textile-wastewater",
      year: 2023,
      type: "Chapter" as const,
      authors: "Mustafa, G., Zahid, M. T., Ullah, F., Zia, I., Younas, A., Batool, T., & Zahid, I.",
      title: "Sustainable bioremediation of textile wastewater using bacterial treatment approach",
      venue:
        "In: Current Developments in Bioengineering and Biotechnology (Chapter 11), pp. 339–370. Elsevier",
    },
    {
      id: "pub-2022-bacterial-eps-chapter",
      slug: "bacterial-extracellular-polymeric-substances-dye-degradation",
      year: 2022,
      type: "Chapter" as const,
      authors: "Mustafa, G., Zahid, M. T., Ihsan, S., Zia, I., Abbas, S. Z., & Rafatullah, M.",
      title: "Bacterial extracellular polymeric substances for degradation of textile dyes",
      venue:
        "In: Polymer Technology in Dye-containing Wastewater (Chapter 7), pp. 175–191. Springer",
    },
  ] as Publication[],
};
