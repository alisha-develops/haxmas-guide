## peekaboo desk! build a desk with hidden drawers using only html and css

hi! in this guide, we'll build "our desk" for a loved one! basically a wooden textured desk with a notebook on it, and drawers that peek out from underneath. hover a drawer and it slides open to show you a memory. there's **no javascript** at all, everything is html and css!

![full demo](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797456683/peek-a-boo_desk_127.0.0.1_3000_-_haxmas_guide_-_Visual_Studio_Code_2026-12-17_02-17-16_1.gif)

along the way you'll learn the html and css you'll use on every real website like semantic tags (the ones that give your page meaning), selectors, the box model, flexbox, positioning, transforms and transitions. feel free to use this as a learning reference, but don't submit an exact copy. add the other 2 drawers yourself on right and bottom and switch up the theme, colors, content and drawers to make it your own!

### prerequisites
- a code editor like [vs code](https://code.visualstudio.com)
- any modern browser (chrome, firefox, edge, etc.)
- a picture for one of your drawers, saved as `us.png` (a drawing, a photo, anything!)
- a [github](https://github.com) account and [git](https://git-scm.com) installed (we'll save your progress as we go, and put it online at the end)
 
## stage 1: html (about 20 min)
 
html is the **structure and meaning** of a page and ad stuff like a heading, a list, navigation bar, photos and basically everything you need in your project. css (stages 2 and 3) is how it *looks*. in this stage your page will look plain and a bit ugly, and that's the point! a page with good html still makes sense with no styling at all.
 
> **tip:** to see your changes live as you code, open the extensions tab in vs code (`Ctrl + Shift + X`), search for **live preview** (by Microsoft), and install it. then right-click `index.html` → **Show Preview** and your page will update automatically as you type!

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
 
create a folder with `index.html`, `style.css` and your picture `us.png`, so it looks like this:
 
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
 
**task 3:** write the top of the page and the desk inside your `<body>`. first, a `<header>` with the title of your project and a short sentence. then a `<main>` with a `<section>` inside it, and inside the section, a notebook with a heading ("welcome!") and a sentence.
 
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
- **in vs code:** click the **extensions** icon on the left sidebar (the four little squares, or press `ctrl + shift + x` / `cmd + shift + x` on mac), search for **live preview** (or **live server**) by microsoft, and click **install**. then right-click `index.html` and choose **show preview** (or **open with live server**) so it updates automatically every time you save.

it will look super plain right now (just black text on a white page) because we haven't written any css yet. that's totally normal! mine looks like this:

![screenshot: plain html preview](https://res.cloudinary.com/rnrpiqkl/image/upload/v1797459187/top_of_the_page_in_body.jpg)

**headings are an outline, not a font size.** use **one** `<h1>` per page (the page title), `<h2>` for its main parts, `<h3>` for parts inside those, and so on. don't skip levels, and don't pick `<h3>` just because it looks smaller. you can change how big something looks with css, but only html can say what it *is*.
 
**break it (optional for better understanding!):** delete the closing `</h1>` and save. everything after it turns into a giant heading, because the browser thinks the heading never ended! put it back. browsers try to guess what you meant when you forget a closing tag, and they don't always guess right.