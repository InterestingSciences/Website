/* =====================================================================
   BLOG POSTS
   To add a post: copy one whole block, from { to }, paste it at the TOP
   of the list (just below the line  window.SITE_DATA.posts = [ ), and
   change the text. Keep the comma after each }.
   Write text between backticks `like this`, so you can freely use
   apostrophes and "quote marks" inside it.

   id           short unique name, lowercase with hyphens (used in the link)
   sample       true shows a "Sample" label. Use false for real posts.
   date         `YYYY-MM-DD` or `[Publish date]`
   category     Astronomy, Physics, Chemistry, Biology, Technology or Environment
   readingTime  leave `` and the site works it out from the body
   cover        picture shown on the card and at the top of the post, or null:
                { src: `assets/images/blog/photo.jpg`, alt: `What it shows`, credit: `Who made it, licence` }
   body         the article, one item per line, separated by commas:
                `A paragraph.`
                `## A subheading`
                [ `First bullet`, `Second bullet` ]
                { src: `assets/images/blog/photo.jpg`, alt: `What it shows`, caption: `Caption`, credit: `Credit` }
                { gallery: [ { src: `...`, alt: `...`, caption: `Name`, credit: `Credit` }, { ... } ] }   (a row of small portraits)
   references   [ { text: `Author, title, publisher`, url: `https://...` } ]
   ===================================================================== */
window.SITE_DATA = window.SITE_DATA || {};
window.SITE_DATA.posts = [
  {
    id: `nobel-prizes-2026`,
    sample: false,
    title: `The 2026 Nobel Prizes: ten laureates and the ideas behind their work`,
    author: `Interesting Sciences`,
    date: `2026-12-10`,
    category: `Physics`,
    readingTime: `6 min read`,
    summary: `Ten people received the 2026 Nobel Prizes. Here is what each prize recognises, explained in plain language, from neutrinos caught in Antarctic ice to the economics of steadier prices.`,
    cover: { src: `assets/images/blog/nobel-2026/nobel-10-poster.jpg`, alt: `Poster titled Nobel Ten for 2026, showing the ten 2026 Nobel laureates with the prize citations for Physics, Chemistry, Medicine, Economics, Literature and Peace`, credit: `Interesting Sciences poster. Portraits: [add credit]` },
    body: [
      `Every year on 10 December, the anniversary of Alfred Nobel's death in 1896, the Nobel Prize award ceremony is held in Stockholm, and the Peace Prize is presented in Oslo. In 2026, ten laureates share six prizes. A full prize is worth SEK 12 million, and it is divided when more than one person shares it. This post explains, in plain language, what each prize recognises.`,
      `## Physics: catching ghost particles in Antarctic ice`,
      `The Nobel Prize in Physics 2026 went to Francis Halzen, in full, "for decisive contributions to the IceCube Neutrino Observatory and the discovery of high-energy neutrinos of astrophysical origin".`,
      { gallery: [
        { src: `assets/images/blog/nobel-2026/halzen.jpg`, alt: `Portrait of Francis Halzen`, caption: `Francis Halzen`, credit: `[Add image source and credit]` }
      ] },
      `Neutrinos are particles with no electric charge and a tiny mass. They rarely interact with ordinary matter, so they travel across the universe almost undisturbed. Because they pass through nearly everything, catching even a few needs an enormous volume of clear material. Halzen proposed using a cubic kilometre of deep, clear ice at the South Pole, with thousands of light sensors buried beneath the surface. When a rare high-energy neutrino hits an atomic nucleus in the ice, it produces a faint flash of blue light, which the sensors turn into electrical signals.`,
      `The result is a new way of looking at the sky. Unlike light, neutrinos are not blocked by dust or matter, so they can carry news from regions near supermassive black holes and active galaxies, such as NGC 1068.`,
      `## Chemistry: molecules that copy themselves`,
      `Henri B. Kagan and Kenso Soai share the Nobel Prize in Chemistry 2026, half each, "for the discovery of non-linear effects and autocatalysis in asymmetric organic synthesis".`,
      { gallery: [
        { src: `assets/images/blog/nobel-2026/kagan.jpg`, alt: `Portrait of Henri B. Kagan`, caption: `Henri B. Kagan`, credit: `[Add image source and credit]` },
        { src: `assets/images/blog/nobel-2026/soai.jpg`, alt: `Portrait of Kenso Soai`, caption: `Kenso Soai`, credit: `[Add image source and credit]` }
      ] },
      `Many molecules exist in two forms that are mirror images of each other, like a left and a right hand. This property is called chirality. Ordinary chemical reactions make an equal mix of both forms, yet living things use almost only one form. In 1986, Kagan found non-linear effects: a catalyst containing only a small excess of one form produced a product with a much larger excess than expected. In 1995, Soai discovered a reaction in which the product acts as its own catalyst. It speeds up the making of more copies of itself and holds back its mirror image. Starting from a tiny imbalance, the reaction can amplify one form until it makes up over 99.5% of the product.`,
      `This matters for medicine, because the two mirror forms of a drug can act very differently in the body. It also offers a clue to how the single handedness of life could have arisen.`,
      `## Physiology or Medicine: switching on brain cells with light`,
      `Karl Deisseroth, Peter Hegemann and Georg Nagel share the Nobel Prize in Physiology or Medicine 2026, one third each, "for their discoveries concerning light-gated ion channels and optogenetics".`,
      { gallery: [
        { src: `assets/images/blog/nobel-2026/deisseroth.jpg`, alt: `Portrait of Karl Deisseroth`, caption: `Karl Deisseroth`, credit: `[Add image source and credit]` },
        { src: `assets/images/blog/nobel-2026/hegemann.jpg`, alt: `Portrait of Peter Hegemann`, caption: `Peter Hegemann`, credit: `[Add image source and credit]` },
        { src: `assets/images/blog/nobel-2026/nagel.jpg`, alt: `Portrait of Georg Nagel`, caption: `Georg Nagel`, credit: `[Add image source and credit]` }
      ] },
      `Nerve cells communicate with electrical impulses, which arise when charged particles called ions flow through tiny pores in the cell membrane, known as ion channels. While studying how the green alga Chlamydomonas reinhardtii swims towards light, Hegemann and Nagel discovered light-activated proteins called channelrhodopsins. When blue light hits one, it opens a pore and lets ions rush in. In 2003, they placed the gene into frog egg cells and showed that light alone could trigger electrical currents in cells that are not algae.`,
      `Deisseroth then moved the gene into mammalian nerve cells. In 2005, pulses of blue light fired signals in cultured rat neurons, and in 2007 thin optical fibres were used to control specific brain circuits and behaviour in living mice. The method is called optogenetics. It lets scientists find which cells govern memory, movement, fear and appetite. Researchers are also using it in efforts to restore vision and to improve cochlear implants.`,
      `Looking back, Hegemann recalled in an official Nobel interview that the first comment from the journal Science was: "An ion channel from pond scum." The 2002 and 2003 channelrhodopsin papers were also co-authored with the Indian researcher Suneel Kateriya, as noted by the Nobel Prize website.`,
      `## Economic Sciences: how economies can be steadied`,
      `Robert E. Hall and Michael Woodford share the Prize in Economic Sciences in Memory of Alfred Nobel 2026, half each, "for microeconomic foundations of macroeconomic stabilisation".`,
      { gallery: [
        { src: `assets/images/blog/nobel-2026/hall.jpg`, alt: `Portrait of Robert E. Hall`, caption: `Robert E. Hall`, credit: `[Add image source and credit]` },
        { src: `assets/images/blog/nobel-2026/woodford.jpg`, alt: `Portrait of Michael Woodford`, caption: `Michael Woodford`, credit: `[Add image source and credit]` }
      ] },
      `Macroeconomics studies how a whole economy grows, slows down or faces rising prices. Stabilisation policy means actions such as central bank interest-rate decisions that aim to smooth out booms and recessions. In the 1970s, older models failed because they relied on past statistical patterns and did not account for how households and businesses actually make choices. In 1978, Hall showed that forward-looking households base their spending on what they expect their future income to be, so their spending changes unpredictably only when unexpected news arrives. Woodford later combined this with how firms set prices and adjust production, creating tractable New Keynesian models. These models show how central banks can steady inflation and employment by managing interest rates and clearly explaining their future plans.`,
      `This prize was not in Alfred Nobel's will. It was established in 1968 by Sweden's central bank, Sveriges Riksbank, and first awarded in 1969.`,
      `## Literature and Peace`,
      `The Nobel Prize in Literature 2026 was awarded to the Canadian poet and classicist Anne Carson "for her bold and inventive oeuvre that, in playful dialogue with the classical tradition, has created new forms for contemporary literature". Her work blends poetry, essays, translation and verse novels, rooted in ancient Greek texts, and includes Autobiography of Red, Nox and Wrong Norma. Asked how she begins writing, she said: "I start in the middle."`,
      { gallery: [
        { src: `assets/images/blog/nobel-2026/carson.jpg`, alt: `Portrait of Anne Carson`, caption: `Anne Carson`, credit: `[Add image source and credit]` },
        { src: `assets/images/blog/nobel-2026/pillay.jpg`, alt: `Portrait of Navanethem "Navi" Pillay`, caption: `Navanethem "Navi" Pillay`, credit: `[Add image source and credit]` }
      ] },
      `The Nobel Peace Prize 2026 went to Navanethem "Navi" Pillay "for her efforts to promote peace and international law". Born in Durban, South Africa, she is an international jurist who has served in major human rights and legal institutions. After the announcement she said: "I know it's a personal award, but for me, it's for all the institutions I served on as well, all the people I worked for."`,
      `## A wider view`,
      `Between 1901 and 2026, 639 Nobel Prizes have been awarded to 1,036 laureates, which represent 1,000 individuals and 28 organisations, according to the official Nobel Prize website on 10 December 2026. Together, the 2026 prizes range from particles that cross the universe to the thinking behind steadier economies, a reminder that science and learning are shared work. Watch our Nobel Prize ceremony live stream on the Interesting Sciences YouTube channel.`
    ],
    references: [
      { text: `The Nobel Prize, All Nobel Prizes 2026`, url: `https://www.nobelprize.org/all-nobel-prizes-2026/` },
      { text: `The Nobel Prize, Press release: Nobel Prize in Physics 2026`, url: `https://www.nobelprize.org/prizes/physics/2026/press-release/` },
      { text: `The Nobel Prize, Popular information: Physics 2026`, url: `https://www.nobelprize.org/prizes/physics/2026/popular-information/` },
      { text: `The Nobel Prize, Press release: Nobel Prize in Chemistry 2026`, url: `https://www.nobelprize.org/prizes/chemistry/2026/press-release/` },
      { text: `The Nobel Prize, Popular information: Chemistry 2026`, url: `https://www.nobelprize.org/prizes/chemistry/2026/popular-information/` },
      { text: `The Nobel Prize, Press release: Nobel Prize in Physiology or Medicine 2026`, url: `https://www.nobelprize.org/prizes/medicine/2026/press-release/` },
      { text: `The Nobel Prize, Popular information: Physiology or Medicine 2026`, url: `https://www.nobelprize.org/prizes/medicine/2026/popular-information/` },
      { text: `The Nobel Prize, Interview with Peter Hegemann, 5 October 2026`, url: `https://www.nobelprize.org/prizes/medicine/2026/hegemann/interview/` },
      { text: `The Nobel Prize, Press release: Prize in Economic Sciences 2026`, url: `https://www.nobelprize.org/prizes/economic-sciences/2026/press-release/` },
      { text: `The Nobel Prize, Popular information: Economic Sciences 2026`, url: `https://www.nobelprize.org/prizes/economic-sciences/2026/popular-information/` },
      { text: `The Nobel Prize, Press release: Nobel Prize in Literature 2026`, url: `https://www.nobelprize.org/prizes/literature/2026/press-release/` },
      { text: `The Nobel Prize, Nobel Prize lessons: Literature 2026`, url: `https://www.nobelprize.org/educational/nobel-prize-lessons/text-for-students-literature-2026/` },
      { text: `The Nobel Prize, Navanethem Pillay: Facts`, url: `https://www.nobelprize.org/prizes/peace/2026/pillay/facts/` },
      { text: `The Nobel Prize, Interview with Navi Pillay, 9 October 2026`, url: `https://www.nobelprize.org/prizes/peace/2026/pillay/interview/` },
      { text: `The Nobel Prize, Nobel Prize facts`, url: `https://www.nobelprize.org/prizes/facts/nobel-prize-facts/` },
      { text: `The Nobel Prize, About the Nobel Prize`, url: `https://www.nobelprize.org/about-the-nobel-prize/` },
      { text: `The Nobel Prize, The 2026 Nobel Prize is increased by SEK 1 million`, url: `https://www.nobelprize.org/press-release/the-2026-nobel-prize-is-increased-by-sek-1-million/` }
    ]
  },
  {
    id: `sample-astronomy`,
    sample: true,
    title: `[Astronomy post title]`,
    author: `[Author name]`,
    date: `[Publish date]`,
    category: `Astronomy`,
    readingTime: `[Reading time]`,
    summary: `[One or two sentences that tell readers what this post explains.]`,
    cover: null,
    body: [
      `[Opening paragraph: introduce the question this post answers and why it is interesting.]`,
      `## [First subheading]`,
      `[Explain the main idea in plain language.]`,
      { src: ``, alt: `[What the image shows]`, caption: `[Image caption]`, credit: `[Image credit and licence]` },
      `## [Second subheading]`,
      [ `[First key point]`, `[Second key point]`, `[Third key point]` ],
      `[Closing paragraph.]`
    ],
    references: [ { text: `[Reference: author, title, publisher, year]`, url: `` } ]
  },
  {
    id: `sample-physics`,
    sample: true,
    title: `[Physics post title]`,
    author: `[Author name]`,
    date: `[Publish date]`,
    category: `Physics`,
    readingTime: `[Reading time]`,
    summary: `[One or two sentences that tell readers what this post explains.]`,
    cover: null,
    body: [
      `[Opening paragraph.]`,
      `## [Subheading]`,
      `[Explanation.]`,
      { src: ``, alt: `[What the image shows]`, caption: `[Image caption]`, credit: `[Image credit and licence]` }
    ],
    references: [ { text: `[Reference: author, title, publisher, year]`, url: `` } ]
  },
  {
    id: `sample-biology`,
    sample: true,
    title: `[Biology post title]`,
    author: `[Author name]`,
    date: `[Publish date]`,
    category: `Biology`,
    readingTime: `[Reading time]`,
    summary: `[One or two sentences that tell readers what this post explains.]`,
    cover: null,
    body: [ `[Opening paragraph.]`, `## [Subheading]`, `[Explanation.]` ],
    references: [ { text: `[Reference: author, title, publisher, year]`, url: `` } ]
  }
];