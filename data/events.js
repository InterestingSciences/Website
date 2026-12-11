/* =====================================================================
   EVENTS
   To add an event: copy one whole block, from { to }, paste it just
   below the line  window.SITE_DATA.events = [  and change the text.
   Keep the comma after each closing }.
   Write text between backticks `like this`, so you can freely use
   apostrophes and "quote marks" inside it.

   id           short unique name, lowercase with hyphens
   date         `YYYY-MM-DD` (for example `2027-01-31`) or `[Event date]`
   when         `upcoming` or `past`. With a real date, an event moves to Past
                events by itself the day after its date. To move it earlier
                (for example, as soon as a live stream ends), write `past`.
   photos       [] for none, or:
                [ { src: `assets/images/events/photo-1.jpg`, alt: `What the photo shows`, credit: `Photographer` } ]
   flyer        { src: `assets/images/events/flyer.jpg`, alt: `What the flyer says` } or leave src empty
   moreUrl      link for a "Read more" button (for example a blog post), or `` if none
   liveUrl      link to watch live (shown on upcoming events), or `` if none
   recordingUrl full link to the recording, or `` if there is none
   ===================================================================== */
window.SITE_DATA = window.SITE_DATA || {};
window.SITE_DATA.events = [
  {
    id: `geminid-watch-night-2026`,
    title: `Geminid Watch Night: watch from wherever you are`,
    date: `2026-12-13`,
    when: `upcoming`,
    time: `Night of 13 to 14 December, best from 10 PM to 4 AM`,
    place: `Wherever you are. Find a dark spot outdoors and look up.`,
    description: `The Geminid meteor shower peaks on the nights of 13 to 14 and 14 to 15 December 2026. This is not a live stream or a meeting: we invite everyone in the community to watch the sky from their own place and share what they see with us. A thin crescent Moon sets early, so the sky stays dark. No telescope is needed.`,
    flyer: { src: assets/images/events/geminid-flyer.png``, alt: `Flyer: Loook up! The Geminids are here! Peak nights 13-14 and 14-15 December` },
    photos: [],
    moreUrl: `post.html?id=geminid-meteor-shower-2026`,
    liveUrl: ``,
    recordingUrl: ``
  },
  {
    id: `nobel-prize-award-ceremony-2026`,
    title: `Nobel Prize Award Ceremony 2026: Live Stream`,
    date: `2026-12-10`,
    when: `past`,
    time: `8:15 PM IST`,
    place: `Online, on the Interesting Sciences YouTube channel`,
    description: `Interesting Sciences streamed the Nobel Prize Award Ceremony 2026 live on YouTube.`,
    photos: [],
    liveUrl: ``,
    recordingUrl: `https://youtube.com/live/HUM-K0qFB88`
  },
  {
    id: `total-solar-eclipse-2026`,
    title: `Total Solar Eclipse Live Stream`,
    date: `2026-08-12`,
    when: `past`,
    time: ``,
    place: `Online, on YouTube`,
    description: `Interesting Sciences streamed the total solar eclipse of 12 August 2026 live on YouTube.`,
    photos: [],   /* add eclipse stream photos here (see the example above) */
    recordingUrl: `https://www.youtube.com/watch?v=tSdXQX3B9_g`
  }
];