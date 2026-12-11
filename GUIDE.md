## magnify! an interactive desk with a movable magnifying glass and hidden drawers

hi! in this guide, we'll build an interactive desk using plain html, css, and javascript. you'll create five scattered objects, navigate between them using arrow keys, and reveal hidden drawers by moving a magnifying glass over each one.

![full demo](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797014367/full_demo_for_desk.jpg)

along the way, you'll learn about keyboard events, css positioning, transforms, and transitions. feel free to use this as a learning reference, but don't submit an exact copy. switch up the theme, colors, objects, and interactions to make it your own!

> note: i have divided this guide into small stages so nothing gets tangled. for every step, i'll give you a quick task + hint first, then show you what i did so you can compare and customize from there.

### prerequisites
- a code editor like [vs code](https://code.visualstudio.com)
- any modern browser (chrome, firefox, edge, etc.)
- a small transparent icon for your desk objects (i used `candy.png`). you can add different ones and as many as you'd like!
- a custom font file if you want one (optional - i used `DatBox.ttf` inside a `fonts/` folder)

create `index.html`, `style.css`, `script.js` to have folder like this before we start:

![folder setup](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797005448/folder_for_haxmas_guide.jpg)

## stage 1: html!

### 1.1 start with the basic layout

> **tip:** to see your changes live as you code, open the extensions tab in vs code (`Ctrl + Shift + X`), search for **live preview** (by Microsoft), and install it. then right-click `index.html` → **Show Preview** (or click the preview icon in the top-right) and your page will update automatically as you type!

go to your `index.html`, type `!`, and hit `enter` (or `tab`) to auto generate the html boilerplate. then link `style.css` and `script.js` like this:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="style.css">
    <title>magnify!</title> <!-- you can change this name depending on what youre making :) -->
</head>
<body>
    <!-- our desk will go here -->
    <script src="script.js"></script>
</body>
</html>
```

**this is what's happening here:**

- `<head>` holds invisible setup stuff like `<title>` (the browser tab name) and `<link rel="stylesheet" href="style.css">` which connects your css file.
- `<body>` holds everything you actually see on screen.
- `<script src="script.js"></script>` connects your javascript. we put it at the bottom of `<body>` so the browser loads all your HTML elements first before JS tries to find them.

### 1.2 layering the desk and drawers

before we add any boxes, two quick html concepts you'll use everywhere in this (or any other) project:
- `<div>` is just an invisible box used to group things together.
- `class="..."` is a reusable label you can give to multiple boxes (like all 5 drawers sharing `class="drawer"`), while `id="..."` is a unique name for one specific box (like `id="song-drawer"`). you use `.` to select classes and `#` for ids.

now imagine looking straight down at a desk: four drawers hide *underneath* it (top, bottom, left, right), objects sit *on top* of it, and the magnifying glass floats above everything.

**task 1:** before scrolling down, think about where your `.drawer` divs should go. should they live *inside* `.desk`, or *next to* `.desk` inside a wrapper div?

if you put them inside `.desk`, you'll immediately hit a layering bug:

```html
<!-- wrong: drawers trapped inside the desk -->
<div class="desk">
    <div class="drawer" id="website-drawer"></div>
    <div class="object" id="website"></div>
    <div class="magnifying-glass"></div>
</div>
```

right now your divs are invisible, so head over to `style.css` and add just a quick border, width, and height so you can actually see the boxes:

```css
.desk {
    position: relative;
    width: 700px;
    height: 400px;
    border: 4px solid black;
    background: #eeeeee;
    z-index: 1;
}

.drawer {
    position: absolute;
    width: 300px;
    height: 150px;
    border: 3px solid green;
    background: #cccccc;
    z-index: 0;
}
```

this is how those lines work:
- `width` & `height`: sets the size of each box so it isn't invisible.
- `border` & `background`: temporary outline and color just so we can actually see them.
- `position: relative`/`absolute`: lets us stack and place boxes on top of each other (required for `z-index` to work!).
- `z-index`: controls which box sits in front! higher number wins, so `.desk` (`1`) covers `.drawer` (`0`).

let's actually test it live. open your live preview, even though `.desk` has `z-index: 1` (higher) and `.drawer` has `z-index: 0` (lower), the green drawer is STILL stuck sitting *on top of* the desk because it's trapped inside `.desk`:

![wrong layering](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797015208/wrong_layering.jpg)

now fix it in `index.html` by wrapping both in a `.stage` div (or whatever u wanna call it) so `.drawer` and `.desk` are **siblings** (and add `position: relative;` on `.stage` in `style.css`):

```html
<!-- right: drawers and desk are siblings inside .stage -->
<div class="stage">
    <div class="drawer"></div> <!-- drawers go here (behind the desk) -->
    <div class="desk">
        <!-- objects + magnifying glass go here (on top of the desk) -->
    </div>
</div>
```

check your live preview again and boom, the green drawer disappears cleanly behind the desk! :D

![correct layering](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797015029/correct_layering.jpg)

### 1.3 adding the desk objects and magnifying glass

**task 2:** inside `.desk`, add 5 empty divs with `class="object"` (one for each drawer you plan to make) plus one `<div class="magnifying-glass"></div>`.

**hint:** give each `.object` a short id that matches what its drawer holds (like website, drawing, map, list, song). later, our javascript will use that exact id to know which drawer to open!

this is what i did:

```html
<div class="desk">
    <div class="object" id="website"></div>
    <div class="object" id="drawing"></div>
    <div class="object" id="map"></div>
    <div class="object" id="list"></div>
    <div class="object" id="song"></div>
    <div class="magnifying-glass"></div>
</div>
```

### 1.4 adding drawers

**task 3:** remember the single `.drawer` div we added in [task 1](#12-layering-the-desk-and-drawers)? click on that line and press `shift + alt + down` (or `shift + option + down` on Mac) 4 times to duplicate it so you have 5 drawers total (depending on how many you're adding). then give each one a matching `id=""` based on what you'll put inside (matching the object IDs from task 2, like `website-drawer`, `drawing-drawer`, etc.).

your html should look something like this:

![html with drawers](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797011677/html_with_all_drawers.jpg)

now fill each drawer with whatever you want! here are a few quick html tags you can mix and match inside them:
- `<p>` for text notes, `<h3>` for a small heading, and `<ol>` + `<li>` for a numbered list
- `<img src="..." alt="...">` to show an image (`alt` is the backup description if the image fails to load)
- `<a href="..." target="_blank">` wrapped around an `<img>` to make a clickable picture that opens in a new tab
- `<iframe>` to embed a widget from another site! in my case, ive added a track from spotify and a map location. on spotify click **share → embed track**, and on google maps click **share → embed a map**

here is what my 3 drawers look like :D

![content inside of 3 drawers](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797013397/html_with_3_drawers.jpg)

now head towards your `style.css` file to add some styling for this layout!

## stage 2: css!

### 2.1 centering the page and setting up the font

before we style the magnifying glass, let's center our desk on the screen and give the page a background color (and a custom font if you have one!).

add this at the top of `style.css` (above `.desk` and `.drawer`):

```css
@font-face {
    font-family: 'datbox';
    src: url('fonts/DatBox.ttf');
    font-weight: normal;
}

body {
    margin: 0;
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    background: #f58cbb;
    overflow: hidden;
    font-family: 'datbox', sans-serif;
    font-weight: 700;
}
```

here's what each line actually does:
- `@font-face`: loads a custom `.ttf` font file from your `fonts/` folder (`font-family` is whatever name you want to give it, `src` is the file path). totally optional and you can also skip this or use [google fonts](https://fonts.google.com/) instead!
- `margin: 0`: removes the 8px space browsers add around every page by default. you won't see a gap here because the pink background fills the whole page, but everything would sit slightly off-center.
- `min-height: 100vh`: makes `body` as tall as your full screen (`vh` = viewport height). without this, vertical centering has no space to center into!
- `display: flex`: turns `body` into a flex box so we can align whatever is inside it.
- `justify-content: center`: centers your desk **left-to-right** (horizontally).
- `align-items: center`: centers your desk **top-to-bottom** (vertically).
- `overflow: hidden`: hides anything sticking past the screen edges so random scrollbars don't pop up when your drawers slide open later.

**task 4:**

to understand it better, try temporarily commenting out one line at a time (wrapping it in `/* ... */`) and watch live preview:

- comment out `align-items: center;` → the desk jumps straight to the top (that's vertical centering!)
- comment out `justify-content: center;` → the desk snaps to the left (that's horizontal centering!)
- comment out `min-height: 100vh;` → the desk jumps to the top even though `align-items: center` is still on, because `body` is now only as tall as its content

you should see the difference right away:

| before | after |
| :---: | :---: |
| ![before body styling](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797016680/before_body_styling.jpg) | ![after body styling](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797016679/after_body_styling.jpg) |

### 2.2 building the magnifying glass

remember `<div class="magnifying-glass"></div>`? it's just **one** empty div! we'll turn it into a circle first, then add the handle using a super fun css trick ;)

**task 5:** give `.magnifying-glass` a `100px × 100px` size, round it into a circle with `border-radius: 50%`, make the `border` itself thick with a color and slightly see through glass fill using `background-color` and `box-shadow`, and set `z-index: 10` so it always floats above the objects.

this is what i did:

![the glass!](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797019048/the_glass.jpg)

- `box-sizing: border-box`: keeps the total circle `100px` wide *including* the `10px` border (without this, it becomes `120px` and throws off our positioning later!).
- `rgba(173, 216, 230, 0.35)`: light blue at `35%` opacity so you can still see the objects *through* the glass.
- `box-shadow: inset ...`: adds a soft white reflection *inside* the rim so it actually looks like glass.

now for the handle! instead of creating another div in HTML, we use a **pseudo-element** (`::after`)! a fake child element created purely in css. it's going to be super fun:

**task 6:** try building the magnifying glass handle yourself using `.magnifying-glass::after` before scrolling down!

**hints:**
- you *must* include `content: "";` (without it, css refuses to draw pseudo-elements at all!)
- give it `position: absolute;`, a narrow `width` and taller `height`, and a `background` color
- tilt it with `transform: rotate(-45deg);` and add `transform-origin: top center;` so it pivots from the glass rim instead of spinning around its middle
- everything else (`top`, `left`, `border-radius`, `box-shadow`, etc.) works the exact same way it does on a normal `<div>`!

**andd tadaaa here is the solution!!**

![stick of the glass!](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797019409/full_magnifying_glass.jpg)

try tweaking the handle color, length, or angle to match your theme!

### 2.3 placing your objects on the desk

**task 7:** before scrolling down, try styling `.object` as an `80px × 80px` box with your icon centered inside it, and place just **one** object (`#website`) on `.desk` using `top` and `left`. `top` pushes the box down from the top edge of `.desk`, and `left` pushes it right from the left edge.

**hints:**
- use `position: absolute;` so `top` (distance from the top edge) and `left` (distance from the left edge) work inside `.desk`
- load your icon with `background-image: url("candy.png");`
- shrink it down with `background-size: 25px;`, stop it from tiling with `background-repeat: no-repeat;`, and center it with `background-position: center;`

this is how i did it:

![one object placed](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797023296/one_candy_placed.jpg)

**task 8:** now place your other 4 objects (`#drawing`, `#map`, `#list`, `#song`) wherever you want on `.desk`!

> **important:** keep every `top` between `0px–300px`, every `left` between `0px–600px`, and make sure every number is a **multiple of 10** (like `40px`, `160px`, `280px`). our magnifying glass will move in `10px` steps. if you put an object at `left: 45px`, the glass will step right past it!

your positioning depends on your imaination and how many objects you're adding. i placed mine like this:

![one object placed](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797023769/all_candies_placed.jpg)