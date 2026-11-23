# Waste Image Assets

Place your waste photo images here. Supported formats: `.png`, `.jpg`, `.jpeg`

Expected filenames:
- `banana_peel.png`
- `newspaper.png`
- `battery.png`
- `smartphone.png`
- `plastic_bottle.png`
- `vegetable_scraps.png`
- `paint_can.png`
- `cardboard.png`
- `leftover_food.png`
- `laptop.png`

After adding images, update `src/data/questions.js` — uncomment the WASTE_IMAGES map:

```js
export const WASTE_IMAGES = {
  1: require('../../assets/waste/banana_peel.png'),
  2: require('../../assets/waste/newspaper.png'),
  3: require('../../assets/waste/battery.png'),
  4: require('../../assets/waste/smartphone.png'),
  5: require('../../assets/waste/plastic_bottle.png'),
  6: require('../../assets/waste/vegetable_scraps.png'),
  7: require('../../assets/waste/paint_can.png'),
  8: require('../../assets/waste/cardboard.png'),
  9: require('../../assets/waste/leftover_food.png'),
  10: require('../../assets/waste/laptop.png'),
};
```

Until then, the app shows large emoji representations that work just as well!
