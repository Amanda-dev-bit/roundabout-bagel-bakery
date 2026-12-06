# Roundabout Bagel Bakery

# Roundabout Bagels: Bagel Shop Website Prompt

## 1. Goal
Build a cheerful, warm, slightly silly website for **Roundabout Bagels**, a small bakery in Kelham Island, Sheffield, that hand rolls, boils and bakes about six hundred bagels every morning. The page is a big warm orange, with chocolate brown type in a fat, bouncy display face and photos stuck on like stickers on a laptop lid. It should feel fun and generous, like a paper bag still warm from the oven, but still tidy and easy to read.

## 2. Tech Stack
```
React + Vite + TypeScript + Tailwind CSS + Framer Motion (motion/react) + lucide-react
```
Single page. No component libraries, no ordering system, no carousel, no map library. Office orders link to email.

## 3. Design system
```css
:root {
  --paper: #F47A20;         /* warm orange, main background */
  --ink: #2B1608;           /* chocolate brown */
  --cream: #FFE9CF;         /* cream bands and sticker frames */
  --sesame: #FFC857;        /* small sticker labels, background only */
  --muted: #3A1E0B;         /* secondary text, works on orange and cream */
  --line: #2B1608;
}
```
Checked: brown on orange 6.3 to 1, on cream 14.6 to 1, on sesame 11.2 to 1, muted 5.6 to 1 on orange and 13 to 1 on cream, cream on brown 14.6 to 1, orange on brown 6.3 to 1. Never set white, cream or sesame text on orange. Every text colour must reach at least 4.5 to 1 against the surface it sits on, and no text is smaller than 14px.

Shapes are chunky and rounded: 20px radius, 3px solid brown borders. The one effect allowed is a hard offset shadow, `4px 4px 0 #2B1608`, on buttons and sticker photos. No blur on any shadow.

## 4. Typography
```html
<link href="https://fonts.googleapis.com/css2?family=Bagel+Fat+One&family=DM+Sans:opsz,wght@9..40,400;9..40,600;9..40,800&display=swap" rel="stylesheet" />
```
- **Display:** Bagel Fat One, clamp(60px, 10vw, 168px), line-height 0.92, in brown. Round, fat and playful.
- **Section headings:** Bagel Fat One, clamp(40px, 5.4vw, 84px), line-height 1.
- **Item names:** DM Sans 800, 21px.
- **Body:** DM Sans 400, 18px, line-height 1.6.
- **Sticker labels:** DM Sans 800, 14px, uppercase, letter-spacing 0.06em, brown on sesame.
- **Prices:** DM Sans 800, tabular numbers.

## 5. Buttons
Like a sticker you can press:
- **Primary:** cream fill, 3px brown border, 14px radius, brown DM Sans 800 18px, padding 16px 28px, hard shadow `4px 4px 0 #2B1608`. Hover: shifts 2px right and down while the shadow shrinks to 2px. Active: shifts 4px, shadow disappears, like pressing it flat.
- **Secondary:** brown fill, cream text, same shape and shadow.
- No pills, no ghost outlines, no arrow icons.

## 6. Sections

1. **Navbar:** orange, 80px, no border. Wordmark `Roundabout` in Bagel Fat One 30px left, links in DM Sans 800 in the middle, a small primary sticker button `Order for the office` right.

2. **Hero, centred:** orange, `min-height: clamp(620px, 86vh, 920px)`. Everything centred. A small sesame sticker label rotated minus 4 degrees, the display heading on three lines, one sentence and the two buttons side by side. Underneath, three sticker photos in a loose row, each with a 6px cream frame, 3px brown border, 20px radius and the hard shadow, rotated minus 6, 3 and minus 2 degrees, the middle one larger and slightly overlapping both neighbours. *Photographs, square: a sesame bagel split open with thick cream cheese and smoked salmon; a tray of glossy everything bagels fresh out of the oven; a hand holding a warm paper bag with three bagels peeking out.*

3. **How a bagel happens:** cream band, brown text. Three columns, each starting with a big Bagel Fat One numeral in orange set on a brown circle, a short heading and two sentences. Plain columns, no boxes.

4. **The bagels:** orange. Heading left, sticker label right. A two column list of eight bagels with a 3px brown rule under each: name in DM Sans 800, a short description, the single price and the bag of six price on the right.

5. **Sandwiches:** cream band. Split: left two sticker photos overlapping at an angle, right four sandwiches with name, filling and price. *Photographs, square: a pastrami bagel stacked high with mustard and pickles; a breakfast bagel with folded egg, cheese and hash brown.*

6. **Schmears:** brown band, cream text. Heading in Bagel Fat One in orange, then six schmears as large chunky inline words in DM Sans 800 at 32px separated by orange dots, each followed by its price in small cream text.

7. **The baker's dozen:** orange. One big centred line in display size, one sentence and the secondary button. Nothing else, lots of air.

8. **Visit:** cream band. Three columns: address, hours as a small table and a short note about the morning queue. A sesame sticker label above the hours reading `SOLD OUT USUALLY BY 2`.

9. **Footer:** brown. The wordmark `Roundabout` in Bagel Fat One running the full width in orange, cropped slightly at the bottom edge, with a row of cream links above it.

## 7. Motion
One idea: stickers get slapped on.
- Hero stickers land one after another, scaling from 1.2 to 1 with a springy overshoot, 0.08s apart, after the heading fades up.
- On hover a sticker photo straightens to 0 degrees and lifts 4px, 0.25s.
- Sections fade up 16px when they enter view. Nothing loops, nothing spins.
- Respect `prefers-reduced-motion`: stickers appear in place, no springs.

## 8. Responsive
- **Mobile under 768px:** display at clamp(52px, 15vw, 84px). Hero buttons stack full width. The three stickers become a tight overlapping cluster at 70% width each, still rotated. How a bagel happens stacks. Bagel list becomes one column. Sandwich split stacks with photos first. Schmear words wrap naturally at 26px. Navbar shows the wordmark and a sticker style `Menu` button opening a full orange panel with links in Bagel Fat One 44px. A primary sticker button `Order for the office` is fixed at the bottom, full width minus 32px, with safe area padding.
- **Desktop:** content max-width 1200px, section padding 104px, hero centred at max-width 920px.

## 9. Full copy

**Name:** KAIROS Bagels
**Nav:** Bagels, Sandwiches, Schmears, Visit. Button: `Order for the office`

**Hero**
- Sticker: `HAND ROLLED IN SHEFFIELD`
- Heading: `Boiled, baked and gone by two.`
- Text: `Six hundred bagels every morning from a tiny bakery in Kelham Island. Chewy inside, shiny outside, the way a bagel should be.`
- Buttons: `See the bagels`, `Order for the office`

**How a bagel happens**
1. `Rolled by hand` `Every bagel is rolled and joined by hand, then rests in the fridge overnight for a slow, sour rise.`
2. `Boiled in malt` `At five in the morning they go into a boiling barley malt bath for a minute. That is where the chew comes from.`
3. `Baked on boards` `Into a hot stone oven on wet cedar boards, flipped halfway, out when they crackle.`

**The bagels**
- Sticker: `£1.60 EACH, £8 FOR SIX`
- `Plain` `The classic. Good with anything, better with butter.`
- `Sesame` `Toasty seeds on both sides, not just the top.`
- `Poppy` `Our oldest regular's favourite since 2019.`
- `Everything` `Garlic, onion, sesame, poppy, salt. All of it.`
- `Cinnamon raisin` `Sweet, soft and great toasted.`
- `Rye and caraway` `Darker, sourer, made for pastrami.`
- `Salt` `Coarse sea salt for the purists.`
- `Jalapeño cheddar` `Weekends only, until they run out.`

**Sandwiches**
- `The Kelham` `Smoked salmon, cream cheese, capers, red onion, dill` £8.50
- `Big Pastrami` `Hot pastrami, mustard, pickles on rye and caraway` £9.50
- `Morning roll` `Folded egg, cheddar, hash brown, hot sauce` £7
- `Green one` `Avocado, whipped feta, chilli, rocket` £7.50

**Schmears**
- Heading: `Schmears`
- `Plain cream cheese £1.50` · `Spring onion £1.80` · `Honey walnut £1.80` · `Chilli and lime £1.80` · `Vegan chive £1.80` · `Salted butter £0.80`

**The baker's dozen**
- Line: `Buy twelve, get thirteen.`
- Text: `Office mornings, birthdays, hangovers. Order a dozen the day before and the thirteenth one is on us.`
- Button: `Order a dozen`

**Visit**
- Address: `Roundabout Bagels, Unit 4, 31 Green Lane, Kelham Island, Sheffield S3 8SH`
- Sticker: `SOLD OUT USUALLY BY 2`
- Hours: `Tue to Fri 07:30 to 14:00` · `Sat and Sun 08:00 to 14:00` · `Mon closed, we are asleep`
- Note: `The queue on Saturday looks long but moves fast. Pre ordered dozens skip it.`

**Footer**
- Links: `Instagram`, `Email`, `Wholesale`, `Jobs`
- Wordmark: `Roundabout`

## 10. Never
Cream, white or sesame text on orange, blurred shadows, gradients, glow, neon, glassmorphism, pill buttons, arrow icons, icon grids, bagel or doughnut clip art, emoji, more than two fonts, dashes of any kind in the copy, lorem ipsum, `100vh` heroes, an embedded map, a carousel.

## 11. Dependencies
```json
{ "motion": "^12.0.0", "lucide-react": "^0.460.0", "clsx": "^2.1.0" }
```

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/b20561b9-2393-518b-9340-394df018a4aa).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
