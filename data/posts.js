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
    id: `winter-solstice-moon-pleiades-2026`,
    sample: false,
    title: `Winter solstice 2026 and the Moon meets the Pleiades: a guide for India`,
    author: `Interesting Sciences`,
    date: `2026-12-16`,
    category: `Astronomy`,
    readingTime: `8 min read`,
    summary: `The shortest day of the year arrives on 21 to 22 December 2026, just as a bright Moon passes close to the Pleiades. Here is what is happening, how to watch from India, and five simple activities to try.`,
    cover: { src: `assets/images/blog/solstice-2026/cover.png`, alt: `A bright gibbous Moon close to the faint Pleiades star cluster in a clear winter evening sky`, credit: `AI-generated illustration` },
    body: [
      `On 21 December 2026, India has some of the shortest daylight of the year, and that night a bright, almost full Moon passes close to the Pleiades star cluster. One event is about Earth's tilt, the other is about the night sky. Together they are a good reason to step outside for a lesson in astronomy.`,
      `## Quick facts`,
      [
        `Winter solstice moment: 21 December 2026 at 20:50 UTC, which is 2:20 AM IST on 22 December`,
        `Shortest day in India: around 21 to 22 December`,
        `Moon: waxing gibbous, about 92 per cent lit. The Full Moon follows on 24 December`,
        `Moon and Pleiades: closest approach, as seen from the centre of Earth, on 21 December at 11:53 UTC (5:23 PM IST), about 0°56′ apart`,
        `Best time to look from India: after dark on 21 December, about 7:30 to 11:30 PM IST`,
        `What you need: your eyes, and binoculars if you have them`
      ],
      `## The solstice is a moment, not a whole day`,
      `Astronomers define the December solstice as the instant when the Sun reaches its southernmost point in the sky and Earth's North Pole is tilted as far away from the Sun as it ever gets. In 2026 that instant is 20:50 UTC on 21 December. India is 5 hours 30 minutes ahead of UTC, so here it falls at 2:20 AM on 22 December. The shortest day in India is therefore the one around that moment, 21 to 22 December.`,
      `At that instant the Sun is directly overhead at noon along the Tropic of Capricorn, at 23.4 degrees south latitude. This is the farthest south the Sun ever goes. Then it turns back north.`,
      `## How short is the day in India?`,
      `The day length on 21 December, with sunrise and sunset in IST, is:`,
      [
        `Chennai: about 11 h 21 min (6:26 AM to 5:47 PM)`,
        `Mumbai: about 10 h 59 min (7:06 AM to 6:06 PM)`,
        `Kolkata: about 10 h 45 min (6:11 AM to 4:56 PM)`,
        `Ahmedabad: about 10 h 43 min (7:15 AM to 5:59 PM)`,
        `Delhi: about 10 h 19 min (7:09 AM to 5:28 PM)`,
        `Srinagar: about 9 h 52 min (7:32 AM to 5:25 PM)`
      ],
      `The further north you are, the bigger the change from summer. On 21 June 2026, Srinagar has about 14 h 25 min of daylight, which is around 4.5 hours more than now. Chennai has about 12 h 54 min, only about 1.5 hours more.`,
      `Notice that Kolkata and Ahmedabad have almost the same day length, but their sunrises differ by about an hour. The whole country keeps one clock, IST, even though the two cities are about 16 degrees apart in longitude.`,
      `## Why the earliest sunset is not on the shortest day`,
      `Many people expect the earliest sunset and the latest sunrise to fall on the shortest day. They do not. In Delhi the earliest sunset is in early December, and the latest sunrise does not come until early January. The reason is that our clocks run on an even 24-hour day, while the real solar day, from one solar noon to the next, changes a little through the year. This is caused by Earth's slightly oval orbit and by its tilt, and the combined effect is called the equation of time. In December, solar noon drifts later by a few seconds every day, so sunsets start getting later before the solstice, and sunrises keep getting later after it.`,
      `## Tilt, not distance, makes the seasons`,
      `Earth's axis is tilted by about 23.4 degrees, and it keeps pointing in the same direction in space, toward Polaris, all year. In December the North Pole leans away from the Sun. Sunlight reaches the Northern Hemisphere at a shallower angle, so the same energy spreads over a bigger area, and the days are shorter. That is winter.`,
      `A common myth says seasons come from Earth's distance from the Sun. In fact Earth is closest to the Sun in early January, at about 147 million km, and farthest in early July, at about 152 million km. We are nearly at our closest during Northern Hemisphere winter.`,
      { src: `assets/images/blog/solstice-2026/tilt.png`, alt: `Earth seen from space with its axis tilted, the Northern Hemisphere leaning away from the Sun`, caption: `Earth's tilted axis, not its distance from the Sun, makes the seasons. Concept image.`, credit: `AI-generated illustration` },
      `The low Sun also gives long shadows. At solar noon on 21 December in Ahmedabad, the Sun is only about 43.6 degrees above the southern horizon, and the noon shadows are the longest of the year.`,
      { src: `assets/images/blog/solstice-2026/shadow.png`, alt: `A stick standing upright on open ground casting a long shadow in low winter sunlight`, caption: `Low winter sunlight makes the longest noon shadows of the year.`, credit: `AI-generated illustration` },
      `## The Moon meets the Pleiades`,
      `The Pleiades, also called M45 or the Seven Sisters, is an open star cluster in the constellation Taurus. It is about 430 to 444 light-years away and formed only about 100 to 125 million years ago, which is young for a star cluster. It has over a thousand stars, but under dark skies most people see only five to seven of them.`,
      `In Indian astronomy the cluster is Krittika, the third of the 27 nakshatras. In Hindu tradition it is linked with the six celestial mothers who nurtured Kartikeya, also known as Murugan, and with the festival of Karthigai Deepam in southern India. These stories are traditional, not scientific, but they show how long people have watched this cluster.`,
      { src: `assets/images/blog/solstice-2026/pleiades.png`, alt: `The Pleiades star cluster, bright blue-white stars with faint blue nebulosity`, caption: `The Pleiades (M45), also known as Krittika and the Seven Sisters.`, credit: `AI-generated illustration` },
      `On 21 December a waxing gibbous Moon, about 92 per cent lit, passes close to the cluster. Its closest approach as seen from Earth's centre is at 5:23 PM IST, before it gets dark in India. So you will watch the Moon sit near the Pleiades through the evening. Look toward Taurus, high in the eastern sky after sunset. The bright orange star Aldebaran and the V-shaped Hyades cluster are close by.`,
      `The bright Moon will wash out the fainter stars of the Pleiades. Expect to see the Moon clearly, and the cluster only as a faint smudge unless you shield the Moon or use binoculars.`,
      `In some parts of the world the Moon will actually cover some of the stars, which is called an occultation. We could not verify whether this will be visible from any Indian city. Use a free planetarium app such as Stellarium, set to your own location, instead of expecting it.`,
      `## How to watch`,
      [
        `Start after dark, from about 7:30 PM IST. The Moon and the cluster stay high in the sky through the evening.`,
        `Block the Moon with your outstretched thumb, the edge of a building or a tree branch. This helps your eyes see the cluster.`,
        `Use binoculars (7×50 or 10×50 is ideal). They show the cluster, which is about 2 degrees wide, and many more blue-white stars. Keep the Moon just outside the edge of the view to reduce glare.`,
        `With a telescope, use your lowest-power, widest-field eyepiece. High magnification shows only a tiny part of the cluster.`,
        `In north India and the Gangetic plain, fog and haze are common in late December. Choose an open rooftop or field outside the city, and watch between about 8 and 10:30 PM before the fog thickens. Western and peninsular India usually have clearer skies.`,
        `Dress warmly and use a red-light torch to keep your night vision.`
      ],
      { src: `assets/images/blog/solstice-2026/binoculars.png`, alt: `Silhouetted people on a rooftop looking at the Moon through binoculars on a winter evening`, caption: `Binoculars show the Pleiades much better than the eye alone.`, credit: `AI-generated illustration` },
      { src: `assets/images/blog/solstice-2026/globe.png`, alt: `A tilted classroom globe lit from one side by a torch in a dark room`, caption: `A torch and a tilted globe show why the days are short in winter.`, credit: `AI-generated illustration` },
      `## Five simple activities`,
      `These work for schools, families and community groups.`,
      [
        `Shadow stick at solar noon (ages 10 and above, 45 to 60 minutes): stand a 1 m stick upright on flat ground, and mark the tip of its shadow every 5 minutes around local solar noon. The shortest shadow gives the Sun's noon height, using tan θ = stick height divided by shadow length. Compare it with 90° minus your latitude minus 23.4° (about 43.6° in Ahmedabad). Watch only the shadow, and never look at the Sun.`,
        `Torch and tilted globe (ages 7 and above, 20 to 30 minutes): in a dark room, shine a torch at a globe tilted about 23.5 degrees with the North Pole leaning away. See how the light slants over India, and how India spends less than half a turn in the light. Do not shine the torch into anyone's eyes.`,
        `Day-length graph (ages 11 to 18, 30 to 40 minutes): plot the latitude of the six cities above against their day lengths for 21 December and 21 June. Ask why Kolkata and Ahmedabad have almost the same day length but different sunrise times.`,
        `Binocular Pleiades count (ages 8 and above, 45 to 90 minutes): count the Pleiades stars you see with your eyes before and after blocking the Moon, then look through binoculars and sketch the cluster. Use red torches, and keep binocular straps around necks.`,
        `Paper sundial (ages 12 and above, 45 minutes): build an equatorial sundial tilted at 90° minus your latitude, and compare its time with your watch. The difference comes from your longitude compared with India's standard meridian at 82.5° E, and from the equation of time. Never look at the Sun while aligning it.`
      ],
      `## Other sky events nearby`,
      [
        `Geminids: the shower is still active until about 20 December, but rates fall quickly after the peak, so do not expect a show on 21 December.`,
        `Ursids: the peak is on 22 December at 22:00 UTC (3:30 AM IST on 23 December), but it is a weak shower of only about 1 to 4 meteors an hour, and the bright Moon will hide most of them.`,
        `Full Moon: on 24 December at 01:28 UTC (6:58 AM IST).`
      ],
      `## Look up on 21 December`,
      `The shortest day of the year, the longest shadows, and the Moon sitting beside one of the sky's best-known star clusters: all in one evening, with no ticket needed. If you take a photo or try an activity, share it with us on X at @SciInteresting.`
    ],
    references: [
      { text: `timeanddate.com, Seasons: Equinoxes and Solstices (2026)`, url: `https://www.timeanddate.com/calendar/seasons.html?n=1440` },
      { text: `timeanddate.com, December Solstice 2026: Longest and Shortest Day`, url: `https://www.timeanddate.com/calendar/december-solstice.html` },
      { text: `timeanddate.com, Sky Guide for December 2026`, url: `https://www.timeanddate.com/news/astronomy/night-sky-december-2026` },
      { text: `timeanddate.com, Sunrise and sunset in Delhi`, url: `https://www.timeanddate.com/sun/india/delhi?month=12` },
      { text: `timeanddate.com, Sunrise and sunset in Ahmedabad`, url: `https://www.timeanddate.com/sun/india/ahmedabad?month=12` },
      { text: `Star Walk, Where Are the Pleiades Now? Meet the Seven Sisters Star Cluster`, url: `https://starwalk.space/en/news/m45-pleiades-star-cluster` },
      { text: `Astronomical Society of Edinburgh, Sky Diary December 2026`, url: `https://www.astronomyedinburgh.org/2026/11/24/sky-diary-december-2026/` },
      { text: `Astronomy Magazine, December 2026: What's in the sky this month?`, url: `https://www.astronomy.com/observing/sky-this-month-december-2026/` },
      { text: `NASA Science, NASA's TESS Spacecraft Triples Size of Pleiades Star Cluster`, url: `https://science.nasa.gov/missions/tess/nasas-tess-spacecraft-triples-size-of-pleiades-star-cluster/` },
      { text: `NASA JPL Night Sky Network, Universe Discovery Guide: Pleiades Star Cluster`, url: `https://nightsky.jpl.nasa.gov/docs/DiscoveryMarch.pdf` },
      { text: `Science Buddies, Why Are There Seasons?`, url: `https://www.sciencebuddies.org/science-fair-projects/project-ideas/Astro_p033/astronomy/why-are-there-seasons` }
    ]
  },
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
];