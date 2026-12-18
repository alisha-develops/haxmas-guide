## magnify! an interactive desk with a movable magnifying glass and hidden drawers

> **level: intermediate.** html, css **and javascript**. new to html and css? start with the [peekaboo desk guide](https://github.com/alisha-develops/magnify/blob/main/peekaboo/GUIDE2.md) first: the same idea, no javascript.

hiii! how's advent been so far? welcome to day 5! websites don't have to be portfolios or online shops. they can be a desk with secret drawers, a treasure hunt, a love letter... this guide is part of **adventures in web**: building weird, personal things that only the web can do. today we'll build an interactive top view of a desk using plain html, css, and javascript for someone you love. it's december, so a **festive** look (candy canes, snow, red and green...) is very welcome! you'll create five scattered objects, move a magnifying glass between them with the arrow keys, and reveal hidden drawers by landing on each one.

![full demo](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797014367/full_demo_for_desk.jpg)

along the way, you'll learn about keyboard events, css positioning, transforms, and transitions. feel free to use this as a learning reference, but don't submit an exact copy. switch up the theme, colors, objects, and interactions to make it your own!

> **about 2 hours**, including making it your own. every step is small, so you see what each line does instead of pasting big blocks: a task and a hint first, then what i did.
>
> **want to see where we're going?** here's the [live demo](https://alisha-develops.github.io/magnify/). if you get really stuck, compare with my [finished code](https://github.com/alisha-develops/magnify), but try to fix it yourself first, because spotting the difference is half the learning!

### before you start

- **vs code.** a free code editor. [download it](https://code.visualstudio.com) if you don't have it yet.
- **hackatime**, so your coding time gets tracked. set it up **before** you write any code, following the [hackatime vs code docs](https://hackatime.hackclub.com/docs/editors/vs-code). (already set up? you're good!)
- any modern browser (chrome, firefox, edge, etc.)
- a small transparent icon for your desk objects (i used `candy.png`). you can add different ones and as many as you'd like!
- a [github](https://github.com) account and [git](https://git-scm.com) installed (we'll save your progress as we go, and put it online at the end)

## stage 1: html and basic css (20-25 min)

we'll build the page piece by piece. the html is short, and the css grows a few lines at a time, so after every step you can check your preview and see exactly what changed.

### folder setup

> **tip:** to see your changes live as you code, open the extensions tab in vs code (`Ctrl + Shift + X`), search for **live preview** (by Microsoft), and install it. then right-click `index.html` → **Show Preview** and your page will update automatically as you type!

create `index.html`, `style.css`, `script.js` to have a folder like this before we start (keep the main page named `index.html`, because that's the file a website opens first!):

![folder setup](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797005448/folder_for_haxmas_guide.jpg)

#### save your progress with git

you'll save a "commit" (a snapshot with a note) at the end of each stage, so by the end you'll have a history of how the project grew. vs code can do all of it with buttons. let's set it up now:

1. click the **source control** icon in the left bar (the one that looks like a branch), or press `Ctrl + Shift + G`
2. click **initialize repository**

![source control panel with the initialize repository button](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797338496/source_control_panel_with_the_initialize_repository_button.jpg)

we'll make the first commit at the end of stage 1, so come back here then! for now, let's build the page.

## the html

go to your `index.html`, type `!`, and hit `enter` (or `tab`) to auto generate the html boilerplate. then link `style.css` and `script.js` like this:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="style.css">
    <title>magnify!</title> <!-- this is where you can set name for your project! -->
</head>
<body>
    <!-- our desk will go here -->
    <script src="script.js"></script>
</body>
</html>
```

**this is what's happening here:** `<head>` holds invisible setup (the tab name and the link to your css), `<body>` holds everything you see, and `<script>` goes at the bottom so the browser loads all your html before javascript tries to find things on the page.

two quick html concepts you'll use everywhere:
- `<div>` is just an invisible box used to group things together.
- `class="..."` is a reusable label you can give to many boxes (like all 5 drawers sharing `class="drawer"`), while `id="..."` is a unique name for one specific box (like `id="song-drawer"`). css uses `.` to select classes and `#` to select ids.

now imagine looking straight down at a desk: four drawers hide *underneath* it (top, bottom, left, right), objects sit *on top* of it, and the magnifying glass floats above everything.

**task 1:** before scrolling down, think about where the `.drawer` divs should live. *inside* `.desk`, or *next to* `.desk` inside a wrapper div?

<details>
<summary>answer</summary>

**next to it.** a box can never go *behind* its own parent's background, no matter how low its `z-index` is. let's look at both, so you can see the difference.

</details>

**the wrong way:** drawers trapped inside the desk.

```html
<div class="desk">
    <div class="drawer"></div>
    <div class="object"></div>
</div>
```

even though the desk has a higher `z-index` than the drawer, the drawer is still stuck sitting *on top of* the desk, because it lives inside it:

![wrong layering](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797015208/wrong_layering.jpg)

**the right way:** wrap both in a `.stage` div so the drawers and the desk are **siblings**.

```html
<div class="stage">
    <div class="drawer"></div>
    <div class="desk">
        <div class="object"></div>
    </div>
</div>
```

now the drawer disappears cleanly behind the desk! :D

![correct layering](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797015029/correct_layering.jpg)

<details>
<summary>want to see this yourself? try the boxes</summary>

paste this into `style.css`:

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

1. put the **wrong way** html inside your `<body>`. the green drawer sits on top of the desk.
2. now change it to the **right way** html. the drawer hides behind the desk.

**when you're done, delete this css and the test html** (put the `<!-- our desk will go here -->` comment back if you removed it), because we'll build the real page in a minute!

</details>

now put the whole thing in your page. replace the `<!-- our desk will go here -->` comment with this:

```html
<div class="stage">
    <div class="drawer" id="website-drawer"><p>a note for you</p></div>
    <div class="drawer" id="drawing-drawer"><p>a drawing</p></div>
    <div class="drawer" id="map-drawer"><p>a special place</p></div>
    <div class="drawer" id="list-drawer"><p>a list</p></div>
    <div class="drawer" id="song-drawer"><p>our song</p></div>

    <div class="desk">
        <div class="object" id="website"></div>
        <div class="object" id="drawing"></div>
        <div class="object" id="map"></div>
        <div class="object" id="list"></div>
        <div class="object" id="song"></div>
        <div class="magnifying-glass"></div>
    </div>
</div>
```

a few things to notice:
- each object's `id` matches its drawer (`website` → `website-drawer`). javascript will use that match later to open the right drawer.
- the drawers just have a quick note for now. we'll fill them with your real memories in stage 4.

**make it yours:** add as many objects as you'd like (i used 5). each object needs a matching drawer (`id="note"` + `id="note-drawer"`), and in stage 3 you'll write its slide-out css too. press `shift + alt + down` (`shift + option + down` on mac) to duplicate a line, then just change the `id` and keep the same `class`!

### the css

we'll build the css in three parts, a few lines at a time. after **every step**, save and look at your live preview. the point isn't to paste, it's to see what each line changes!

#### part 1: the page, the desk and the drawers

**step 1: the page.** start with the pink background. add this to `style.css`:

```css
body {
    margin: 0;
    background: #f58cbb;
}
```

you should see a pink page. browsers add an `8px` gap around every page by default, and `margin: 0` removes it (try deleting it and look at the white edge!).

**step 2: the desk.** give `.desk` a size and color, and give the `.stage` its size:

```css
.desk {
    position: relative;
    width: 700px;
    height: 400px;
    border: 4px solid black;
    background: #eeeeee;
    z-index: 1;
}

.stage {
    position: relative;
    width: 708px;
    height: 408px;
}
```

a light grey rectangle appears. a few things happened here:
- `.stage` is `708px × 408px`, which is the desk's `700px × 400px` plus its `4px` border on each side.
- `position: relative` makes each box the "home base" for anything with `position: absolute` inside it (the glass, the objects and the drawers will all use this).
- `z-index: 1` says "i sit in front". we'll use it in a minute!

you'll also see some plain text above the desk, pushing it down. that's the notes inside your five drawers (`a note for you`, `a list`...), because the drawers have no style yet. let's fix that now.

**step 3: the drawers.** add this:

```css
.drawer {
    position: absolute;
    box-sizing: border-box;
    width: 300px;
    height: 150px;
    border: 3px solid green;
    background: #cccccc;
    z-index: 0;
}
```

the text disappears and the desk moves back to the top. `position: absolute` takes a box **out of the normal flow**, so it stops pushing things around. all five drawers are now piled up in the top-left corner of the stage, and the desk (`z-index: 1`) is **in front** of them (`z-index: 0`). that's exactly what we want: they're hiding.

**try it:** change `.drawer`'s `z-index` from `0` to `2`. the five drawers jump in front of the desk! change it back to `0`.

(the green border and grey fill are temporary, so we can see the boxes while we build. you'll style real drawers in stage 4.)

**step 4: center it.** right now the desk sticks to the corner. we'll fix that with **flexbox**, and we add it to `body` one line at a time:

```css
    display: flex;
    justify-content: center;
```

`display: flex` tells the body to arrange its children, and `justify-content: center` pushes them to the middle **left to right**. the desk slides to the horizontal center.

now add these to finish the job:

```css
    min-height: 100vh;
    align-items: center;
    overflow: hidden;
```

`align-items: center` centers **top to bottom**, but that only works if the body is as tall as your window, which is what `min-height: 100vh` does (`vh` = 1% of the window height). `overflow: hidden` stops scrollbars from popping up when the drawers slide open later.

your `body` should now look like this:

```css
body {
    margin: 0;
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    background: #f58cbb;
    overflow: hidden;
}
```

you should see a pink page with your desk in the middle:

![after body styling](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797016679/after_body_styling.jpg)

**optional:** to see what the centering lines do, comment out `align-items: center;` (the desk jumps to the top) or `justify-content: center;` (it snaps to the left), then put them back. this is what it looks like with them commented out:

![before body styling](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797016680/before_body_styling.jpg)

**make it yours:**
- **desk size or shape:** make `.desk` bigger, or give it equal `width` and `height` + `border-radius: 50%;` for a round table (just update `.stage` to `desk + 8px` for the border!). two things to know: the glass limits in stage 2 come from the desk size, so you'll swap in your own numbers there, and a round table has empty corners, so keep your objects toward the middle.
- **colors & drawers:** swap the page and desk colors for your theme, and resize `.drawer` to be smaller or bigger too!

#### part 2: the magnifying glass

remember `<div class="magnifying-glass"></div>`? it's just **one** empty div! we'll turn it into a glass in four steps.

**step 1: a box in the corner.**

```css
.magnifying-glass {
    position: absolute;
    top: 0;
    left: 0;
    width: 100px;
    height: 100px;
    background-color: rgba(173, 216, 230, 0.35);
}
```

you should see a pale blue square in the top-left corner of the desk. `position: absolute` with `top: 0; left: 0;` pins it to the corner of the desk (the nearest `relative` parent). the `0.35` in `rgba` means it's only `35%` solid, so you can see through it.

**step 2: make it round.** add this inside the rule:

```css
    border-radius: 50%;
```

now it's a circle. `50%` means "round each corner by half the box", and four half-rounded corners make a circle.

**step 3: add the rim.**

```css
    border: 10px solid rgb(92, 82, 82);
    box-sizing: border-box;
```

now there's a grey ring. take `box-sizing: border-box;` out and look closely: the circle grew from `100px` to `120px`, because the border was added *outside* the size. put it back, and the `10px` border stays *inside* the `100px`. (the drawers use it too, so their border doesn't make them bigger.)

**step 4: make it look like glass.**

```css
    box-shadow: inset 0 0 15px rgba(255, 255, 255, 0.8);
    z-index: 10;
```

`inset` draws the shadow *inside* the rim, so it looks like a glassy edge, and `z-index: 10` keeps the glass above everything.

you should see a glass ring in the top-left corner of your desk:

![the glass!](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797019048/the_glass.jpg)

##### the handle (a pseudo-element!)

for the handle we won't make another div. we use a **pseudo-element** (`::after`), a fake child element created purely in css. build it in three steps:

**step 1: a plain bar.**

```css
.magnifying-glass::after {
    content: "";
    position: absolute;
    top: 70px;
    left: 69px;
    width: 12px;
    height: 55px;
    background: rgb(77, 39, 4);
    border-radius: 6px;
}
```

you *must* include `content: "";`, or css refuses to draw the pseudo-element at all! (delete it and see!) the rest is just like any normal box: a thin brown bar, `position: absolute` so it sits relative to the glass, with rounded ends. right now it points straight down.

**step 2: tilt it.**

```css
    transform: rotate(-45deg);
```

it tilts, but it spins around its **middle**, so it ends up in the wrong place and looks detached.

**step 3: change where it pivots.**

```css
    transform-origin: top center;
```

now it pivots from its **top edge**, so it swings out from the glass rim like a real handle.

you should see the full magnifying glass:

![stick of the glass!](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797019409/full_magnifying_glass.jpg)

<details>
<summary>what every line of the handle does</summary>

```css
.magnifying-glass::after {
    content: ""; /* required! without this, css won't draw it at all */
    position: absolute; /* places the handle relative to the glass ring */
    top: 70px; /* nudges it down to the bottom-right rim */
    left: 69px;
    width: 12px; /* thickness of the handle */
    height: 55px; /* length of the handle */
    background: rgb(77, 39, 4); /* brown handle color */
    border-radius: 6px; /* rounds the ends of the bar */
    transform-origin: top center; /* pivots from the top edge instead of the middle */
    transform: rotate(-45deg); /* angles it out from the glass */
}
```

</details>

**want a challenge?** try tweaking the handle color, length, or angle to match your theme!

#### part 3: the objects

last part: the five candies. build one first, then place the rest.

**step 1: one object with an icon.**

```css
.object {
    position: absolute;
    width: 80px;
    height: 80px;
    background-image: url("candy.png");
}
```

you'll see a big candy in the top-left corner (all five are stacked on top of each other, so it looks like one). the icon is huge, because by default a background image shows at full size and repeats like tiles.

**step 2: shrink and center the icon.** add:

```css
    background-size: 25px;
    background-repeat: no-repeat;
    background-position: center;
```

`background-size: 25px` shrinks it, `background-repeat: no-repeat` stops it from tiling, and `background-position: center` centers it in the `80px` box. (the icons are small on purpose. in stage 2 they'll *grow*!)

**step 3: place the first one.** now each object gets its own spot, using its `id` (`#`):

```css
#website {
    top: 40px;
    left: 40px;
}
```

`top` pushes a box down from the top edge of `.desk`, and `left` pushes it right from the left edge. one candy moves out, and the other four are still stacked in the corner.

**try it:** change `#website`'s `left` to `100px` and watch the candy move. put it back!

**step 4: place the other four.**

```css
#drawing {
    top: 280px;
    left: 40px;
}

#map {
    top: 160px;
    left: 310px;
}

#list {
    top: 40px;
    left: 560px;
}

#song {
    top: 280px;
    left: 560px;
}
```

> **important:** the glass will move in `10px` steps, so keep every object's `top` between `0px–300px`, every `left` between `0px–600px`, and make sure every number is a **multiple of 10** (like `40px`, `160px`, `280px`). if you put an object at `left: 45px`, the glass will step right past it!

you should see five candies scattered on your desk. place yours wherever you want (just keep to multiples of 10)!

![all objects placed](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797023769/all_candies_placed.jpg)

**make it yours:** change the colors, swap `candy.png` for your own icon, or move the objects around. this is the one time in the guide you can mess with the layout freely.

<details>
<summary>something doesn't look right? check this:</summary>

| problem | what to check |
| :--- | :--- |
| the drawers show up on top of the desk | `.drawer` divs must stay next to `.desk` inside `.stage`, never inside `.desk` |
| my icon doesn't show | check the file path and name, since `Candy.png` and `candy.png` are different on github pages |

</details>

**save point 1: your page is built! save it.**

1. in **source control**, type a message in the box, like `add html and css for the desk, drawers and glass`
2. click **commit** (if it asks about staging changes, click **yes** or **always**)

![commit](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797338496/typing_a_commit_message_and_clicking_commit.jpg)

3. click **publish branch**, choose **public**, and sign in to github in the browser window that pops up

![the publish branch button and the public or private choice](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797338495/add_html_and_css_for_the_desk_drawers_and_glass.jpg)

refresh your repository on github to see your files! a commit message says **what changed**, so future-you can read it.

if the commit fails with "please tell me who you are", open the terminal (`Ctrl + ~`) and run these once, with your own name and your github email, then try again:

```bash
git config --global user.name "YOUR NAME"
git config --global user.email "YOUR_GITHUB_EMAIL"
```

now let's make that glass move!

## stage 2: javascript! (30-35 min)

### making the glass walk

okay now your glass is pretty, but it just sits there. let's make it walk with the arrow keys! this is only about 15 lines of javascript.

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

**task 2:** write the code under each comment so that when you press an arrow key, the glass moves `10px` in that direction and never leaves the desk. don't delete the comments, they're your map!

**hints:**
- grab the glass with `document.querySelector(".magnifying-glass")`
- remember where it is with two variables (use `let`), `x` and `y`, that both start at `0`
- `document.onkeydown = function (event) { ... }` runs every time a key is pressed, and `event.key` tells you which one it was (like `"ArrowUp"`)
- on screens, `y = 0` is the **top**, so `ArrowUp` takes away from `y` (and `ArrowDown` adds to it!)
- to stop it escaping: if `x` goes below `0`, set it back to `0`. the desk is `700px` wide and the glass is `100px`, so the biggest `x` is `600`. what's the biggest `y`? (check the `height` in your `.desk` styling for a hint! if you changed the desk's size, the rule is the same: desk size minus `100`.)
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

you've typed `event.key === "ArrowUp"` a few times now, so let's see what those three equals signs do. open your page in your normal browser (in vs code live preview, click the `☰` menu → **open in browser**), press `F12`, click **console**, and type each line below (press `enter` after each one). before you press enter, guess what it will say!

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

#### optional: does the order really matter? let's find out

- **try 1: move before update.** cut the two `glass.style` lines and paste them *above* the four `if (event.key === ...)` lines. now walk around.
  - what happens: the glass is always **one step behind** your keys. the screen is updated with the *old* `x` and `y`, and only then do they change. put it back.

- **try 2: variables inside the function.** move `let x = 0; let y = 0;` *inside* the function, right under the first line. now press `ArrowRight` a few times.
  - what happens: the glass moves once and gets stuck! the variables are created from scratch on every key press, so they forget where the glass was. variables that need to be *remembered* have to live **outside** the function. put them back.

**the rule to remember:** decide the numbers first, limit them, *then* draw.

### magnifying the objects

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

remember we shrank the icons to `25px` on purpose? javascript will add the class `big` to an object, and css does the rest! the icon grows to `80px`, and `transition` makes it grow smoothly instead of jumping.

#### step 4: check

our recipe gets one more step, and it goes **last**:

1. **update**: change `x` and `y`
2. **limit**: keep them inside the desk
3. **move**: show the new position on screen
4. **check**: is the glass on an object? if so, zoom it

before we write the check, let's look at the numbers it will use.

**task 3:** add `console.log(x, y);` as the last line inside your `onkeydown` function. open your page in your normal browser, press `F12`, and click **console**. click on the page (so the keys go to the page, not the console), then walk the glass until the candy looks **as centered in the ring as you can get it**. try one step either side to compare. if the console says `40 40`, take one step up and left and compare again: which one looks more centered?

what does the console say? now look at that object's `top` and `left` in your css. do the numbers match?

![console showing the x and y numbers next to the css rule for the object](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797117920/console_showing_the_x_and_y_numbers_next_to_the_css_rule_for_the_object_-_edited.png)

the console says about `30 30`, but `#website` is at `top: 40px; left: 40px`.

the glass looks right, but the numbers don't agree. that's a problem, because in the next task we'll zoom an object when `x` and `y` **equal** its `top` and `left`. you'd be standing right on it and nothing would happen.

#### why do they disagree?

`top` and `left` place the **top-left corner** of a box. the glass is a 100px box and the candy's box is 80px, so there's 10px of extra space on each side (`(100 - 80) / 2 = 10`). that's why the glass looks centered when its corner is 10px **before** the candy's corner.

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

> **if you change the size of the glass or the objects later:** the `10` comes from `(glass size − object size) / 2`, which is `(100 − 80) / 2`. recalculate it with your new sizes, and use your number in the css (`top` and `left`) and the js (`x - 10` and `y - 10`).

before we write the check, we need two small tools. try both in the console!

**`&&` means "and".** to know the glass is on an object, **two** things have to be true: it's on the object's `left` **and** on its `top`. what do these print?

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

so `x === candy.offsetLeft && y === candy.offsetTop` reads: "the glass is on this object's `left` **and** on its `top`". (`offsetLeft` and `offsetTop` are just the object's `left` and `top` from your css, `40` and `40` for `#website`.)

**`classList` is how javascript changes an object's classes.** every element keeps its classes in a list, and css reacts right away, because `.object.big` only applies to objects that have the class `big`. watch the website candy while you run these:

```js
document.querySelector("#website").classList.add("big")
document.querySelector("#website").classList.remove("big")
```

read it left to right: `candy` (this object) → `.classList` (its list of classes) → `.add("big")` (put `big` in it). javascript only adds or removes one word, and the css does the growing!

**task 4a:** let's start small. make just your `#website` object zoom when the glass lands on it.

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

**task 4b:** now do the same for all five objects. you could copy the `if` five times, but that's a lot of repeating. there's a better way which is a **loop**! `for (const candy of candies)` means "go through the objects one at a time, and call the current one `candy`", and the code inside the `{ }` runs once for each object. grab them with your other grabs at the top (`const candies = document.querySelectorAll(".object");`), then put your `if` / `else` inside the loop, using `candy` instead of `website`. delete your single `#website` version (the `const website` line too).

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

#### optional: let's break it for better understanding!

**try: only check `x`.** delete `&& y === candy.offsetTop` from your `if`. walk the glass up and down along the left edge of the desk.
 - what happens: both objects in that column zoom at the same time, no matter how far apart they are! with only `x` checked, the glass counts as "on" an object whenever it's in the same column. that's why we need `&&`, so it has to match both `x` and `y`. put it back.

![two objects in the same column both zoomed at once](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797116643/two_objects_in_the_same_column_both_zoomed_at_once.jpg)

<details>
<summary>something doesn't look right? check this:</summary>

| problem | what to check |
| :--- | :--- |
| the arrow keys do nothing | click inside your preview first so it can hear your keys. then check that `<script src="script.js"></script>` is at the bottom of `<body>`, and press `F12` → **console** to look for red error messages |
| the glass passes right over an object | every object's `top` (`0–300px`) and `left` (`0–600px`) must be a multiple of `10` |
| the object doesn't zoom when the glass is on it | check that the glass lines use `x - 10` and `y - 10`, and that `offsetLeft` and `offsetTop` have a capital `L` and `T` |

</details>

**save point 2: your glass walks and zooms!** type a message like `make the glass walk and zoom the objects`, click **commit**, then **sync changes**.

## stage 3: sliding the drawers! (about 25 min)

remember: we're still using plain boxes so you can see the mechanic clearly. decoration comes last!

### sliding the first drawer open with css

here's the plan. when javascript adds the class `open-website` to `.stage`, two things happen at once:
1. `#website-drawer` slides **up** out from behind the desk
2. `.stage` shifts **down**, so the open drawer doesn't get cut off at the top of your screen

javascript comes next. for now, we'll be the javascript ourselves: open your page in your normal browser, press `F12`, click **console**, and use these two lines to open and close the drawer by hand (you met `classList` in stage 2!):

```js
document.querySelector(".stage").classList.add("open-website")
document.querySelector(".stage").classList.remove("open-website")
```

nothing happens yet, so let's build it, one step at a time.

**step 1: place the drawer.** add this to `style.css`:

```css
#website-drawer {
    top: 8px;
    left: 50%;
    width: 460px;
    height: 180px;
    margin-left: -230px;
}
```

nothing changes on screen, because the drawer is still hiding behind the desk. but it's now `460px` wide and centered. `left: 50%` pushes its left edge to the middle of the stage, and `margin-left: -230px` (half of `460px`) pulls it back, so the **middle** of the drawer is in the middle.

**step 2: slide it out by hand.** add one line to the same rule:

```css
    transform: translateY(-100%);
```

the drawer pops out above the desk. `translateY` slides a box up or down, and `-100%` means "up by my own height" (`180px` here). negative is up, positive is down. delete the line again.

**step 3: only when the class is there.** now we make that same slide wait for the class. add this new rule:

```css
.stage.open-website #website-drawer {
    transform: translateY(-100%);
}
```

read it right to left: *the* `#website-drawer` *inside a* `.stage` *that also has the class* `open-website`. go to the console and run the `add` line, then the `remove` line. the drawer jumps out and back in.

**step 4: make it smooth.** jumping is boring. add this rule anywhere:

```css
.stage,
.drawer {
    transition: transform 0.6s;
}
```

run `add` and `remove` again. the drawer glides. `transition: transform 0.6s` means "whenever `transform` changes, take `0.6s` to get there instead of jumping".

**step 5: move the stage too.** run `add` and look at the top of your screen: the open drawer might get cut off! so we shift the whole stage down:

```css
.stage.open-website {
    transform: translateY(100px);
}
```

why `100px`? the drawer is `180px` tall, and sticking out of the desk it makes everything taller by `180px`. shifting down by about half of that keeps the whole thing centered on screen.

**step 6: wait a moment before opening.** in your final project, the candy zooms first, and *then* the drawer should slide out. add a delay to **both** open rules:

```css
    transition: transform 0.6s 0.4s;
```

so they end up looking like this:

```css
.stage.open-website {
    transform: translateY(100px);
    transition: transform 0.6s 0.4s;
}

.stage.open-website #website-drawer {
    transform: translateY(-100%);
    transition: transform 0.6s 0.4s;
}
```

`transition: transform 0.6s 0.4s` means "animate `transform` over `0.6s`, after waiting `0.4s`". and why doesn't *closing* wait? whichever state the box is **going to** decides which transition is used. when you remove the class, the box goes back to the normal rules, which only have `0.6s` and no delay, so it snaps right back.

cheat sheet for the new css rules:

| rule | what it does |
|------|--------------|
| `left: 50%; margin-left: -230px;` | centers an `absolute` box (pushes it halfway, then pulls it back by half its width) |
| `transform: translateY(-100%)` | slides a box up by its own height (`translateX` slides left/right; positive = down/right, negative = up/left) |
| `transform: scale(0)` → `scale(1)` | shrinks a box down to invisible (`0`), then pops it back to full size (`1`). great for a center popup! |
| `transition: transform 0.6s 0.4s` | animates `transform` over `0.6s` after waiting `0.4s` (leave off `0.4s` when closing so it snaps back right away) |

### opening it with javascript

remember why we named our object `id="website"` and our CSS class `.open-website`? because `"open-" + candy.id` builds `"open-website"` automatically for every single object, so no 5 separate `if` statements needed!

in `script.js`, grab `.stage` at the top with your other grabs:

```js
const stage = document.querySelector(".stage");
```

then inside your `if` (right below `candy.classList.add("big");`), add:

```js
stage.classList.add("open-" + candy.id);
```

walk onto `#website` and you will see the drawer slide right out!

now walk **away** from `#website`. notice it stays stuck open forever! just like `.big` earlier, nothing ever removes `open-website` (and once you add more drawers, classes pile up on `.stage` fighting over which way to slide).

![drawer stuck open after walking away](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797124769/drawer_opened_but_stuck.jpg)

the fix is one line right **before** your `for` loop to reset `.stage` on every move:

```js
stage.className = "stage";
```

here is your complete `script.js`:

```js
// 1. grab the glass, the objects and the stage from the page
const glass = document.querySelector(".magnifying-glass");
const candies = document.querySelectorAll(".object");
const stage = document.querySelector(".stage");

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
    glass.style.left = x - 10 + "px";
    glass.style.top = y - 10 + "px";

    // e. check: is the glass on an object? zoom it and open its drawer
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

### wire up the other drawers

**task 5:** using the exact same pattern as `#website-drawer`, position and add `.open-*` rules in `style.css` for two more drawers: the bottom one (`#song-drawer`) and the center one (`#map-drawer`). (you don't need to touch `script.js` at all. `"open-" + candy.id` already handles them!)

**hints:**
- **bottom drawer (`#song-drawer`):** the same size and centering as the website drawer, but `bottom: 8px;` instead of `top`. it slides `translateY(100%)`, and the stage shifts `translateY(-100px)`
- **center drawer (`#map-drawer`):** it doesn't slide, it **pops up**. center it both ways (`top: 50%; left: 50%; margin: -150px 0 0 -210px;` for a `420px × 300px` drawer), set `transform: scale(0);`, and open with `transform: scale(1);`. give it `z-index: 2;` too, so it sits **on top of** the desk (`z-index: 1`) instead of hiding under it like the other drawers (remember the layering in stage 1?)

the left and right drawers (`#drawing-drawer` and `#list-drawer`) are the bottom one turned sideways: they use `translateX` instead of `translateY`. so you don't need to write them yourself, just copy them from my css below.

**you should see:** each object opens its own drawer, and the stage moves to keep it on screen.

<details>
<summary>stuck? here's my css for all four</summary>

```css
#song-drawer {
    bottom: 8px;
    left: 50%;
    width: 460px;
    height: 180px;
    margin-left: -230px;
}

#drawing-drawer {
    top: 50%;
    left: 8px;
    width: 320px;
    height: 300px;
    margin-top: -150px;
}

#list-drawer {
    top: 50%;
    right: 8px;
    width: 320px;
    height: 300px;
    margin-top: -150px;
}

#map-drawer {
    top: 50%;
    left: 50%;
    width: 420px;
    height: 300px;
    margin: -150px 0 0 -210px;
    z-index: 2;
    transform: scale(0);
}

.stage.open-song {
    transform: translateY(-100px);
    transition: transform 0.6s 0.4s;
}

.stage.open-song #song-drawer {
    transform: translateY(100%);
    transition: transform 0.6s 0.4s;
}

.stage.open-drawing {
    transform: translateX(150px);
    transition: transform 0.6s 0.4s;
}

.stage.open-drawing #drawing-drawer {
    transform: translateX(-100%);
    transition: transform 0.6s 0.4s;
}

.stage.open-list {
    transform: translateX(-150px);
    transition: transform 0.6s 0.4s;
}

.stage.open-list #list-drawer {
    transform: translateX(100%);
    transition: transform 0.6s 0.4s;
}

.stage.open-map #map-drawer {
    transform: scale(1);
    transition: transform 0.6s 0.4s;
}
```

</details>

<details>
<summary>something doesn't look right? check this:</summary>

| problem | what to check |
| :--- | :--- |
| the object zooms, but the drawer doesn't slide | an object's `id` (`drawing`) must match its css class (`.stage.open-drawing`) and its drawer (`#drawing-drawer`) |

</details>

**save point 3: the drawers slide!** type a message like `slide the drawers open with css and js`, click **commit**, then **sync changes**.

## stage 4: make it pretty & yours! (40-45 min)

the mechanic works, but right now it's just grey boxes. let's turn it into *your* desk! you can do the parts in any order. fill the drawers and style them first (about 15 min), then spend the rest on challenges and your own ideas.

> before you style anything, pick a theme for your desk and 2–3 colors to match! **festive themes are highly encouraged** (candy cane, snowy night, christmas tree, wrapped presents...), but cozy wood study, pastel stationery or a retro computer are great too!

### put your memories inside the drawers

each drawer is just a `div`, so anything you can put on a web page can go inside. here are some ideas:

| drawer | what to put | how |
| :--- | :--- | :--- |
| `#website-drawer` | a page or note for them | `<iframe src="your-link">` or a `<p>` |
| `#drawing-drawer` | a photo or drawing | `<img src="images/photo.jpg" alt="...">` |
| `#list-drawer` | "10 things i love about you" | a `<ul>` with `<li>` items |
| `#song-drawer` | your song | on spotify: share → embed track → paste the `<iframe>` |
| `#map-drawer` | a place that matters to you | on google maps: share → embed a map → paste the `<iframe>` |

you're not stuck with one thing per drawer either. mix and match! you can put a photo + a caption + a link together, or a gif, a mini playlist, whatever fits your theme.

```html
<div class="drawer" id="drawing-drawer">
    <img src="images/photo.jpg" alt="a photo of us">
    <p>our favorite trip :)</p>
</div>
```

here's what 3 of my drawers look like :D

![my drawers' html](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797013397/html_with_3_drawers.jpg)

> some websites refuse to be shown inside an `<iframe>`. if yours stays blank, try a different link, or use a `<p>` instead.

### make it look like a drawer

**task 6:** change your `.drawer` rule so it looks like a real drawer and keeps whatever is inside it tidy.

**hints:**
- `background`, a thick `border`, and `border-radius` make the box (use colors that match your theme!)
- `box-shadow: inset 0 0 20px rgba(0, 0, 0, 0.4);` darkens the inside edges, so it looks hollow
- `padding` stops the content touching the edges
- images and iframes need to fit: `.drawer img` gets `max-width: 100%;`, `.drawer iframe` gets `border: 0;`

<details>
<summary>answer</summary>

change the values in your existing `.drawer` rule (swap the colors to match your theme!) and add the two new ones below it:

```css
.drawer {
    background: #c9a36b;
    border: 6px solid #6b4423;
    border-radius: 8px;
    box-shadow: inset 0 0 20px rgba(0, 0, 0, 0.4);
    padding: 12px;
}

.drawer img {
    max-width: 100%;
}

.drawer iframe {
    border: 0;
}
```

</details>

### challenges (pick one or two!)

each challenge has a goal and a hint. try it first, and open the dropdown only if you're stuck. the polaroid one is quicker, and the pulls take longer. if you're fast, do both!

**challenge 1: polaroid photos.** make the photo in your drawer look like a polaroid dropped on the desk.

hints:
- a polaroid has a white frame that's thicker at the **bottom**: look at `padding` and `background`
- `transform: rotate(...)` tilts it, like the handle on the glass
- `box-shadow` makes it look like it's lying on something

![my polaroid](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797203766/polaroid.jpg)

<details>
<summary>stuck? my code</summary>

```css
.drawer img {
    display: block;
    box-sizing: border-box;
    max-width: 100%;
    max-height: 160px;
    margin: 0 auto;
    padding: 8px 8px 26px;
    background: #fff8ee;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.6);
    transform: rotate(-3deg);
}
```

</details>

**challenge 2 (harder): brass drawer pulls.** add a little handle that peeks out past the edge of the desk, so you can see it even when the drawer is closed.

> **quick refresher on pseudo-elements (`::before` & `::after`):** every html box comes with **two free extra boxes** you can create purely in css (no extra `<div>` needed!). to make one show up, it always needs 3 things: `content: "";`, `position: absolute;`, and a `width` + `height` + `background`. you can use this trick for anything! drawer pulls, tape on a polaroid, bookmark ribbons, or 3d edges!

hints:
- add `<div class="pull" id="pull-top"></div>` inside the top drawer
- a pull is a bar with two little posts, so use `::before` and `::after` for the posts
- a **negative** `top` (like `-30px`) puts it outside its drawer
- `linear-gradient(...)` gives a metal shine instead of a flat color
- when the top one works, make the other three! the bottom one is the same idea flipped. for left and right, swap the bar's `width` and `height`, and put the posts on the side facing the drawer

![desk with pulls](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797203918/desk_with_pulls.jpg)

<details>
<summary>stuck? my code for the top pull</summary>

```css
.pull {
    position: absolute;
    border-radius: 6px;
    box-shadow: 0 3px 6px rgba(0, 0, 0, 0.5);
}

.pull::before,
.pull::after {
    content: "";
    position: absolute;
    box-shadow: 0 2px 3px rgba(0, 0, 0, 0.5);
}

#pull-top {
    top: -30px;
    left: 50%;
    width: 70px;
    height: 12px;
    margin-left: -35px;
    background: linear-gradient(#f6e3a1, #c9a13b 55%, #8a6a1c);
}

#pull-top::before,
#pull-top::after {
    top: 100%;
    width: 5px;
    height: 16px;
    background: linear-gradient(90deg, #8a6a1c, #c9a13b, #8a6a1c);
}

#pull-top::before {
    left: 10px;
}

#pull-top::after {
    right: 10px;
}
```

the trick is `top: -30px`: the pull sits **outside** its drawer, so it sticks out past the edge of the desk and you can see it even when the drawer is closed.

for the bottom pull, use `bottom: -30px` and put the posts at `bottom: 100%`. for left and right, the bar's gradient and the posts' gradient swap directions: the one that had `90deg` loses it, and the other gains it.

</details>

### more ideas to try

only hints here, plus a few lines of code where the syntax is hard to guess. the rest is your part of the project!

- **make it festive.** two easy ones, and you only change css you already have!

  - **candy canes.** give the handle red and white stripes, and the desk a striped border. change the `background` in your handle rule, and swap the desk's `border` for these two lines (keep the `4px`!):

    ```css
    .magnifying-glass::after {
        background: repeating-linear-gradient(45deg, #c0392b 0 6px, #ffffff 6px 12px);
    }

    .desk {
        border: 4px solid;
        border-image: repeating-linear-gradient(45deg, #c0392b 0 8px, #ffffff 8px 16px) 4;
    }
    ```

    `repeating-linear-gradient` repeats a stripe pattern: *"at a 45 degree angle, red for 6px, then white for 6px, again and again"*. (a border image ignores `border-radius`, so it won't curve on a round table.)

  - **snow.** a dark blue sky with falling snow, made only from the page background. replace your `body`'s `background` line with these:

    ```css
    background-color: #12304a;
    background-image: radial-gradient(circle, white 2px, transparent 3px), radial-gradient(circle, white 1px, transparent 2px);
    background-size: 90px 90px, 50px 50px;
    animation: snow 12s linear infinite;
    ```

    then add this rule anywhere:

    ```css
    @keyframes snow {
        to {
            background-position: 0 90px, 25px 85px;
        }
    }
    ```

    here's what's new:
    - `@keyframes snow` is a little **animation recipe** with a name. ours has one step, `to`, which says "end here". the dots start where they are and slide down by `90px`, exactly one tile, so when it starts again you can't see the jump.
    - `animation: snow 12s linear infinite` is how you use the recipe: *"play the one called `snow`, take `12s`, move at an even speed (`linear`), and never stop (`infinite`)."*
    - try changing `12s` to `4s` for a blizzard, or `40s` for gentle snow.

    each `radial-gradient` is a snow dot that tiles across the page. *idea: swap `candy.png` for a tree, a present or a star icon, and use red, green and gold.*

- **spotlight mode.** darken the whole desk except the circle inside your glass, so you have to hunt for the objects in the dark and fade the dark out whenever a drawer opens so you can actually see it!

  ```css
  .magnifying-glass {
      box-shadow: 0 0 0 9999px rgba(0, 0, 0, 0.85);
      transition: box-shadow 0.4s;
  }

  .stage[class*="open-"] .magnifying-glass {
      box-shadow: none;
  }
  ```

  *the desk needs `overflow: hidden` so the dark doesn't spill outside it. (this replaces the glass's shiny inner shadow, and it trims the tip of the handle at the bottom and right edges. both are fine!)*

- **more (or fewer) drawers or even two on one side!** you don't have to stick to 5. add a new object + drawer + `.open-*` rule (keep the names matching and positions in multiples of 10!), or fit two smaller drawers side by side on the same edge by giving each a smaller `width` and a different `left`.

- **a 3d desk.** give the desk a bevel and a thick edge, like it's lit from the top-left. *hints:*
  - *give the four borders different colors: lighter on the top and left, darker on the bottom and right*
  - *stack a few `box-shadow`s: `inset` ones for the bevel, and one big soft one offset down and to the right*
  - *the thick bottom edge is a pseudo-element on the desk, placed just outside it and tilted. here's the tricky part, and you fill in the rest (`left`, `width`, `background`):*

  ```css
  .desk::before {
      content: "";
      position: absolute;
      top: calc(100% + 4px);
      height: 16px;
      transform-origin: top left;
      transform: skewX(45deg);
  }
  ```

  - *the right edge is the same idea with `left: calc(100% + 4px)`, a `width`, and `skewY(45deg)` instead.*
  - *keep the desk's border at `4px`, or the stage size and your drawer positions will be off.*
  - *this one and spotlight mode don't mix: spotlight needs `overflow: hidden` on the desk, which cuts off the edge you just built. pick one!*

- **your own idea.** some things people have tried: a different icon for each object (a `background-image` per `#id`), a title card that says who the gift is for, a hidden sixth object, or a counter of how many drawers you've opened. or play a sound when a drawer opens, with one line in your `if`:

  ```js
  new Audio("sound.mp3").play();
  ```

> **tip:** if you use a texture from [transparent textures](https://www.transparenttextures.com/), download it into your `images/` folder instead of linking to it. a link can break and then your wood disappears.

<details>
<summary>something doesn't look right? check this:</summary>

| problem | what to check |
| :--- | :--- |
| an iframe stays blank | that website doesn't allow being embedded, so try another link |
| arrow keys stop working after clicking spotify or maps | click anywhere on the desk or background so the page gets keyboard focus back |
| a picture doesn't show | check the file path and name, since `Photo.jpg` and `photo.jpg` are different on github pages |

</details>

**save point 4: your desk is yours now!** type a message that says what you changed, like `add polaroid photos and brass pulls`, click **commit**, then **sync changes**.

## stage 5: put it online! (about 5 min)

your project is already on github, so this is just a switch:

1. in your repository on github, go to **settings** → **pages**

![going to settings](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797339204/going_to_settings.jpg)

2. under **source** choose **deploy from a branch**, pick **main** and **/ (root)**, then **save**

![the pages settings with main and root selected](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797339397/selecting_branch.jpg)

3. wait a minute or two and refresh. your link appears at the top: `https://your-username.github.io/your-repository/`

![the pages link at the top of the settings page](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797339397/HOSTED.jpg)

**404, or pictures missing?** check that `index.html` is at the top of the repository, and that file names match your code exactly, including capital letters (`Candy.png` and `candy.png` are different on github).

### that's a wrap!

you just built a whole interactive page with plain html, css and javascript, and put it online. along the way you used:

- **css positioning and layering** (`position`, `z-index`) to hide drawers behind a desk
- **events and variables** (`onkeydown`, `x` and `y`) to make a glass walk
- **conditions and loops** (`if`, `&&`, `for`) to notice what the glass is on
- **classes and transitions** (`classList`, `transform`) to make things zoom and slide
- **git** to save the story of your project as you went

now give it to someone. the best part of this project is the person opening the first drawer :D

**share it!** when you're done, send it in channel #advent on slack and i'd love to see what you made!!