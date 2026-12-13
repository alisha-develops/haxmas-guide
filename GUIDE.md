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

## stage 2: css! (and a little js)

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

**task 5:** give `.magnifying-glass` a `100px × 100px` size, put it in the top-left corner of the desk with `position: absolute; top: 0; left: 0;`, round it into a circle with `border-radius: 50%`, make the `border` itself thick with a color and a slightly see through glass fill using `background-color` and `box-shadow`, and set `z-index: 10` so it always floats above the objects.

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

### 2.3 making the glass walk (our first javascript!)

okay now your glass is pretty, but it just sits there. let's make it walk with the arrow keys! this is only about 15 lines of javascript.

> note: before we start, go to `.magnifying-glass` in your `style.css` and change `top: -10px; left: -10px;` to `top: 0; left: 0;`. now the glass starts in the top-left corner of the desk. (we'll bring the `-10px` back later, and i'll explain why!)

#### the structure: update → limit → move

almost every javascript game works like this: **grab** things from the page, **remember** things in variables, then **listen** for something to happen. every time it does, the same steps run in the same order. ours are:

1. **update**: change `x` and `y`
2. **limit**: keep them inside the desk
3. **move**: show the new position on screen

so before writing any code, let's write the plan as comments. open `script.js` and copy this skeleton in:

```js
// 1. grab the glass from the page


// 2. remember where the glass is (x and y)


// 3. when a key is pressed...
document.onkeydown = function (event) {
    // a. ignore keys that aren't arrows


    // b. update: change x and y


    // c. limit: don't let them leave the desk


    // d. move: put the glass at the new position

};
```

**task 7:** write the code under each comment so that when you press an arrow key, the glass moves `10px` in that direction and never leaves the desk. don't delete the comments, they're your map!

**hints:**
- grab the glass with `document.querySelector(".magnifying-glass")`
- remember where it is with two variables (use `let`), `x` and `y`, that both start at `0`
- `document.onkeydown = function (event) { ... }` runs every time a key is pressed, and `event.key` tells you which one it was (like `"ArrowUp"`)
- on screens, `y = 0` is the **top**, so `ArrowUp` takes away from `y` (and `ArrowDown` adds to it!)
- to stop it escaping: if `x` goes below `0`, set it back to `0`. the desk is `700px` wide and the glass is `100px`, so the biggest `x` is `600`. what's the biggest `y`? (check the `height` in your `.desk` styling for a hint!)
- to actually move it, set `glass.style.left` and `glass.style.top`. css needs units, so you'll need `+ "px"`

> **tip:** click inside your live preview first! it can only hear your key presses when it's the thing you clicked on.

this is what i did:

```js
// 1. grab the glass from the page
const glass = document.querySelector(".magnifying-glass");

// 2. remember where the glass is (x and y)
let x = 0;
let y = 0;

// 3. when a key is pressed...
document.onkeydown = function (event) {
    // a. ignore keys that aren't arrows
    if (!event.key.includes("Arrow")) return;

    // b. update: change x and y
    if (event.key === "ArrowUp") y -= 10;
    if (event.key === "ArrowDown") y += 10;
    if (event.key === "ArrowLeft") x -= 10;
    if (event.key === "ArrowRight") x += 10;

    // c. limit: don't let them leave the desk
    if (x < 0) x = 0;
    if (x > 600) x = 600;
    if (y < 0) y = 0;
    if (y > 300) y = 300;

    // d. move: put the glass at the new position
    glass.style.left = x + "px";
    glass.style.top = y + "px";
};
```

**you should see:** the glass walking around your desk and stopping at every edge.

#### wait, what's `===`?

you've typed `event.key === "ArrowUp"` a few times now, so let's see what those three equals signs do. open your page in your normal browser, press `F12`, click **console**, and type each line below (press `enter` after each one). before you press enter, guess what it will say!

```js
10 === 10
10 === 20
"ArrowUp" === "ArrowUp"
"ArrowUp" === "arrowup"
```
![=== example](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797112667/example.jpg)

you got to see `true`, `false`, `true`, `false`. `===` asks a question: "are these two things exactly the same?" and the answer is always `true` or `false`. notice the last one is `false`: capital letters matter!

so `if (event.key === "ArrowUp")` reads: "if the key that was pressed is exactly `ArrowUp`".

**watch out:** one `=` and three `===` do very different things. `y = 10` is a **command** (put `10` into `y`), while `y === 10` is a **question** (is `y` equal to `10`?). mixing them up is one of the most common beginner bugs!

#### does the order really matter? let's find out

- **try 1: move before update.** cut the two `glass.style` lines and paste them *above* the four `if (event.key === ...)` lines. now walk around.
  - what happens: the glass is always **one step behind** your keys. the screen is updated with the *old* `x` and `y`, and only then do they change. the numbers are right, they're just being shown too early. put it back.

- **try 2: limit after move.** move the four `if (x < 0)` style lines *below* the `glass.style` lines, then walk to the right edge and keep pressing.
  - what happens: the glass sticks out `10px` past the edge. it gets drawn at `610` first, and *then* the limit fixes the number to `600`, one step too late. look closely at the right edge of the desk. put it back.

- **try 3: variables inside the function.** move `let x = 0; let y = 0;` *inside* the function, right under the first line. now press `ArrowRight` a few times.
  - what happens: the glass moves once and gets stuck! the variables are created from scratch on every key press, so they forget where the glass was. variables that need to be *remembered* have to live **outside** the function. put them back.

**the rule to remember:** decide the numbers first, limit them, *then* draw.

### 2.4 placing your objects on the desk

**task 8:** before scrolling down, try styling `.object` as an `80px × 80px` box with your icon centered inside it, and place just **one** object (`#website`) on `.desk` using `top` and `left`. `top` pushes the box down from the top edge of `.desk`, and `left` pushes it right from the left edge.

**hints:**
- use `position: absolute;` so `top` (distance from the top edge) and `left` (distance from the left edge) work inside `.desk`
- load your icon with `background-image: url("candy.png");`
- shrink it down with `background-size: 25px;`, stop it from tiling with `background-repeat: no-repeat;`, and center it with `background-position: center;`

this is how i did it:

![one object placed](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797023296/one_candy_placed.jpg)

**task 9:** now place your other 4 objects (`#drawing`, `#map`, `#list`, `#song`) wherever you want on `.desk`!

> **important:** remember how the glass moves in `10px` steps? keep every `top` between `0px–300px`, every `left` between `0px–600px`, and make sure every number is a **multiple of 10** (like `40px`, `160px`, `280px`). if you put an object at `left: 45px`, the glass will step right past it!

your positioning depends on your imagination and how many objects you're adding. i placed mine like this:

![all objects placed](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797023769/all_candies_placed.jpg)

### 2.5 magnifying the objects

now the fun part: when the glass lands on an object, the object zooms in!

first, a little css. add this `transition` to your `.object` rule, and a new rule right below it:

```css
.object {
    /* ...everything you already have... */
    transition: background-size 0.3s;
}

.object.big {
    background-size: 80px;
}
```

remember we shrank the icons to `25px` on purpose? javascript will add the class `big` to an object, and css does the rest: the icon grows to `80px`, and `transition` makes it grow smoothly instead of jumping.

#### step 4: check

our recipe gets one more step, and it goes **last**:

1. **update**: change `x` and `y`
2. **limit**: keep them inside the desk
3. **move**: show the new position on screen
4. **check**: is the glass on an object? if so, zoom it

before we write the check, let's look at the numbers it will use.

**task 10:** add `console.log(x, y);` as the last line inside your `onkeydown` function. open your page in your normal browser, press `F12`, and click **console**. click on the page (so the keys go to the page, not the console), then walk the glass until the candy looks **as centered in the ring as you can get it**. try one step either side to compare.

what does the console say? now look at that object's `top` and `left` in your css. do the numbers match?

![console showing the x and y numbers next to the css rule for the object](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797117920/console_showing_the_x_and_y_numbers_next_to_the_css_rule_for_the_object_-_edited.png)

the console says about `30 30`, but `#website` is at `top: 40px; left: 40px`.

the glass looks right, but the numbers don't agree. that's a problem, because in the next task we'll zoom an object when `x` and `y` **equal** its `top` and `left`. you'd be standing right on it and nothing would happen.

#### why do they disagree?

`top` and `left` place the **top-left corner** of a box. the glass is a 100px box with the ring in the middle and the handle sticking out the bottom-right. the candy's box is 80px. so the glass *looks* centered when its corner is about 10px **before** the candy's corner.

the fix is to draw the glass 10px earlier than `x` and `y` say. then `x` and `y` can be the candy's own numbers. two places need the change, because the css sets where the glass starts and the js sets where it goes after the first key press:

```css
.magnifying-glass {
    top: -10px;
    left: -10px;
}
```

```javascript
glass.style.left = x - 10 + "px";
glass.style.top = y - 10 + "px";
```

walk onto the website candy again. the glass looks centered, and now the console says `40 40`. 

| before | after |
| :---: | :---: |
| ![glass centered on the candy, console shows 30 30](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797125941/glass_centered_on_the_candy_console_shows_30_30_-_ed.jpg) | ![glass centered on the candy, console shows 40 40](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797125941/glass_centered_on_the_candy_console_shows_40_40_-_ed.jpg) |

`x` and `y` themselves didn't change, we only moved where the glass is *drawn*. delete your `console.log` now.

#### and what's `&&`?

to know the glass is on an object, we need **two** things to be true: the glass is on the object's `left` **and** on its `top`. `&&` means "and". try these in the console:

```js
true && true
true && false
5 > 3 && 2 > 1
10 === 10 && 5 === 6
```

<details>
<summary>answer</summary>

`true`, `false`, `true`, `false`. with `&&`, **both** sides have to be true. if even one is false, the whole thing is false.

</details>

so `x === candy.offsetLeft && y === candy.offsetTop` reads: "the glass is on this object's `left` **and** on its `top`".

**task 11a:** let's start small. make just your `#website` object zoom when the glass lands on it.

1. grab it with your other grabs at the top of the script, outside the function
2. add the check as a new step at the end of your `onkeydown` function

```js
    // e. check: is the glass on the website object?
```

**hints:**
- grab it with `document.querySelector("#website")`
- `website.offsetLeft` and `website.offsetTop` tell you its `left` and `top`. remember what you saw in the console?
- `website.classList.add("big")` adds the class that makes it grow
- you need an `if` that checks **both** `x` and `y`

<details>
<summary>stuck? fill in the blanks</summary>

at the top of the script:

```js
const website = document.querySelector("#website");
```

inside the function:

```js
// e. check
if (x === website.______ && y === website.______) {
    website.classList.add("______");
}
```

</details>

<details>
<summary>answer</summary>

at the top of the script:

```js
const website = document.querySelector("#website");
```

inside the function:

```js
// e. check
if (x === website.offsetLeft && y === website.offsetTop) {
    website.classList.add("big");
}
```

</details>

**you should see:** the website object grows when the glass lands on it. 
![website object grown](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797126185/website_zoomed_in.jpg)

now walk away from it. what happens?

<details>
<summary>answer</summary>

it stays big forever! nothing ever takes `big` away.

![the website object still big after the glass walked away](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797115876/walking_away_but_size_stays_same.jpg)

add an `else` that does `website.classList.remove("big");`, so it shrinks whenever the glass isn't on it.

![the website object is no longer big after the glass walked away](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797116060/website.classlist.remove.big_example.jpg)

</details>

**task 11b:** now do the same for all five objects. you could copy the `if` five times, but that's a lot of repeating. there's a better way which is a **loop**! `for (const candy of candies)` means "go through the objects one at a time, and call the current one `candy`", and the code inside the `{ }` runs once for each object. grab them with your other grabs at the top (`const candies = document.querySelectorAll(".object");`), then put your `if` / `else` inside the loop, using `candy` instead of `website`. delete your single `#website` version (the `const website` line too).

<details>
<summary>stuck? fill in the blanks</summary>

```js
// e. check
for (const candy of candies) {
    if (x === candy.______ && y === candy.______) {
        candy.classList.add("______");
    } else {
        candy.classList.______("big");
    }
}
```

</details>

<details>
<summary>answer</summary>

```js
// e. check
for (const candy of candies) {
    if (x === candy.offsetLeft && y === candy.offsetTop) {
        candy.classList.add("big");
    } else {
        candy.classList.remove("big");
    }
}
```

</details>

**you should see:** every object grows when the glass lands on it and shrinks when you walk away.

#### let's break it for better understanding!

**try: only check `x`.** delete `&& y === candy.offsetTop` from your `if`. walk the glass up and down along the left edge of the desk.
 - what happens: both objects in that column zoom at the same time, no matter how far apart they are! with only `x` checked, the glass counts as "on" an object whenever it's in the same column. that's why we need `&&`, so it has to match both `x` and `y`. put it back.

![two objects in the same column both zoomed at once](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797116643/two_objects_in_the_same_column_both_zoomed_at_once.jpg)

## stage 3: sliding the drawers!

remember: we're still using plain boxes so you can see the mechanic clearly. decoration comes last!

### 3.1 sliding 1 drawer open with css

when javascript adds `.open-website` to `.stage`, two things happen at once:
1. `#website-drawer` slides **up** out from behind the desk (`translateY(-100%)`)
2. `.stage` shifts **down** (`translateY(100px)`) so the open drawer doesn't get cut off at the top of your screen

notice the `transition` times: closing uses `0.6s` (snaps back right away), while opening uses `0.6s 0.4s` (waits `0.4s` so you see the object zoom first, *then* the drawer slides out!).

add this to `style.css` (and make sure `.stage` has `position: relative; width: 708px; height: 408px;`):

```css
.stage,
.drawer {
    transition: transform 0.6s;
}

#website-drawer {
    top: 8px;
    left: 50%;
    width: 460px;
    height: 180px;
    margin-left: -230px; /* half its width to center it */
}

.stage.open-website {
    transform: translateY(100px);
    transition: transform 0.6s 0.4s;
}

.stage.open-website #website-drawer {
    transform: translateY(-100%);
    transition: transform 0.6s 0.4s;
}
```

cheat sheet for the new css rules here:

| rule | what it does |
|------|--------------|
| `left: 50%; margin-left: -230px;` | centers an `absolute` box (pushes it halfway, then pulls it back by half its width) |
| `transform: translateY(-100%)` | slides a box up by its own height (`translateX` slides left/right; positive = down/right, negative = up/left) |
| `transform: scale(0)` → `scale(1)` | shrinks a box down to invisible (`0`), then pops it back to full size (`1`). great for a center popup! |
| `transition: transform 0.6s 0.4s` | animates `transform` over `0.6s` after waiting `0.4s` (leave off `0.4s` when closing so it snaps back right away) |

### 3.2 opening it with javascript

remember why we named our object `id="website"` and our CSS class `.open-website`? because `"open-" + candy.id` builds `"open-website"` automatically for every single object so no 5 separate `if` statements needed!

in `script.js`, grab `.stage` at the top with your other grabs:

```js
const stage = document.querySelector(".stage");
```

then inside your `if` (right below `candy.classList.add("big");`), add:

```js
stage.classList.add("open-" + candy.id);
```

walk onto `#website` and you will see the green drawer slides right out!

now walk **away** from `#website`. notice it stays stuck open forever! just like `.big` earlier, nothing ever removes `open-website` (and once you add more drawers, classes pile up on `.stage` fighting over which way to slide).

![drawer stuck open after walking away](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797124769/drawer_opened_but_stuck.jpg)

the fix is one line right **before** your `for` loop to reset `.stage` on every move:

```js
stage.className = "stage";
```

here is your complete `script.js`:

```js
const glass = document.querySelector(".magnifying-glass");
const candies = document.querySelectorAll(".object");
const stage = document.querySelector(".stage");

let x = 0;
let y = 0;

document.onkeydown = function (event) {
    if (!event.key.includes("Arrow")) return;

    if (event.key === "ArrowUp") y -= 10;
    if (event.key === "ArrowDown") y += 10;
    if (event.key === "ArrowLeft") x -= 10;
    if (event.key === "ArrowRight") x += 10;

    if (x < 0) x = 0;
    if (x > 600) x = 600;
    if (y < 0) y = 0;
    if (y > 300) y = 300;

    glass.style.left = x - 10 + "px";
    glass.style.top = y - 10 + "px";

    stage.className = "stage";

    for (const candy of candies) {
        if (x === candy.offsetLeft && y === candy.offsetTop) {
            candy.classList.add("big");
            stage.classList.add("open-" + candy.id);
        } else {
            candy.classList.remove("big");
        }
    }
};
```

![one drawer opened](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797126694/opening_and_closing_drawer.gif)

if you made it here, your whole mechanic works!! go sip some water now!!
### 3.3 wire up your other 4 drawers

**task 12:** using the exact same pattern as `#website-drawer`, position and add `.open-*` rules in `style.css` for your other 4 drawers! (you don't need to touch `script.js` at all. `"open-" + candy.id` already handles them!)

**hints:**
- **bottom drawer (`#song-drawer`):** `bottom: 8px;`, slides `translateY(100%)`, stage shifts `translateY(-100px)`
- **left / right drawers (`#drawing-drawer`, `#list-drawer`):** center vertically with `top: 50%; margin-top: -150px;` (for a `300px` tall drawer), slide `translateX(-100%)` or `translateX(100%)`, stage shifts `translateX(150px)` or `translateX(-150px)`
- **center drawer (`#map-drawer`):** center both ways (`top: 50%; left: 50%; margin: -150px 0 0 -210px;`), set `z-index: 2; transform: scale(0);`, and open with `transform: scale(1);`

## stage 4: make it pretty & yours!

now that everything works, swap out those temporary grey/green test boxes and turn it into *your* desk! some ideas are:

1. **desk & drawers:** replace the plain backgrounds and borders on `.desk` and `.drawer` with your own colors, shadows, or a subtle pattern (i used a wood texture from [Transparent Textures](https://www.transparenttextures.com/)).
2. **extra drawers:** add as many drawers as you'd like! you can even fit two smaller drawers on the same side!
3. **drawer contents:** style your notes (`.drawer p`), polaroid photos (`.drawer img`), and rounded embeds (`.drawer iframe`).
4. **bonus challenge (drawer knobs/pulls!):** want little handles peeking out from under the desk? add `<div class="pull"></div>` inside each edge drawer and use the exact same `::before` / `::after` pseudo-element trick you learned on the magnifying glass handle!
5. **spotlight mode:** darken the whole desk except the circle inside your magnifying glass so you have to hunt for hidden objects in the dark! *(hint: add `overflow: hidden;` to `.desk` and `box-shadow: 0 0 0 9999px rgba(0, 0, 0, 0.85);` to `.magnifying-glass`!)*
6. **pop-up cards instead of sliding drawers:** skip the side slides and make *every* object pop up a card in the center using the same `transform: scale(0)` → `scale(1)` trick as `#map-drawer`.

### rules that break things if you change them
- **matching names:** an object's `id` (`drawing`) must match its CSS class (`.stage.open-drawing`) and drawer (`#drawing-drawer`)
- **multiples of 10:** every object's `top` (`0–300px`) and `left` (`0–600px`) must be a multiple of `10` so the glass can land on it
- **siblings, not children:** `.drawer` divs must stay next to `.desk` inside `.stage`, never inside `.desk`

### quick fixes

| problem | fix |
|---------|-----|
| arrow keys stop working after clicking Spotify/Maps | click anywhere on the desk or background so the page gets keyboard focus back |
| object zooms, but drawer doesn't slide | check that `id="X"` matches `.stage.open-X` and `#X-drawer` |
| glass passes right over an object | make sure its `top` and `left` are multiples of `10` |
| custom font won't load on GitHub Pages | check exact uppercase/lowercase spelling of your font filename |

that's a wrap! not bad for a single-day build, right? the mechanics are done! now go make it yours :D

note: if anything here didn't make sense, or if you got stuck on a weird bug, just hit me up on slack: **@Alisha**