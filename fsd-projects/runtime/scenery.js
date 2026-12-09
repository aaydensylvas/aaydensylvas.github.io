// === SCENERY CREATION ===

/* Important Note:
    The background images will be drawn in order from top to bottom, so put the ones in the far background first, then work forward. Note that none of the background images can go in front of Hallebot.
*/

// TODO 1: Create more scenery instances
const scenery = {
  sky: {
    imageUrl: "images/backgrounds/sky.png",
    loopWidth: 0,
    instances: [{ x: 0, y: 350, width: 1400, height: 350 }],
  },
  ground: {
    imageUrl: "images/backgrounds/ground.png",
    loopWidth: 0,
    instances: [
      { x: 0, y: 750, width: 3000, height: 400 },
      { x: 1400, y: 750, width: 5000, height: 400 },
      { x: 0, y: 750, width: 4000, height: 400 },
    ],
  },
  building: {
    imageUrl: "images/backgrounds/building.png",
    loopWidth: 1400,
    instances: [{ x: 400, width: 300, height: 300, speedX: -2 }, { x: 1000, width: 300, height: 300, speedX: -2 }],
  },
  lamp: {
    imageUrl: "images/backgrounds/lamp.png",
    loopWidth: 1400,
    instances: [{ x: 300, width: 50, height: 150, speedX: 0 }, { x: 100, width: 10, height: 150, speedX: 0 }, { x: 900, width: 200, height: 150, speedX: 0 }],
  },
};
