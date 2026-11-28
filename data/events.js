/* =====================================================================
   EVENTS
   To add an event: copy one whole block, from { to }, paste it just
   below the line  window.SITE_DATA.events = [  and change the text.
   Keep the comma after each closing }.
   Write text between backticks `like this`, so you can freely use
   apostrophes and "quote marks" inside it.

   id           short unique name, lowercase with hyphens
   date         `YYYY-MM-DD` (for example `2027-01-31`) or `[Event date]`
   when         `upcoming` or `past`. Only used while date is a placeholder;
                with a real date, the site works this out by itself.
   photos       [] for none, or:
                [ { src: `assets/images/events/photo-1.jpg`, alt: `What the photo shows`, credit: `Photographer` } ]
   recordingUrl full link to the recording, or `` if there is none
   ===================================================================== */
window.SITE_DATA = window.SITE_DATA || {};
window.SITE_DATA.events = [
  {
    id: `upcoming-event`,
    title: `[Event name]`,
    date: `[Event date]`,
    when: `upcoming`,
    time: `[Event time]`,
    place: `[Venue or online link]`,
    description: `[A short description of the event: what will happen and who can take part.]`,
    photos: [],
    recordingUrl: ``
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
