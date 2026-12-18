## peekaboo desk! build a desk with hidden drawers using only html and css

> **level: beginner.** html and css only, **no javascript**, and no experience needed as this is for absolute beginners. want something harder after this? try the [magnify! guide](https://github.com/alisha-develops/magnify/blob/main/GUIDE.md). it's the same desk idea, but you move a magnifying glass with the arrow keys using javascript.

hiii!! how are you? i'm alisha! welcome to the very fun part of coding: **the web**!! :D when i built my first web project, i wished someone explained why things work and not just what to type. so this guide is the one i wish i had!

here's why i love websites. you write a few lines, hit save, and **boom**, you see it instantly. no waiting, no setup, nothing to install except an editor. you type something, and it's alive. i call html + css a dress-up game. html is the doll (the head, the arms, the shoes), and css is the wardrobe (the colors, the outfits, the shiny accessories). you can't really break anything, so just mess around!

when most people think "website", they think portfolios and online shops. i'm not a fan of that. i'd much rather make **adventures in web**: weird, personal things that you can only do on the web. so we're building "our desk" for someone you love! a wooden, textured desk with a notebook on it and drawers that peek out from underneath. hover a drawer and it slides open to show a memory. no javascript, just html and css!

![full demo](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797456683/peek-a-boo_desk_127.0.0.1_3000_-_haxmas_guide_-_Visual_Studio_Code_2026-12-17_02-17-16_1.gif)

along the way you'll learn the html and css behind every real website (even the portfolios and shops!): semantic tags (the ones that give your page meaning), selectors, the box model, flexbox, positioning, transforms and transitions. feel free to use this as a learning reference, but don't submit an exact copy. add the other 2 drawers (right and bottom) yourself, and switch up the theme, colors and content to make it your own!

> note: this guide takes about 2 hours including the time when you will make it your own. i have divided everything in small steps, so you can see what each line does (and how fun it is) instead of pasting big blocks. for every task, i'll give you a quick task + hint first, then show you what i did so you can compare and customize from there.
>
> **want to see where we're going?** here's the [live demo](https://alisha-develops.github.io/magnify/peekaboo/). and if you ever get really stuck, compare with my [finished code on github](https://github.com/alisha-develops/magnify/tree/main/peekaboo). try to fix it yourself first, because spotting the difference is half the learning!

### before you start

- **vs code.** a free code editor. [download it](https://code.visualstudio.com) if you don't have it yet.
- **hackatime**, so your coding time gets tracked. set it up **before** you write any code, following the [hackatime vs code docs](https://hackatime.hackclub.com/docs/editors/vs-code). (already set up? you're good!)
- any modern browser (chrome, firefox, edge, etc.)
- a picture for one of your drawers, saved as `us.png` (a drawing, a photo, anything!)
- a [github](https://github.com) account and [git](https://git-scm.com) installed (we'll save your progress as we go, and put it online at the end)
 
## stage 1: html (about 20 min)
 
html is the **structure and meaning** of a page: the headings, lists, navigation bar, photos, and basically everything your project needs. css (stages 2 and 3) is how it *looks*. in this stage your page will look plain and a bit ugly, and that's the point! a page with good html still makes sense with no styling at all.

fun fact: **html** stands for **H**yper**T**ext **M**arkup **L**anguage. "markup" just means *labelling* text: this is a heading, this is a list, this is a picture. you're giving your page a body.

every stage ends with a **something doesn't look right? check this** dropdown. if your page doesn't look like the screenshot, look there first!

### tags, elements and attributes
 
html is made of **elements**. here's one, taken apart:
 
```html
<a href="https://example.com" target="_blank">visit my page</a>
```
 
- `<a ...>` is the **opening tag** and `</a>` is the **closing tag**. the `/` means "stop here".
- `visit my page` is the **content**.
- `href="..."` and `target="..."` are **attributes**: extra settings for the tag, always written as `name="value"` inside the opening tag.
- the whole thing together is an **element**.
 
two more things you'll see all the time:
- some elements have no content, so they have no closing tag, like `<img>` and `<meta>`.
- elements go **inside** other elements, like boxes inside boxes. this is called **nesting**, and you must close the inner one first. we indent every child by 4 spaces so we can see who lives inside who.
 
### set up your folder

1. make a new empty folder anywhere on your computer (like on your desktop) and name it `peekaboo-desk` (or whatever you want).
2. open vs code, click **file → open folder**, and pick that folder.

![opening folder](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797546969/opening_folder.jpg)

the red arrow points to **new file** and the green arrow points to **new folder**. we only need files for this project, so click the **new file** button (red arrow)!

![creating file](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797547362/reating_file_traced.jpg)
 
3. now create `index.html` and `style.css`, one by one and then drag your picture `us.png` into the folder so it looks like this:
 
![folder setup](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797457399/peekaboo_folder.jpg)

you can name these files literally whatever you want, as long as you keep the extensions at the end:
- **`.html` (`index.html`):** tells the browser this is your webpage's structure (headings, text, links, images). naming your main file `index.html` is just a handy habit and you can replace the "index" part with whatever you like!
- **`.css` (`style.css`):** holds all your styling (colors, fonts, sizes, and hover animations). name it anything you want, just match that name when you link it in your html (will learn about this in later stages!).
- **`.png` / `.jpg` (`us.png`):** any image you want in the same folder. name it whatever you want, just use that same filename in your `<img>` tag.

#### save your progress with git
 
you'll save a "commit" (a snapshot with a note) a few times, so by the end you'll have a history of how the project grew. vs code can do all of it with buttons. let's set it up now:
 
1. click the **source control** icon in the left bar (the one that looks like a branch), or press `Ctrl + Shift + G`
2. click **initialize repository**
 
![source control panel with the initialize repository button](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797338496/source_control_panel_with_the_initialize_repository_button.jpg)
 
we'll make the first commit at the end of this stage!

### the skeleton of every page
 
**task 1:** open `index.html`, type `!`, and press `enter` (or `tab`). vs code writes a whole page skeleton for you! change the `<title>` to the name of your project, and add a line that connects `style.css`.
 
**hints:**
- the title is the text that shows up in the browser **tab**
- connecting a stylesheet is a `<link>` tag with two attributes: `rel` (what kind of link: `"stylesheet"`) and `href` (where the file is)
- `<link>` lives inside `<head>`

<details>
<summary>this is what i did</summary>
 
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>peek-a-boo desk</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
 
</body>
</html>
```
 
</details>
 
> **tip:** to see your changes live as you code, open the extensions tab in vs code (`Ctrl + Shift + X`), search for **live preview** (by Microsoft), and install it. then right-click `index.html` → **Show Preview** and your page will update automatically as you type!

![installing live preview extension](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797516988/index.html_-_haxmas_guide_-_Visual_Studio_Code_2026-12-17_19-12-13.gif)

you didn't write most of that, so here's what it does:
 
| line | what it does |
| :--- | :--- |
| `<!DOCTYPE html>` | tells the browser "this is modern html". without it, browsers switch to an old "quirks mode" where some css behaves strangely |
| `<html lang="en">` | the root: everything lives inside it. `lang` helps screen readers pick the right voice and lets browsers offer translation |
| `<head>` | invisible setup information about the page |
| `<meta charset="UTF-8">` | lets the page show letters like `é` and emoji correctly |
| `<meta name="viewport" ...>` | makes the page behave on phones. without it, a phone shows a tiny zoomed-out desktop page |
| `<title>` | the tab name, the bookmark name, and the title search engines show |
| `<link rel="stylesheet" ...>` | connects your css file |
| `<body>` | everything you can actually see on the page |

### why semantic html?
 
you *could* build a whole website out of `<div>`s: invisible boxes with no meaning. with css, they can look like anything. so why use other tags? because the tag says what something **is**:
 
- **screen readers** (used by blind and low-vision people) can jump straight to the `<nav>` or the `<main>`, or list all the headings. with `<div>`s, there's nothing to jump to
- **search engines** use headings and `<main>` to understand what your page is about
- **you**, in six months, can read it. `<footer>` tells you more than `<div class="bottom-thing">`
- links in `<a>` can be reached with the keyboard for free. a `<div>` can't
 
here are the semantic tags we'll use today:
 
| tag | meaning |
| :--- | :--- |
| `<header>` | the intro of the page: title, tagline, logo |
| `<nav>` | a group of links to navigate the site |
| `<aside>` | side content, related to the page but not the main point (a sidebar) |
| `<main>` | the main content of the page. **only one** per page |
| `<section>` | a themed group of content, usually with its own heading |
| `<article>` | a self-contained piece that would still make sense on its own (a blog post, a product card, a note) |
| `<figure>` + `<figcaption>` | an image with a caption |
| `<footer>` | the ending of the page: credits, contact, copyright |
| `<h1>` to `<h6>` | headings, from most to least important |
| `<p>`, `<ul>`, `<li>`, `<a>`, `<img>` | paragraph, list, list item, link, image |
| `<div>` | a box with **no** meaning. use it only when nothing else fits, mostly as a hook for css |
 
**task 2:** here's a sketch of our page. before reading the answer, decide which tag you'd use for each part:

![page sketch](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797458345/peekaboo_sketch.jpg)

<details>
<summary>answer</summary>
 
1. the title and the tagline at the top: `<header>`, with an `<h1>` and a `<p>`
2. the sidebar: `<aside>`, with a heading, and a `<nav>` inside it, because the links take you to other pages
3. everything in the middle: `<main>`
4. the desk surface with the notebook: `<section>`
5. the drawer with the list: `<article>` (a self-contained note) with a heading and a `<ul>`
6. the drawer with the picture: `<figure>` with an `<img>` and a `<figcaption>`
7. the song link: an `<a>` inside a `<p>`
8. the notebook and the drawers themselves: `<div>`s, because they're just boxes we'll style. nothing in html means "drawer"!
9. the credits at the bottom: `<footer>`
 
![traced page sketch](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797458722/traced_sketch.png)

</details>

### build the page
 
now let's write the `<body>`. you'll write the header, the desk and one drawer yourself, then i'll give you the rest, since it's the same ideas again.
 
**task 3:** write the top of the page and the desk. first, a `<header>` with the title of your project and a short sentence. then a `<main>` with a `<section>` inside it (the section is the wooden top of the desk). inside the section, put a notebook with a heading ("welcome!") and a sentence.
 
**hints:**
- the main title is an `<h1>`, and the sentence is a `<p>`
- a `<section>` should have a heading inside it, so use an `<h2>`
- the notebook is just a box, so use a `<div class="notebook">`. a **class** is a label you can reuse on many elements, and css will find the notebook through it later
- want a heart like `<3` in your text? the browser thinks `<` starts a tag, so write `&lt;3` instead (`&lt;` means "less than"). you'll also use `&gt;` for `>`
 
<details>
<summary>this is what i did</summary>
 
```html
<body>
    <header>
        <h1>our desk</h1>
        <p>i learned html and css and my first project had to be about us!! &lt;33</p>
    </header>
 
    <main>
        <section>
            <div class="notebook">
                <h2>welcome!</h2>
                <p>open all drawers for some awesome discovery hehe</p>
            </div>
        </section>
    </main>
</body>
```
 
</details>

save your file (`ctrl + s` or `cmd + s`) and open it to see what you built!
- **easiest way:** find `index.html` in your folder and double-click it to open it in your browser (just refresh the tab whenever you save changes).
- **in vs code:** if you installed **live preview** (see the tip at the start of this stage), right-click `index.html` and choose **show preview**. it updates automatically every time you save.

it will look super plain right now (just black text on a white page) because we haven't written any css yet. that's totally normal! mine looks like this:

![screenshot: plain html preview](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797459187/top_of_the_page_in_body.jpg)

**headings are an outline, not a font size.** use **one** `<h1>` per page (the page title), `<h2>` for its main parts, `<h3>` for parts inside those, and so on. don't skip levels, and don't pick `<h3>` just because it looks smaller. you can change how big something looks with css, but only html can say what it *is*.
 
**break it (optional for better understanding!):** delete the closing `</h1>` and save. everything after it turns into a giant heading, because the browser thinks the heading never ended! put it back. browsers try to guess what you meant when you forget a closing tag, and they don't always guess right.

**task 4:** write the first drawer next to the `<section>` (a sibling) (inside `<main>`, but *after* the closing `</section>`). inside, put a note with a heading, a sentence, and a **list** of memories.
 
**hints:**
- the drawer is a `<div class="drawer" id="top-drawer">`. a class can be shared by many elements (like `drawer`), while an **id** is a unique name for exactly one element. css selects classes with `.` and ids with `#`
- a self-contained note is an `<article>`
- a list where the order doesn't matter is a `<ul>`, and every item in it is an `<li>`. (if the order mattered, like steps, you'd use `<ol>`)
- the heading should be an `<h2>`, since it's a main part of the page, not a part of the "welcome!" section
 
<details>
<summary>this is what i did</summary>
 
```html
<div class="drawer" id="top-drawer">
    <article>
        <h2>things i remember about you</h2>
        <p>ton of stuff</p>
        <ul>
            <li>you used to pretend to clean your shoes while waiting for me</li>
            <li>your mom used to be on my side always &gt;.&lt;</li>
        </ul>
    </article>
</div>
```
 
</details>

save and look: your drawer's text is just sitting under the notebook as plain text. that's expected, because it has no styling yet! in stage 3 it becomes a drawer.

why is the drawer next to the desk (the `<section>`) and not inside it? because later it has to hide behind the desk, and an element inside a box can never go behind that box. you'll see this happen in stage 3!
 
now the rest of the page. it's the same ideas, so here's the code to add. put the second drawer under the first one (inside `<main>`), the sidebar right after `</header>`, and the footer after `</main>`:
 
```html
<div class="drawer" id="left-drawer">
    <figure>
        <img src="us.png" alt="our drawing">
        <figcaption>drawing i made of us haha</figcaption>
    </figure>
    <p class="song"><a href="https://open.spotify.com/track/3AJwUDP919kvQ9QcozQPxg" target="_blank" rel="noopener">our song!</a></p>
</div>
```
 
```html
<aside>
    <h2>desks</h2>
    <nav>
        <a href="index.html">desk 1</a>
        <a href="desk2.html">desk 2</a>
    </nav>
</aside>
```
 
```html
<footer>
    <p>made with lots of love by alisha</p>
</footer>
```
 
what's new in there:
- **`alt` is not optional.** it's what a screen reader reads out, and what shows up if the picture can't load. describe what the picture *is*.
- **paths are relative.** `src="us.png"` means "a file called `us.png` in the same folder as this page". if it lived in a folder called `images`, it'd be `src="images/us.png"`. and `href="desk2.html"` is a link to another page in your project.
- `target="_blank"` opens a link in a new tab, and `rel="noopener"` is a safety setting that goes with it.
- `<aside>` with a `<nav>` inside: the sidebar is side content, and the links are navigation. (`desk2.html` doesn't exist yet. you can make it in the bonus challenges!)
 
**break it:** change `us.png` to `us.PNG` (or any wrong name). the picture breaks and your `alt` text shows up instead! file names are **case-sensitive** on most servers (including github pages), so `us.png` and `Us.png` are different files. put it back.

![the page with only html - first half](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797470983/html_structure_-_1st_hald.jpg)
![the page with only html - other half](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797470994/html_structure_2nd_half.jpg)

save and look at your page. it's plain: the drawers' text is just sitting under the notebook, there's probably a huge picture, and the links are blue and underlined. that's totally normal!

all of that is **default styling**: every browser comes with a built-in stylesheet that makes headings big and bold, links blue and lists bulleted. in the next stage, we'll override it.
 
<details>
<summary>check your whole body</summary>
 
```html
<body>
    <header>
        <h1>our desk</h1>
        <p>i learned html and css and my first project had to be about us!! &lt;33</p>
    </header>
 
    <aside>
        <h2>desks</h2>
        <nav>
            <a href="index.html">desk 1</a>
            <a href="desk2.html">desk 2</a>
        </nav>
    </aside>
 
    <main>
        <section>
            <div class="notebook">
                <h2>welcome!</h2>
                <p>open all drawers for some awesome discovery hehe</p>
            </div>
        </section>
 
        <div class="drawer" id="top-drawer">
            <article>
                <h2>things i remember about you</h2>
                <p>ton of stuff</p>
                <ul>
                    <li>you used to pretend to clean your shoes while waiting for me</li>
                    <li>your mom used to be on my side always &gt;.&lt;</li>
                </ul>
            </article>
        </div>
 
        <div class="drawer" id="left-drawer">
            <figure>
                <img src="us.png" alt="our drawing">
                <figcaption>drawing i made of us haha</figcaption>
            </figure>
            <p class="song"><a href="https://open.spotify.com/track/3AJwUDP919kvQ9QcozQPxg" target="_blank" rel="noopener">our song!</a></p>
        </div>
    </main>
 
    <footer>
        <p>made with lots of love by alisha</p>
    </footer>
</body>
```
 
</details>

**one last check:** read only your headings, in order. they should make sense as an outline: `our desk` → `desks`, `welcome!`, `things i remember about you`. that's roughly what a screen reader user hears first!

<details>
<summary>something doesn't look right? check this: </summary>

| problem | what to check |
| :--- | :--- |
| the preview is blank, or my changes don't show | did you save the file (`ctrl + s`)? are you looking at the right file? |
| the picture is broken | check the file name and its capital letters (`us.png` and `Us.png` are different files on github pages) and the folder in `src` |
| weird symbols show up instead of letters | make sure `<meta charset="UTF-8">` is inside your `<head>` |

</details>
 
**save point 1(commit to github!): your page is built! save it.**
 
1. in **source control**, type a message in the box, like `add the html for the desk page` (ignore the message in my ss)
2. click **commit** (if it asks about staging changes, click **yes** or **always**)

![commit](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797338496/typing_a_commit_message_and_clicking_commit.jpg)
 
3. click **publish branch**, choose **public**, and sign in to github in the browser window that pops up

![the publish branch button and the public or private choice](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797338495/add_html_and_css_for_the_desk_drawers_and_glass.jpg)
 
a commit message says **what changed**, so future-you can read it.
 
if the commit fails with "please tell me who you are", open the terminal (`Ctrl + ~`) and run these once, with your own name and your github email, then try again:
 
```bash
git config --global user.name "your name"
git config --global user.email "your github email"

```
 
now let's make it pretty!
 
## stage 2: style the page (about 30-35 min)
 
your html is the skeleton. css is the skin, the clothes and the furniture arrangement. open `style.css` (it's empty, and your `<link>` already connects it). we'll learn each css idea right when we need it.

**css** stands for **C**ascading **S**tyle **S**heets. "style" is the clothes, and "cascading" means that when two rules disagree, one of them wins, like water falling down a waterfall. we'll break that on purpose later!

### css is just english!

before we start, here is a belief i have that helped me while learning css: **css is made of english words you already use every day.** you've done css before, you just didn't call it that.

- remember being in 1st grade and your teacher said *"leave a margin on your notebook page"*? that's `margin`: the empty space around something.
- when you paint a wall, you pick a colour for it. that's `background-color`.
- when you hang a picture, the frame is a `border`, and the white mat between the photo and the frame is `padding`.
- *"make the title bigger"* is `font-size`. *"put it in the middle"* is `margin: 0 auto`. *"turn it a little"* is `rotate`.

so when a line of css looks confusing, **read the words out loud**. `border-left` is the border on the left. `background-color` is the colour of the background. most of the time, css says exactly what it does. (when it doesn't, it's ok to look it up, people who do this for a living do that all the time.)
 
### how css works
 
a css file is a list of **rules**. every rule has the same shape:
 
```css
body {
    color: red;
}
```
 
- `body` is the **selector**: *which* [elements](#tags-elements-and-attributes) to style
- `color: red;` is a **declaration**: a **property** (`color`), a colon, a **value** (`red`), and a `;` at the end. a rule can have as many declarations as you like, inside the `{ }`

the selector is the part you'll think about the most, so here are the ones we'll use today:
 
| selector | picks | example from our page |
| :--- | :--- | :--- |
| `p` | every `<p>` | all paragraphs |
| `.notebook` | everything with `class="notebook"` (a `.` for classes) | the notebook |
| `#top-drawer` | the one element with `id="top-drawer"` (a `#` for ids) | the top drawer |
| `aside a` | every `<a>` **inside** an `<aside>` (a space means "inside") | the sidebar links |
| `header h1, footer p` | commas mean "this **and** that" | the title and the footer text |
| `a:hover` | an `<a>` **while the mouse is on it** (`:hover` is a **pseudo-class**: a state, not a tag) | the sidebar links lighting up |
 
### colors, fonts and inheritance
 
**task 5:** give your page a theme. style `<body>` with a background color, a text color and a different font, and center all the text.
 
**hints:**
- the selector is `body`. the properties are `background-color`, `color`, `font-family` and `text-align`
- a color can be a **name** (`tomato`), a **hex code** (`#daa85a`), or **rgb** (`rgb(218, 168, 90)`). vs code shows a color swatch next to them, and a site like [coolors](https://coolors.co) helps you pick a palette
- for a font, go to [google fonts](https://fonts.google.com), pick one, click **get font**, and copy the `@import` line. it goes at the **very top** of `style.css`. then use the name in `font-family`
- always add a backup font at the end, like `serif`: if the first one doesn't load, the browser uses the next one
 
<details>
<summary>this is what i did</summary>
 
```css
@import url('https://fonts.googleapis.com/css2?family=Goudy+Bookletter+1911&display=swap');
 
body {
    background-color: #daa85a;
    color: #362307;
    font-family: 'Goudy Bookletter 1911', serif;
    text-align: center;
}
```
 
</details>
 
you should see a golden page with brown, centered text:
 
![a colored page with a new font](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797463180/a_colored_page_with_a_new_font.jpg)

you only styled `<body>`, but the headings and paragraphs changed too. why? because some properties are **inherited**: children copy them from their parent, all the way down.
 
| inherited (set once on a parent) | not inherited (set on each element) |
| :--- | :--- |
| `color`, `font-family`, `font-size`, `line-height`, `text-align` | `margin`, `padding`, `border`, `background`, `width`, `height` |
 
it makes sense: you want the whole page in one font, but you don't want every box to have the same border! **try it:** change `text-align: center` to `left` and watch everything move at once. change it back.

### margin: the gap around things
 
browsers add an 8px gap around the whole page, and big default margins to headings and paragraphs. let's take control. add `margin: 0;` to your `body` rule, and this new rule:
 
```css
header h1,
header p,
footer p {
    margin: 4px 0;
}
```
 
the page now touches the edges of the window, and the title and the sentence sit closer together. one rule styles three things, because of the commas! and `margin: 4px 0;` with **two** values means "`4px` top and bottom, `0` left and right". with **one** value it's all four sides, and with **four** values it goes clockwise from the top: top, right, bottom, left.

### when rules fight
 
what if two rules want different things? **try it:** add these at the bottom of your css:
 
```css
.notebook p {
    color: green;
}
 
p {
    color: hotpink;
}
```
![every paragraph turns pink, except the one in the notebook](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797463697/every_paragraph_turns_pink_except_the_one_in_the_notebook.jpg)

every paragraph turns pink, except the one in the notebook, which is green! even though the `p` rule comes last, the more **specific** selector wins. css decides like this:
 
1. **specificity:** a more specific selector wins. think of it as points: an element (`p`) is worth `1`, a class (`.notebook`) is worth `10`, an id (`#top-drawer`) is worth `100`
2. **order:** if two rules are equally specific, the **later** one wins
 
**delete the experiment** when you're done.
 
> when a rule you wrote isn't working, open devtools (`F12`) and click the element. any rule that lost the fight is shown with a line through it!

### hide the drawers for now
 
the drawers' contents are still lying around as plain text, and your picture is probably huge. we'll style them in stage 3, so for now let's hide them:
 
```css
.drawer {
    display: none;
}
```
 
`display: none` removes an element from the page completely: no space, no box, nothing. we'll delete this rule in stage 3.

### the box model

before we put anything in place, you need to know that every element on a page is a rectangle, made of four layers. here's what they look like on our `<figure>` (every other element on the page has these same four layers too!):

![four layers of css](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797464553/padding_margin_content_traced.png)

- **padding:** space **inside**, between the content and the border
- **border:** the edge
- **margin:** space **outside**, pushing other elements away (you just used it!)

(open devtools, click an element and look at the box-model diagram in the **computed** tab. hover over each layer and the browser highlights it on the page!)

there's one trap. by default, `width` and `height` only measure the **content**, so padding and border are added on **top**: a box with `width: 200px`, `padding: 20px` and a `5px` border is `250px` wide, not `200px`. that makes sizing a nightmare, so almost every stylesheet starts with this rule, which makes `width` and `height` include padding and border:

```css
* {
    box-sizing: border-box;
}
```

the `*` means "every element". add it right **under** your `@import` line. nothing changes yet, but we'll break it in a few minutes so you can see exactly what it does!

### display and position

two more ideas, and then we can build. every element has a `display` that decides how it sits next to other elements:

| `display` | behaves like | examples |
| :--- | :--- | :--- |
| `block` | takes the **full row** and starts on a new line. you can set `width` and `height` | `<div>`, `<p>`, `<h1>`, `<section>` |
| `inline` | sits **side by side** like words in a sentence. `width` and `height` are ignored | `<a>`, `<span>` |
| `inline-block` | sits side by side like text, *and* lets you set `width`, `height`, and padding | buttons, badges |
| `none` | **hidden** completely (you used this one already!) | |
| `flex` | neatly lines up everything **inside it** in a row or column | nav bars, page layouts |

for example, links (`<a>`) are `inline` by default (sitting side by side), so one line of css can stack them:

```css
a {
    display: block;
}
```

and `position` decides *where* a box goes. normally, html stacks boxes top-to-bottom in order (`static`). `position` lets you break out of that stack:

| `position` | what it does |
| :--- | :--- |
| `static` | the default top-to-bottom stack. `top`, `left`, etc. do nothing |
| `relative` | stays in its normal spot, **and** acts as a "pinboard" for any `absolute` elements inside it. also unlocks `z-index` |
| `absolute` | acts like a **sticker** placed with `top`, `left`, `right`, `bottom` inside its nearest `relative` parent. other boxes ignore it |
| `fixed` | **glued to the browser window**, so it stays put even while you scroll |

here's how `relative` and `absolute` team up on almost every website (like sticking a badge in the corner of a card):

```css
.card {
    position: relative; /* the pinboard */
}

.badge {
    position: absolute; /* the sticker */
    top: 10px;
    right: 10px;        /* pinned 10px from the card's top-right corner */
}
```

`z-index` decides who's in front when boxes overlap (higher number wins), and it **only works** on elements with a `position` (`relative`, `absolute`, or `fixed`). keep that in mind!

now back to project!

### the sidebar
 
**step 1: pin it to the window.**
 
```css
aside {
    position: fixed;
    top: 0;
    left: 0;
    width: 150px;
    height: 100vh;
    background: #362307;
    color: #eedbb8;
    border-right: 4px solid #eedbb8;
    padding: 24px 14px;
    text-align: left;
}
```
![after applying aside styling](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797467266/side_bar_aside.jpg)

a dark brown column sticks to the left of your window. `100vh` is the full window height (`vh` is 1% of it), and since it's `fixed`, it stays while you scroll. because of `box-sizing: border-box`, it's exactly `150px` wide, padding and border included. but being `fixed` also means it **left the normal flow**: the rest of the page doesn't know it's there.
 
**step 2: the links.** style the heading and the links *inside* the sidebar:
 
```css
aside h2 {
    margin: 0 0 12px;
}
 
aside a {
    display: block;
    margin-top: 6px;
    padding: 6px 8px;
    color: #eedbb8;
    font-weight: bold;
    text-decoration: none;
}
```

| before | now |
| :--- | :--- |
| ![before applying aside h2 and a stylng](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797467458/before_aside_h2_and_a.jpg) | ![after applying aside h2 and a stylng](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797467365/aside_h2_and_a.jpg) |

the links turned from blue and underlined to light, bold and stacked. `display: block` makes each link a full-width box, so the padding and margin work properly.
 
**break it:** delete `display: block;` and look. the links flow in one line again, as `inline` elements, and the vertical `margin` and `padding` stop pushing other things away. put it back.
 
**task 6:** make a sidebar link light up when the mouse is on it: the light color as its background and the dark color as its text.
 
**hints:**
- a state, not a tag: that's a pseudo-class, like in the selector table
- the selector is the link selector you just wrote, plus `:hover` right after it, with **no space**
- the colors are the same two you used already: `#eedbb8` (light) and `#362307` (dark)
 
<details>
<summary>this is what i did</summary>
 
```css
aside a:hover {
    background: #eedbb8;
    color: #362307;
}
```
 
</details>
 
![sidebar](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797467592/hovering_on_aside_link.jpg)

### the body: making room, and flexbox
 
the sidebar is `fixed`, so the rest of the page ignores it, and the content is centered across the whole window. fix that by adding padding to the left of the body (add this line to your `body` rule):
 
```css
    padding: 6px 20px 6px 170px;
```
 
four values go clockwise from the top: top `6px`, right `20px`, bottom `6px`, left `170px`. the `170px` is the sidebar (`150px`) plus `20px` of space.
 
**task 7:** here's the layout we want: the header at the **top** of the window, the desk in the **middle**, the footer at the **bottom**, and everything centered left to right. this is what **flexbox** is for. before you read the answer, try it on `body`.
 
**hints:**
- a flex container: `display: flex;`. its children (here the `<header>`, `<main>` and `<footer>`) become **flex items**. (the `<aside>` is `fixed`, so it doesn't count!)
- the default direction is a **row** (side by side). we want a **column**: `flex-direction: column;`
- `justify-content` spreads the items along the **main axis**, and `align-items` lines them up on the **cross axis**. in a column, the main axis is **vertical**: use `space-between` for top / middle / bottom, and `center` on the other axis
- spreading things out only works if there's extra space to spread, so make the body at least as tall as the window with `min-height: 100vh;`
 
<details>
<summary>this is what i did</summary>
 
```css
body {
    margin: 0;
    padding: 6px 20px 6px 170px;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: center;
    background-color: #daa85a;
    color: #362307;
    font-family: 'Goudy Bookletter 1911', serif;
    text-align: center;
}
```
 
</details>

here's the trick to remember. flexbox has two axes:
 
| `flex-direction: row` (default) | `flex-direction: column` |
| :---: | :---: |
| ![row image](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797468695/flex_direction_row_traced.png) | ![column image](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797468697/flex_column_traced.png) |

- `justify-content` = moves items along the **main axis**
- `align-items` = moves items along the **cross axis**

so when you switch to `column`, `justify-content` and `align-items` swap jobs!
 
**break it:** change `flex-direction: column;` to `row;`. the header and the footer line up side by side! change it back.

### the desk
 
the `<main>` is our desk frame:
 
```css
main {
    position: relative;
    width: 460px;
    height: 260px;
    margin: 170px auto;
}
```
 
![desk not visible yet](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797469009/nothing_visible_after_main_box_sizing.jpg)

nothing looks different yet, because `main` has no color, but it now has a size, and it's our "home base" (`position: relative`) for the drawers later. `margin: 170px auto` means "`170px` above and below, and `auto` left and right". `auto` splits the leftover space equally on both sides, which **centers** a block that has a `width`. (it only works because we set a `width`!) the `170px` is room for the drawers to slide into later.
 
now the desk surface. the `<section>` fills the whole `main`, with a wood color, a thick border and a soft shadow, and it sits **in front of** the drawers (z-index `2`):
 
```css
section {
    position: relative;
    z-index: 2;
    width: 100%;
    height: 100%;
    padding-top: 24px;
    background-color: #644413;
    background-image: url("https://www.transparenttextures.com/patterns/dark-wood.png");
    border: 7px solid #362307;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5);
}
```

- `background-image: url(...)`: layers a see-through wood texture right on top of `background-color` (you can browse more free textures at [transparenttextures.com](https://www.transparenttextures.com/)!)
- `width: 100%; height: 100%;`: a percentage of the **parent**, so it fills `main`
- `position: relative` is only there so that `z-index` works
- `box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5)` reads as "`0` sideways, `10px` down, `25px` of blur, in see-through black". `rgba` is a color with a fourth number, the opacity (`0` is invisible, `1` is solid)
 
![desk surface](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797469273/section_style.jpg)

**break it:** remember `* { box-sizing: border-box; }`? delete it (or comment it out) and look at the desk. it sticks out of its frame, because `width: 100%` now means "100% content, **plus** the border and padding". it's `14px` wider and `38px` taller than `main`! put the rule back. this is the most common reason a css layout is "a few pixels off".
 
### the notebook

and last, the notebook! it's a `div` with the class `notebook`, so we select it with a dot: `.notebook`. most of this you already know from the desk and the sidebar, so paste this first:

```css
.notebook {
    width: 170px;
    height: 205px;
    margin: 0 auto;
    background-color: #fff0c2;
    border-left: 6px solid #976123;
}
```

a cream box, centered like the desk, with a thick brown **left border**. that's the spine! save and look. it's centered on the desk, and the words are pressed right up against its edges.

now the new things! one by one and keep seeing your page update. add each line **inside** `.notebook`:

**let the words breathe**

```css
padding: 34px 16px 20px 22px;
```

padding is the space *inside* the box, between its edge and the words. with four values the order is **top, right, bottom, left**, like going round a clock. the left is bigger so the words clear the spine.

> margin is space **outside** the box and padding is space **inside** it. a picture frame's padding is the white mat around the photo, and its margin is the gap between the frame and the wall.

**tilt it**

```css
transform: rotate(-3deg);
```

turn it 3 degrees. negative is counter-clockwise and positive is clockwise. nobody puts a notebook down perfectly straight, so this tiny tilt makes it feel real.

**add shadows**

```css
box-shadow: inset 14px 0 18px -10px rgba(0, 0, 0, 0.4), 0 6px 14px rgba(0, 0, 0, 0.4);
```

looks scary, but it's just **two shadows with a comma between them**. the first is `inset`, so it's *inside* the box, a soft shade by the spine so the pages look like they curve in. the second is a normal shadow, 6px down, so the notebook looks like it's resting on the desk. `rgba(0, 0, 0, 0.4)` is black at 40%, so you get a soft shadow and not a black blob.

**style the words**

the words are an `h2` and a `p`. the space in `.notebook h2` means "an h2 that lives inside `.notebook`", so no other `h2` on your page changes.

```css
.notebook h2 {
    margin: 0 0 12px;
    font-size: 1.3rem;
}

.notebook p {
    margin: 0;
    font-size: 0.95rem;
    line-height: 24px;
}
```

`rem` is a unit based on the page's text size (`1rem` is `16px` by default), so `1.3rem` is a bit bigger than normal text. it's nicer than `px` for text because it respects people's browser settings. `line-height` is the height of each line, and a bigger number makes it airier, like wide-ruled paper.

**try it:** change `rotate(-3deg)` to `rotate(10deg)`, then back. then change `line-height` to `40px` and see what it does to the text.

you should see your whole desk, with the notebook on top:

![the desk and the notebook](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797469481/notebook_on_desk.jpg)

**make it yours:** change `main`'s `width` and `height` to make the desk bigger (the `section` fills it!), make it a round table with `border-radius: 50%`, or swap the colors for your theme.

<details>
<summary>check your whole css so far</summary>
 
```css
@import url('https://fonts.googleapis.com/css2?family=Goudy+Bookletter+1911&display=swap');
 
* {
    box-sizing: border-box;
}
 
body {
    margin: 0;
    padding: 6px 20px 6px 170px;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: center;
    background-color: #daa85a;
    color: #362307;
    font-family: 'Goudy Bookletter 1911', serif;
    text-align: center;
}
 
header h1,
header p,
footer p {
    margin: 4px 0;
}
 
.drawer {
    display: none;
}
 
aside {
    position: fixed;
    top: 0;
    left: 0;
    width: 150px;
    height: 100vh;
    background: #362307;
    color: #eedbb8;
    border-right: 4px solid #eedbb8;
    padding: 24px 14px;
    text-align: left;
}
 
aside h2 {
    margin: 0 0 12px;
}
 
aside a {
    display: block;
    margin-top: 6px;
    padding: 6px 8px;
    color: #eedbb8;
    font-weight: bold;
    text-decoration: none;
}
 
aside a:hover {
    background: #eedbb8;
    color: #362307;
}
 
main {
    position: relative;
    width: 460px;
    height: 260px;
    margin: 170px auto;
}
 
section {
    position: relative;
    z-index: 2;
    width: 100%;
    height: 100%;
    padding-top: 24px;
    background-color: #644413;
    background-image: url("https://www.transparenttextures.com/patterns/dark-wood.png");
    border: 7px solid #362307;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5);
}
 
.notebook {
    width: 170px;
    height: 205px;
    margin: 0 auto;
    padding: 34px 16px 20px 22px;
    background-color: #fff0c2;
    border-left: 6px solid #976123;
    transform: rotate(-3deg);
    box-shadow: inset 14px 0 18px -10px rgba(0, 0, 0, 0.4), 0 6px 14px rgba(0, 0, 0, 0.4);
}
 
.notebook h2 {
    margin: 0 0 12px;
    font-size: 1.3rem;
}
 
.notebook p {
    margin: 0;
    font-size: 0.95rem;
    line-height: 24px;
}
```
 
</details>

<details>
<summary>something doesn't look right? check this:</summary>

| problem | what to check |
| :--- | :--- |
| the css does nothing at all | is `<link rel="stylesheet" href="style.css">` inside `<head>`, and is the file name spelled exactly the same? also look for a missing `;` or `}` |
| the desk isn't centered | `margin: 170px auto` only works if `main` has a `width`. check the `body` flex properties too |
| the custom font won't load | the `@import` must be the **first** line of your css, and the font name in `font-family` has to be spelled exactly |
| a texture doesn't show | the texture comes from a link, so check the url, or whether that site is down. you can still see your `background-color` if it fails |

</details>

## stage 3: the drawers (about 25-30 min)

this is the fun part, and this time **you** do the thinking! for each step, i'll give you a goal and hints. try it first, then open "this is what i did" to compare. the trick has three ideas:
1. the drawers sit **behind the desk**, and only a thin strip peeks out
2. when you **hover** a drawer, we **move** it with `transform`
3. a `transition` makes that move smooth instead of a jump

### dress the cards first

delete the `.drawer { display: none; }` rule from stage 2. the drawers' contents come back as normal boxes under your desk:

![the drawers' content, unstyled, under the desk](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797471474/the_drawers_content_unstyled_under_the_desk.jpg)

this is the only "paste it" part of this stage, because it's all stuff you already know from stage 2. paste this to turn them into paper cards:

```css
article,
figure {
    margin: 0;
    padding: 8px;
    background: #fffdf8;
    font-size: 0.9rem;
}

article h2,
article p {
    margin: 0 0 6px;
}

article h2 {
    font-size: 1.1rem;
}

ul {
    margin: 0;
    padding-left: 20px;
    text-align: left;
}

figure img {
    width: 100%;
    height: 95px;
    object-fit: cover;
    display: block;
}

figcaption {
    font-size: 0.8rem;
    margin-top: 4px;
}

.song {
    margin: 8px 0 0;
}

.song a {
    display: inline-block;
    padding: 4px 6px;
    background: #fffdf8;
    color: #362307;
    text-decoration: none;
    font-weight: bold;
    font-size: 0.8rem;
}
```

only three things are new:
- the picture is stretched to fit the card (`width: 100%`, `height: 95px`), and `object-fit: cover` **crops** it instead of squashing it
- `display: block` on the picture removes the tiny gap pictures leave under them (they're `inline` by default, like a letter sitting on a line of text)
- the song link is an `<a>` (an `inline` element) turned into a button with `display: inline-block`

**break it:** delete `object-fit: cover;` and look at the picture. it's squashed to fit the box exactly. put it back.

![the styled cards](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797471722/the_styled_cards.jpg)

### hide them behind the desk 
**task 8:** the cards are still sitting in a normal stack under the desk. turn each drawer into a dark wooden box that **leaves the stack** and sits **behind the desk**.

**before you try it, predict:** if you take the drawers out of the stack and don't tell them where to go, where will they end up?

**hints:**
- to look like wood: a dark `background-color`, a `border` (the desk uses `7px solid #362307`, a thinner one looks nice here), and an `inset` shadow, like the notebook's, to make the inside look hollow
- to leave the stack: `position: absolute;` (you've seen what this does in stage 2!)
- to sit behind the desk: the desk has `z-index: 2`, so the drawer needs a **lower** number
- add some `padding`, so the card doesn't touch the wood

<details>
<summary>this is what i did</summary>

```css
.drawer {
    position: absolute;
    z-index: 1;
    padding: 10px;
    background-color: #4a320d;
    border: 4px solid #362307;
    box-shadow: inset 0 0 18px rgba(0, 0, 0, 0.45);
}
```

</details>

so where did they end up? since we didn't give a `top` or a `left`, each drawer stays where it **would have been** in the stack, which is right under the desk, and they're **on top of each other**, because absolute boxes ignore each other. they also shrink to fit their content.

![the two drawers piled up under the desk](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797471905/the_two_drawers_piled_up_under_the_desk.jpg)

**try it:** change the drawer's `z-index` from `1` to `3`. it jumps in front of the desk! change it back to `1`.

### let the top drawer peek out

**task 9:** put the top drawer in place: `300px` wide and `185px` tall, `80px` from the left edge of the desk frame, and so high that only a thin `24px` strip sticks out **above** the desk.

**hints:**
- an `absolute` box is measured from its nearest **positioned** parent. which element did we give `position: relative` for exactly this reason?
- `left: 80px;` pushes it right. now think about `top`: what number moves a box **above** the edge it's measured from?
- add `padding-top: 30px;` so the card starts a bit lower, leaving wood visible in the strip

<details>
<summary>this is what i did</summary>

```css
#top-drawer {
    top: -24px;
    left: 80px;
    width: 300px;
    height: 185px;
    padding-top: 30px;
}
```

</details>

`top: -24px` means "`24px` **above** the top of `<main>`". so why can you only see a strip? because the desk is `z-index: 2` and the drawer is `1`: the desk is in front, and hides the rest!

![the top drawer peeking out above the desk](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797511419/the_top_drawer_peeking_out_above_the_desk.jpg)

**break it (the layering lesson):** in your html, move the **whole** top drawer `<div>` *inside* the `<section>`, right after the notebook. the drawer is now sitting on top of the desk, no matter what `z-index` you give it! a child is always drawn on top of its parent's background. that's why the drawers are **next to** the desk in the html and not inside it. move it back out.

### slide it open

**task 10:** when the mouse is on the drawer's strip, the drawer should move up, so the whole card is visible.

**hints:**
- a state like "the mouse is on it" is a **pseudo-class**, and you've used it in the sidebar
- `transform: translateY(...)` moves a box up or down without changing the layout around it. which sign moves it **up**: positive or negative?
- not sure how far? try `-50px`, then `-100px`, and keep going until the whole card is visible and you can still see a bit of wood at the bottom

<details>
<summary>this is what i did</summary>

```css
#top-drawer:hover {
    transform: translateY(-135px);
}
```

</details>

why `135`? the drawer is `185px` tall and `24px` is already out. moving it `135px` up puts `159px` of it above the desk, and the last `26px` stays tucked under the desk, like a real drawer that isn't pulled out all the way.

two things worth noticing:
- you can only hover the **strip**, because it's the only part of the drawer you can see (the desk covers the rest)
- once it's open, it stays open while your mouse is on it, because hover is about the drawer's own box, and the box moved with it. move the mouse away and it closes

### make it glide

**task 11:** the drawer jumps. make it slide smoothly, in both directions.

**hints:**
- the property is `transition`, with three values: **what** to animate (`transform`), **how long** (like `0.4s`), and the **speed curve** (`ease`, `linear`, `ease-in`...)
- **predict:** should it go inside `#top-drawer:hover` or in the plain drawer rule? try one, then the other!

<details>
<summary>this is what i did</summary>

add this line to your existing `.drawer` rule:

```css
    transition: transform 0.4s ease;
```

</details>

if you put it inside `#top-drawer:hover`, the drawer slides **open** smoothly, but snaps **shut**! the browser uses the transition of the state it's **going to**: when you leave, it's going back to the plain rule, and that rule has no transition. putting it on `.drawer` gives you both directions, and every drawer gets it for free.

### the left drawer

**task 12:** now make the left drawer yourself, as a mirror image of the top one: the same wood box and `transition` already apply to it, so you only need its position, its size, and its hover.

**hints:**
- it should peek out `24px` on the **left**. so, instead of `top: -24px`, think `left: -24px;`. give it `top: 25px;`, `width: 220px;` and `height: 210px;`
- it slides **left**, so the hover uses `translateX(-165px)`
- `padding-left: 30px;` leaves a strip of wood on the outside edge, and `padding-right: 32px;` makes room for the part of the drawer that stays hidden under the desk, so the card is always in the part you can see

<details>
<summary>this is what i did</summary>

```css
#left-drawer {
    top: 25px;
    left: -24px;
    width: 220px;
    height: 210px;
    padding-left: 30px;
    padding-right: 32px;
}

#left-drawer:hover {
    transform: translateX(-165px);
}
```

</details>

**you should see:** both drawers slide out from under the desk when you hover their strips.

| the top drawer open | the left drawer open |
| :---: | :---: |
| ![the top drawer open](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797472087/top_drawer_opened.jpg) | ![the left drawer open](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797472083/left_drawer_opened.jpg) |
 
<details>
<summary>check your whole css so far</summary>
 
```css
@import url('https://fonts.googleapis.com/css2?family=Goudy+Bookletter+1911&display=swap');
 
* {
    box-sizing: border-box;
}
 
body {
    margin: 0;
    padding: 6px 20px 6px 170px;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: center;
    background-color: #daa85a;
    color: #362307;
    font-family: 'Goudy Bookletter 1911', serif;
    text-align: center;
}
 
header h1,
header p,
footer p {
    margin: 4px 0;
}
 
aside {
    position: fixed;
    top: 0;
    left: 0;
    width: 150px;
    height: 100vh;
    background: #362307;
    color: #eedbb8;
    border-right: 4px solid #eedbb8;
    padding: 24px 14px;
    text-align: left;
}
 
aside h2 {
    margin: 0 0 12px;
}
 
aside a {
    display: block;
    margin-top: 6px;
    padding: 6px 8px;
    color: #eedbb8;
    font-weight: bold;
    text-decoration: none;
}
 
aside a:hover {
    background: #eedbb8;
    color: #362307;
}
 
main {
    position: relative;
    width: 460px;
    height: 260px;
    margin: 170px auto;
}
 
section {
    position: relative;
    z-index: 2;
    width: 100%;
    height: 100%;
    padding-top: 24px;
    background-color: #644413;
    background-image: url("https://www.transparenttextures.com/patterns/dark-wood.png");
    border: 7px solid #362307;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5);
}
 
.notebook {
    width: 170px;
    height: 205px;
    margin: 0 auto;
    padding: 34px 16px 20px 22px;
    background-color: #fff0c2;
    border-left: 6px solid #976123;
    transform: rotate(-3deg);
    box-shadow: inset 14px 0 18px -10px rgba(0, 0, 0, 0.4), 0 6px 14px rgba(0, 0, 0, 0.4);
}
 
.notebook h2 {
    margin: 0 0 12px;
    font-size: 1.3rem;
}
 
.notebook p {
    margin: 0;
    font-size: 0.95rem;
    line-height: 24px;
}
 
.drawer {
    position: absolute;
    z-index: 1;
    padding: 10px;
    background-color: #4a320d;
    border: 4px solid #362307;
    box-shadow: inset 0 0 18px rgba(0, 0, 0, 0.45);
    transition: transform 0.4s ease;
}
 
#top-drawer {
    top: -24px;
    left: 80px;
    width: 300px;
    height: 185px;
    padding-top: 30px;
}
 
#top-drawer:hover {
    transform: translateY(-135px);
}
 
#left-drawer {
    top: 25px;
    left: -24px;
    width: 220px;
    height: 210px;
    padding-left: 30px;
    padding-right: 32px;
}
 
#left-drawer:hover {
    transform: translateX(-165px);
}
 
article,
figure {
    margin: 0;
    padding: 8px;
    background: #fffdf8;
    font-size: 0.9rem;
}
 
article h2,
article p {
    margin: 0 0 6px;
}
 
article h2 {
    font-size: 1.1rem;
}
 
ul {
    margin: 0;
    padding-left: 20px;
    text-align: left;
}
 
figure img {
    width: 100%;
    height: 95px;
    object-fit: cover;
    display: block;
}
 
figcaption {
    font-size: 0.8rem;
    margin-top: 4px;
}
 
.song {
    margin: 8px 0 0;
}
 
.song a {
    display: inline-block;
    padding: 4px 6px;
    background: #fffdf8;
    color: #362307;
    text-decoration: none;
    font-weight: bold;
    font-size: 0.8rem;
}
```
 
</details>

<details>
<summary>something doesn't look right? check this: </summary>

| problem | what to check |
| :--- | :--- |
| the drawers show on top of the desk | the drawer `<div>`s must be **next to** `<section>` inside `<main>`, not inside it. and the `section` needs `position: relative` and a higher `z-index` than `.drawer` |
| hover does nothing | the selector must be `#top-drawer:hover` (no spaces!), and you have to hover the **strip** that peeks out |
| the drawer jumps instead of sliding | the `transition` has to be on `.drawer`, not only inside the `:hover` rule |

</details>
 
**save point 2: the drawers slide!** type a message like `style the desk and add the hover drawers`, click **commit**, then **sync changes**.

## stage 4: make it yours and put it online (about 20 min)
 
the mechanic works. now it's your desk!
 
> before you style anything, pick a theme for your desk (cozy wood study, pastel stationery, retro computer, picnic blanket, starry night...) and 2-3 colors to match!
 
### your own content 
 
the html is yours to change: swap the text, add more `<li>` items to the list, change the picture, add a link. a few ideas for what could go in a drawer:
 
| what to put | which tag |
| :--- | :--- |
| a list of things you love about them | `<ul>` with `<li>` items |
| a photo | `<img>` inside a `<figure>` with a `<figcaption>` |
| a favorite quote | `<blockquote>` |
| a date that matters | `<time datetime="2026-12-25">december 25</time>` |
| a song, a video or a map | the `<iframe>` code from spotify, youtube or google maps (share → embed) |
 
> some websites refuse to be shown inside an `<iframe>`. if yours stays blank, try a different link or use a link instead.
 
### a drawer of your own 
 
**task 13:** add a drawer on the **right** side and one on the **bottom** of the desk, with something of your own inside each.
 
**hints:**
- html: copy a whole `<div class="drawer" id="...">` block for each one, and change the `id` (like `right-drawer` and `bottom-drawer`) and the content. you can duplicate lines in vs code with `shift + alt + down` (`shift + option + down` on mac)
- css, the right drawer: it's the left drawer in a mirror. `left` becomes `right`, and the hover uses a **positive** `translateX`
- css, the bottom drawer: it's the top drawer flipped. `top` becomes `bottom`, and the hover uses a **positive** `translateY`
- the `id` in your css has to match the `id` in your html
 
### put it online (about 5 min)
 
your project is already on github, so this is just a switch. first, save your latest changes: type a message like `make it mine`, click **commit**, then **sync changes**. then:
 
1. in your repository on github, go to **settings** → **pages**
 
![going to settings](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797339204/going_to_settings.jpg)
 
2. under **source** choose **deploy from a branch**, pick **main** and **/ (root)**, then **save**
 
![the pages settings with main and root selected](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797339204/going_to_pages.jpg)
 
3. wait a minute or two and refresh. your link appears at the top: `https://your-username.github.io/your-repository/`
 
![the pages link at the top of the settings page](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797339397/HOSTED.jpg)

<details>
<summary>something doesn't look right? check this: </summary>

| problem | what to check |
| :--- | :--- |
| i get a 404 on my github pages link | pages can take a minute or two the first time. check Settings → Pages is set to the `main` branch and `/ (root)`, and that your page is named exactly `index.html` |
| my changes aren't showing online | did you commit and sync your changes? wait a minute, then hard refresh with `ctrl + shift + r` |

</details>
 
## bonus: more challenges (optional)
 
done early, or want to keep going? pick any of these. each has a goal and a hint, so try it first!
 
**challenge 1: a second page.** your sidebar already links to `desk2.html`, but it doesn't exist yet, so that link says "404". make a second desk with different drawers!
 
hints:
- copy `index.html` to a new file called `desk2.html`, in the same folder
- change the content, and keep the same `<link rel="stylesheet" href="style.css">` so it looks the same
- link both pages to each other in the sidebar
- extra: give the link for the page you're on a `class="current"` and style it differently (like `aside a:hover` does)
 
**challenge 2: keyboard friendly.** hover doesn't exist for people using the keyboard, so right now they can't open your drawers. let's fix that.
 
hints:
- elements need to be **focusable** to be reached with the `tab` key. links already are. for a drawer `<div>`, add the attribute `tabindex="0"` to it in your html
- press `tab` and look. you get a focus outline, but the drawer doesn't open yet
- `:focus-within` is a pseudo-class that matches an element when it, or anything **inside** it, has focus. write `#top-drawer:hover, #top-drawer:focus-within { ... }` (commas again!) to open it either way
 
**challenge 3 (harder): small screens.** resize your browser. when the window gets narrower than about `1000px`, the left drawer slides under your sidebar!
 
hints:
- a **media query** applies css only when a condition is true. this is the syntax that's hard to guess:
 
  ```css
  @media (max-width: 1000px) {
      aside {
          display: none;
      }
  }
  ```
 
  everything inside the `{ }` only applies to windows `1000px` wide or less
- if you hide the sidebar, the body's `padding-left: 170px` leaves an empty gap, so change it inside the media query too
- then test at phone width. a `460px` desk with a drawer sliding `165px` out to the side doesn't fit on a phone, and the left drawer ends up off-screen. what could you change? (could the drawers slide up and down only? could the desk shrink?)
- you can test without resizing your window: in devtools, press `Ctrl + Shift + M` to toggle the device toolbar, and pick a phone
 
**more ideas, hints only:**
- **polaroid.** make the picture in your drawer look like a polaroid: a white frame that's thicker at the bottom (`padding`), a small tilt (`transform: rotate(...)`), and a shadow
- **brass drawer pulls.** a little handle on each drawer's strip. add a `<div class="pull"></div>` inside a drawer, and use `::before` and `::after` (pseudo-elements: two free extra boxes per element, created in css with `content: "";`) for the little posts
- **link glow.** make the song button grow or change color on hover
- **a favicon.** the tiny icon in the browser tab: `<link rel="icon" href="icon.png">` in your `<head>`
 
> **tip:** if something changes and you don't know why, open devtools (`F12`), click the element and read the **styles** panel. it lists every rule that applies, in order, with the ones that lost crossed out.
 
### that's a wrap!
 
you just built a whole page with plain html and css, and put it online!
 
now go and give it to someone. the best part of this project is the person opening the first drawer :D
 
**share it!** when you're done, send it in channel #advent on slack and i'd love to see what you made!!