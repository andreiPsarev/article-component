# Frontend Mentor - Article preview component solution

This is a solution to the [Article preview component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/article-preview-component-dYBN_pYFT). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the component depending on their device's screen size
- See the social media share links when they click the share icon

### Links

- Live Site URL: [My solution on GitHub Pages](https://andreipsarev.github.io/article-component/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow
- Vanilla JavaScript for toggle functionality
- Responsive design

### What I learned

During this project, I focused on creating a **responsive card component** with a **toggleable social share panel**.  

Some key takeaways:

- **Mobile-first design**: structured CSS for small screens first, then enhanced layout for desktop using media queries.  
- **Flexbox layout**: used flex properties to align author info and create a responsive card.  
- **JavaScript toggle**: implemented a script to show/hide social media icons differently on mobile vs desktop.  

Example of JS toggle logic:

```js
const authorInfo = document.getElementById("author-info");
const button = document.getElementById("toggle-socials");
const popup = document.getElementById("share-popup");

button.addEventListener("click", () => {
  if (window.innerWidth >= 601) {
    popup.classList.toggle("active");
  } else {
    authorInfo.classList.toggle("social");
  }
});
```

## Author

- Frontend Mentor - [@andreiPsarev](https://www.frontendmentor.io/profile/andreiPsarev)
