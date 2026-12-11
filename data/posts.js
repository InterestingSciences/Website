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
    id: `geminid-meteor-shower-2026`,
    sample: false,
    title: `Geminid meteor shower 2026: peak time, what to expect and how to watch`,
    author: `Interesting Sciences`,
    date: `2026-12-11`,
    category: `Astronomy`,
    readingTime: `6 min read`,
    summary: `The Geminids peak on the nights of 13 to 14 and 14 to 15 December 2026, with a thin crescent Moon that sets early. Here is when to look, what you will really see, and how to photograph it.`,
    cover: { src: `assets/images/blog/geminid-2026/cover.jpg`, alt: `Bright Geminid meteors streaking across a dark star-filled sky above a rural horizon`, credit: `AI-generated illustration` },
    body: [
      `Every December, the night sky puts on one of its best shows of the year: the Geminid meteor shower. It is described by both the International Meteor Organization (IMO) and the American Meteor Society as the most dependable, highest-rate annual meteor shower. In 2026 the timing is good, because the Moon is a thin crescent that sets early in the evening and leaves the rest of the night dark.`,
      { src: `assets/images/blog/geminid-2026/meteors-sky.jpg`, alt: `Several Geminid meteors streaking across a dark star-filled sky above a quiet horizon`, caption: `Multiple Geminid meteors streak across a dark December sky.`, credit: `AI-generated illustration` },
      `## Quick facts`,
      [
        `Active dates: 4 to 20 December 2026`,
        `Best nights: 13 to 14 December and 14 to 15 December`,
        `Predicted maximum: 14 December at 14:00 UTC, which is 7:30 PM IST`,
        `Best viewing time: about 10:00 PM to 4:00 AM local time, with the highest counts around 2:00 to 3:00 AM`,
        `Theoretical maximum (ZHR): about 120 to 150 meteors per hour`,
        `Realistic rate under dark skies: about 40 to 50 meteors per hour (NASA), and about 15 to 30 from a suburb`,
        `Parent body: asteroid 3200 Phaethon`,
        `Speed: about 35 km/s`
      ],
      `## When is the peak?`,
      `The IMO predicts the maximum at about 14:00 UTC on Monday 14 December. In India that is 7:30 PM IST, which falls in the evening, before Gemini is high in the sky. This is not a problem. The Geminids do not spike and fade within minutes. Earth passes through a broad stream of debris, and the peak lasts around 10 to 12 hours, so both the night of Sunday 13 to Monday 14 December and the night of Monday 14 to Tuesday 15 December are good. The first night has the earlier moonset. The second remains busy after the maximum. Pick whichever night has the clearer sky near you.`,
      `## Why 2026 is a good year`,
      `Moonlight is the biggest enemy of meteor watching. The New Moon was on 9 December, so during the peak the Moon is a waxing crescent, roughly 12 to 20 per cent lit. Across India it sets at about 9 PM IST on 13 December and roughly an hour later on 14 December. The exact time depends on your city, so check a local moonrise and moonset table. After moonset the sky stays dark until dawn.`,
      { src: `assets/images/blog/geminid-2026/crescent-moon.jpg`, alt: `Thin crescent Moon low above a dark western horizon at twilight`, caption: `A slender crescent Moon sets early, leaving the peak hours dark.`, credit: `AI-generated illustration` },
      `## A shower from an asteroid`,
      `Most meteor showers come from comets, which shed dust and ice as they near the Sun. The Geminids are different. Their parent is 3200 Phaethon, a rocky object about 5.8 km wide, discovered in October 1983 by NASA's Infrared Astronomical Satellite (IRAS). It is classed as an Apollo asteroid and follows a 524-day orbit that takes it to about 20.9 million km from the Sun, well inside the orbit of Mercury.`,
      { src: `assets/images/blog/geminid-2026/phaethon.jpg`, alt: `Rocky asteroid 3200 Phaethon lit by the Sun while shedding dust and gas`, caption: `Artist concept of the sun-grazing asteroid 3200 Phaethon.`, credit: `AI-generated illustration` },
      `The heat at that distance cracks and crumbles its surface. NASA's STEREO and SOHO spacecraft also saw Phaethon grow a faint tail near the Sun, which turned out to be made of sodium gas rather than ordinary ice and dust. This is why Phaethon is sometimes called a "rock comet". Japan's planned DESTINY+ mission aims to study it up close.`,
      `The shower has also changed over time. It was first recorded in the mid-1800s as a weak shower of about 10 to 20 meteors an hour. The pull of Jupiter has since moved the debris stream closer to Earth's orbit, and the shower has become much stronger.`,
      { src: `assets/images/blog/geminid-2026/earth-debris.jpg`, alt: `Orbital view of Earth's night side passing through a stream of tiny meteoroids`, caption: `Every December, Earth crosses Phaethon's debris stream. Artist concept.`, credit: `AI-generated illustration` },
      `## What will you really see?`,
      `You may read that the Geminids give "150 meteors an hour". That number is the Zenithal Hourly Rate (ZHR). It is a standard measure that assumes perfectly dark skies and a radiant directly overhead. In 2026, only observers near Hawaii have the radiant at the zenith at the time of maximum. For most people, NASA gives a realistic peak rate of 40 to 50 meteors an hour under dark skies, which is still almost one a minute. From a light-polluted suburb, expect roughly 15 to 30 an hour. In a bright city centre you may see only the brightest few.`,
      `Geminids enter the atmosphere at about 35 km/s, around half the speed of the Perseids. Their grains are denser than comet dust, so they travel deeper and often make bright fireballs. Colours depend on what is burning up and on the air around it:`,
      [
        `White and yellow: the most common, linked to sodium and iron`,
        `Green: linked to magnesium`,
        `Orange or faint red: linked to heated nitrogen and oxygen in the air`
      ],
      { src: `assets/images/blog/geminid-2026/fireball.jpg`, alt: `Bright Geminid fireball leaving a green and orange trail across a starry winter sky`, caption: `Dense rocky grains can make vivid green and gold fireballs.`, credit: `AI-generated illustration` },
      `## Where to look`,
      `If you trace the meteors backwards, their paths meet near the bright star Castor in the constellation Gemini, the Twins. This point is called the radiant. In mid-December Gemini rises in the north-east soon after sunset, climbs through the evening, and is almost overhead at about 2:00 AM from India and other northern mid-latitudes. From the Southern Hemisphere Gemini stays lower toward the northern horizon, so the rate is lower, roughly one-third to one-half of what northern observers see, but the show is still worth watching after midnight.`,
      { src: `assets/images/blog/geminid-2026/gemini-radiant.jpg`, alt: `Winter starfield looking east-north-east where the constellation Gemini rises`, caption: `Meteors appear to radiate from near Castor in Gemini. Not an exact star chart.`, credit: `AI-generated illustration` },
      `You do not need to stare at the radiant. Meteors close to it look short because they are coming almost straight at you. Looking about 45 degrees away gives longer streaks.`,
      `## How to watch`,
      `You do not need a telescope or binoculars. They narrow your field of view, and your eyes are the best wide-angle instrument for this.`,
      [
        `Arrive about 30 minutes early. Eyes need 20 to 30 minutes in the dark to adapt, and one look at a bright phone screen resets that.`,
        `Find a dark site. In northern and western India, December nights are often clear but can bring haze or fog, so check the humidity and cloud forecast. A spot 30 to 50 km from city lights makes a big difference.`,
        `Lie back on a reclining chair, mat or blanket. Neck strain ends more sessions than cold does.`,
        `Dress warmer than you think. Sitting still at 2:00 AM feels colder than walking. Carry layers, a hot drink and a red-light torch.`
      ],
      { src: `assets/images/blog/geminid-2026/stargazers.jpg`, alt: `Two stargazers in blankets on reclining chairs watching meteors under a dark sky`, caption: `Reclining chairs, warm layers and red light make long viewing easy.`, credit: `AI-generated illustration` },
      `## Photographing the Geminids`,
      `Photography is a numbers game, so take many frames and expect to catch only some meteors. Use a sturdy tripod and aim wide.`,
      [
        `DSLR or mirrorless: a wide, fast lens (14 to 24 mm at f/1.4 to f/2.8), manual focus set to infinity on a bright star or planet, ISO 1600 to 3200, and continuous 10 to 15 second exposures with an intervalometer.`,
        `Smartphone: put it on a tripod, use Night or Pro mode, set focus to infinity, use ISO 800 to 1600, and run 10 to 20 second exposures on a repeating timer.`
      ],
      { src: `assets/images/blog/geminid-2026/camera-tripod.jpg`, alt: `Camera on a tripod aimed at a starry night sky while capturing a Geminid meteor`, caption: `A wide-angle lens on a sturdy tripod is all you need to photograph meteors.`, credit: `AI-generated illustration` },
      `## Frequently asked questions`,
      `Which night is better, 13 to 14 or 14 to 15 December? Both are good. The first has the earlier moonset and catches the rise toward the maximum. The second is still active after the 14:00 UTC maximum. Choose the one with clearer weather.`,
      `Can I see the Geminids from a city? The brightest meteors and fireballs can be seen from a dark rooftop or park away from direct street lights, but light pollution hides many of the fainter ones. Even a short drive out of town helps a lot.`,
      `Are the meteors dangerous? No. Most Geminid particles are the size of a grain of sand to a small pebble, and they burn up about 70 to 100 km above the ground, far above aircraft.`,
      `Why are they called Geminids if they come from an asteroid? Showers are named after the constellation they seem to come from. The debris comes from Phaethon, but perspective makes the parallel trails appear to radiate from Gemini.`,
      `## Look up`,
      `The Geminids need no ticket and no equipment, only an hour or two under an open sky. Set an alarm for the early hours of 14 or 15 December, carry something warm to drink, and give your eyes half an hour to adjust. If you take a photo of a meteor, share it with us on X at @SciInteresting.`
    ],
    references: [
      { text: `International Meteor Organization, Viewing the 2026 Geminid Meteor Shower (7 December 2026)`, url: `https://www.imo.net/2026/12/viewing-the-2026-geminid-meteor-shower/` },
      { text: `American Meteor Society, Viewing the 2026 Geminid Meteor Shower (7 December 2026)`, url: `https://www.amsmeteors.org/2026/12/viewing-the-2026-geminid-meteor-shower/` },
      { text: `NASA via ScienceDaily, The year's strongest meteor shower peaks this weekend with up to 50 shooting stars an hour (11 December 2026)`, url: `http://www.sciencedaily.com/releases/2026/12/261210215139.htm` },
      { text: `Time and Date, Geminids 2026: The Year's Best Meteor Shower?`, url: `https://www.timeanddate.com/news/astronomy/geminid-meteor-shower-2026` },
      { text: `Time and Date, The Moon in December 2026`, url: `https://www.timeanddate.com/news/astronomy/moon-december-2026` },
      { text: `The Planetary Society, The Geminid meteor shower 2026: How to watch`, url: `https://www.planetary.org/articles/your-guide-meteor-shower` },
      { text: `EarthSky, Mysterious 3200 Phaethon is the Geminids' parent object`, url: `https://earthsky.org/astronomy-essentials/rock-comet-3200-phaethon-geminid-meteor-shower/` },
      { text: `Space.com, The Geminid meteor shower is a cosmic mystery, and its days may be numbered (10 December 2026)`, url: `https://www.space.com/stargazing/meteor-showers/the-geminid-meteor-shower-is-a-cosmic-mystery-and-its-days-may-be-numbered` }
    ]
  },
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