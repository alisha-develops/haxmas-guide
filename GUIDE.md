## magnify! an interactive desk with a movable magnifying glass and hidden drawers

hi! in this guide, we'll build an interactive desk using plain html, css, and javascript. you'll create five scattered objects, navigate between them using arrow keys, and reveal hidden drawers by moving a magnifying glass over each one.

along the way, you'll learn about keyboard events, css positioning, transforms, and transitions. feel free to use this as a learning reference, but don't submit an exact copy. switch up the theme, colors, objects, and interactions to make it your own!

> note: i have divided this guide into small stages so nothing gets tangled. for every step, i'll give you a quick task + hint first, then show you what i did so you can compare and customize from there.

### prerequisites
- a code editor like [vs code](https://code.visualstudio.com)
- any modern browser (chrome, firefox, edge, etc.)
- a small transparent icon for your desk objects (i used `candy.png`). you can add different ones and as much as you'd like!
- a custom font file if you want one (optional - i used `DatBox.ttf` inside a `fonts/` folder)

create `index.html`, `style.css`, `script.js` to have folder like this before we start:

![folder setup](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797005448/folder_for_haxmas_guide.jpg)

## stage 1: html!

### 1.1 start with the basic layout

> **tip:** to see your changes live as you code, open the extensions tab in VS Code (`Ctrl + Shift + X`), search for **live preview** (by Microsoft), and install it. then right-click `index.html` → **Show Preview** (or click the preview icon in the top-right) and your page will update automatically as you type!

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

### this is what's happening here:

- `<head>` holds invisible setup stuff like `<title>` (the browser tab name) and `<link rel="stylesheet" href="style.css">` which connects your css file.
- `<body>` holds everything you actually see on screen.
- `<script src="script.js"></script>` connects your javascript. we put it at the bottom of <body> so the browser loads all your HTML elements first before JS tries to find them.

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

because `.drawer` is a child of `.desk,` it gets painted on top of the desk's background instead of hiding cleanly behind it. the fix is wrapping both inside an another div named `.stage` so `.drawer` and `.desk` are siblings:

```html
<!-- right: drawers and desk are siblings inside .stage -->
<div class="stage">
    <div class="drawer"></div> <!-- drawers go here (behind the desk) -->
    <div class="desk">
        <!-- objects + magnifying glass go here (on top of the desk) -->
    </div>
</div>
```

### 1.3 adding the desk objects and magnifying glass

task 2: inside `.desk`, add 5 empty divs with `class="object"` (one for each drawer you plan to make) plus one `<div class="magnifying-glass"></div>`.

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

**task 3:** remember the single `.drawer` div we added in task 1? click on that line and press `shift + alt + down` (or `shift + option + down` on Mac) 4 times to duplicate it so you have 5 drawers total. then give each one a matching `id=""` based on what you'll put inside (matching the object IDs from task 2, like `website-drawer`, `drawing-drawer`, etc.).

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
