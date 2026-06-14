import type { TextbookDefinition } from "."

export const AUTHORS = {
  markovg: { name: "Markov Grey", affiliation: "French Center for AI Safety (CeSIA)" },
  crsegerie: { name: "Charbel-Raphaël Segerie", affiliation: "French Center for AI Safety (CeSIA)" },
  su: { name: 'Su Cizem', affiliation: "French Center for AI Safety (CeSIA)" },
  martinet: { name: 'Charles Martinet', affiliation: "French Center for AI Safety (CeSIA)" }
}

export const TEXTBOOK_EDITIONS: TextbookDefinition[] = [
  {
    version: 'v1',
    language: 'en',
    chapters: [
      {
        docId: '1CI4EhEdzofL5yeXCg5PkwvB1uRqvAfnUNx79zxQOMvc',
        tabId: 't.0',
        authors: [AUTHORS.markovg, AUTHORS.crsegerie],
        acknowledgements: "Jeanne Salle, Charles Martinet, Vincent Corruble, Diego Dorn, Josh Thorsteinson, Jonathan Claybrough, Alejandro Acelas, Jamie Raldua Veuthey, Alexandre Variengien, Léo Dana, Angélina Gentaz, Nicolas Guillard, Leo Karoubi".split(", "),
        lecture: { url: "https://www.youtube.com/watch?v=J_iMeH1hb9M", status: "outdated" },
        facilitationGuide: "https://docs.google.com/document/d/1L32xCVUCWEsm-x8UZ3GSTgKnmBcC7rJQLLIh9wGLj40/edit?usp=sharing"
      },
      {
        docId: '1W96grP8-T7ktNahdb9ndfSHPUR4BDjiY5FNWFlObePM',
        tabId: 't.0',
        authors: [AUTHORS.markovg, AUTHORS.crsegerie],
        acknowledgements: 'Jeanne Salle, Charles Martinet, Vincent Corruble, Sebastian Gil, Alejandro Acelas, Evander Hammer, Mo Munem, Mateo Rendon, Kieron Kretschmar, Camille Berger'.split(', '),
        paper: { url: "https://arxiv.org/abs/2508.13700", status: "outdated" },
        lecture: { url: "https://www.youtube.com/watch?v=dhr4u-w75aQ", status: "outdated" },
        facilitationGuide: "https://docs.google.com/document/d/1im_i6e9xEAe-koYlurYdn26n9h7pFX2HksnRfQmWxTQ/edit?usp=sharing"
      },
      {
        docId: '1uVIoHQpkIPkfoJGojOiQ2lYEwUwcE80fzJMJ4A5JSFs',
        tabId: 't.2iafmf6rj9gc',
        authors: [AUTHORS.markovg, AUTHORS.crsegerie],
        acknowledgements: 'Alexandre Variengien, Jeanne Salle, Charles Martinet, Amaury Lorin, Alejandro Acelas, Evander Hammer, Jessica Wen, Angélina Gentaz, Jonathan Claybrough, Camille Berger, Josh Thorsteinson, Pauliina Laine'.split(', '),
        lecture: { url: 'https://www.youtube.com/watch?v=iO7Jl4xders', status: 'outdated' },
        facilitationGuide: 'https://docs.google.com/document/d/1cv0gzwSouDjckYHzV7gYbHPKhJZR6bwbJWgHzEJ604Q/edit?usp=sharing'
      },
      {
        docId: '1J1Q7YkbQbiCE8ei6MblY_M50w_9sazTCc4E1TwWMNVk',
        tabId: 't.0',
        authors: [AUTHORS.martinet, AUTHORS.markovg, AUTHORS.su, AUTHORS.crsegerie],
        acknowledgements: "Léo Karoubi, Ines Belhadj".split(', '),
        facilitationGuide: "https://docs.google.com/document/d/1tp5rpzw_gekjju-UBp8tkbbnQOuA2QzsPF_um8Z4IOU/edit?tab=t.0#heading=h.fo57hwsn3del",
        lecture: { url: "https://www.youtube.com/watch?v=FSKuDqze9es", status: "outdated" }
      },
      {
        docId: '1GLVC8Br9ZOJMc19of5ZTX83jj4f-DLQVk6GObbscQkc',
        tabId: 't.0',
        authors: [AUTHORS.markovg, AUTHORS.crsegerie],
        acknowledgements: 'Maxime Riché, Martin, Fabien Roger, Jeanne Salle, Camille Berger, Leo Karoubi'.split(', '),
        paper: { url: "https://arxiv.org/abs/2505.05541", status: "outdated" },
        facilitationGuide: "https://docs.google.com/document/d/1T-UU0FBeElX6cvbWYKpVAl3U4ivrQLHA3IdIWqWKuBA/edit?tab=t.0#heading=h.fo57hwsn3del"
      },
      {
        docId: '1y6J4Tcok7fkB62Tytvm7vQhQhp0IqkY0Aq1_-g68bT4',
        tabId: 't.0',
        authors: [AUTHORS.markovg, AUTHORS.crsegerie],
        acknowledgements: "Jeanne Salle, Oscar Heitmann, Ram Rachum, Nicolas Guillard, Camille Berger".split(', '),
        facilitationGuide: "https://docs.google.com/document/d/1JfmzGii5QG6hW8AM5WxzDBVyGc14aLV_Lc_1PkK2ZLc/edit?usp=sharing"
      },
      {
        docId: '1i6spwfldABXyXusYmtXKB_WaAKr_R9wMyEhYlgU778U',
        tabId: 't.0',
        authors: [AUTHORS.markovg],
        acknowledgements: "Charbel-Raphael Segerie, Emanuele Ascani, Jeanne Salle, Oscar Heitmann, Camille Berger, Josh Thorsteinson, Nicolas Guillard".split(', '),
        facilitationGuide: 'https://docs.google.com/document/d/1im_i6e9xEAe-koYlurYdn26n9h7pFX2HksnRfQmWxTQ/edit?tab=t.maf91lgt511f#heading=h.mkm52f849qxn'
      },
      {
        docId: '1uJKm_gAr6zqskmQeoeuCEmFjp6OHaF6YumuIysH5_HA',
        tabId: 't.0',
        authors: [AUTHORS.markovg, AUTHORS.crsegerie],
        acknowledgements: "Jeanne Salle, Chris Gerrby, Sebastian Gil, Josh Thorsteinson, Nicolas Guillard, Mateusz Bagiński, Yoann Poupart, Clément Dumas, Amaury Lorin, Mateo Rendon, Lucas Eichorn, Bogdan Ionut Cirstea, Gurvan R.".split(', '),
        facilitationGuide: 'https://docs.google.com/document/d/1DaygDSW0L5dWuJnpSjYPF2XUbW51UoBJsT1cjLYKc2w/edit?usp=sharing'
      }
    ]
  },
  {
    version: 'v1',
    language: 'no',
    chapters: [
      {
        docId: '12yEx7dJYAcdOO_W0O_9cUho-Jpk78nEvjlYo1rHlZ0M',
        tabId: 't.0',
        authors: [AUTHORS.markovg, AUTHORS.crsegerie],
        acknowledgements: [],
      },
      {
        docId: '1idA0BRfsoVEd9Hc8hdFmtS7ksv4Q8G1rai9Px_35ugw',
        tabId: 't.0',
        authors: [AUTHORS.markovg, AUTHORS.crsegerie],
        acknowledgements: [],
      },
      {
        docId: '1IS3OAgKJvNVjroLZXvzznOrOxBjH9M0Ueh0IZrasllk',
        tabId: 't.0',
        authors: [AUTHORS.markovg, AUTHORS.crsegerie],
        acknowledgements: [],
      },
      {
        docId: '1DBer_vw_JR2RukOMjjltOEklpfvJa4UM2Z6HF6-bx1I',
        tabId: 't.0',
        authors: [AUTHORS.markovg, AUTHORS.crsegerie],
        acknowledgements: [],
      },
      {
        docId: '173MAqjIr9Xz_IwlMWED3cg0e-dFikPPwOuXmBk5QsNw',
        tabId: 't.0',
        authors: [AUTHORS.markovg, AUTHORS.crsegerie],
        acknowledgements: [],
      },
      {
        docId: '14VA8H8Brj9g6gKtrE3KX0YZEND5umNwvOWl1GKgjMOc',
        tabId: 't.0',
        authors: [AUTHORS.markovg, AUTHORS.crsegerie],
        acknowledgements: [],
      }
    ]
  }
]
