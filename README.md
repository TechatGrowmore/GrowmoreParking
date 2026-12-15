# Grow More Parking

## Homepage scroll story

The homepage story is implemented in `components/ScrollStory.js`; its five editable copy beats are in the `STORY_BEATS` array. The supplied team photograph is the scene poster and is loaded as the homepage hero image. It falls back to `public/Valet/5.webp` if the source image cannot load.

The pinned scene duration is set by the ScrollTrigger `end` callback in `ScrollStory.js` (5 viewport-heights on desktop, 3.5 on screens under 768px). Adjust those multipliers to change the scroll length. The experience respects reduced-motion preferences by disabling pinning and showing the story copy without scroll animation.

The source brief describes a frame-by-frame valet arrival sequence, but no generated arrival frames or valet-scene video were included in the repository. To add that full animation later, prepare optimized desktop/mobile frame sequences and a poster, then replace the poster-only visual in `ScrollStory.js` with the supplied sequence renderer.
