/*
  EXTRA exercises.
  The HTML is untouched: every element is reached with CSS selectors
  through querySelector / querySelectorAll.
*/

// EXTRA 1: remove the "Twitter" link from the "Altro" box of the <aside>, automatically on page load

function removeTwitterLink() {
  // "Altro" is the last box of the sidebar
  const otherLinks = document.querySelectorAll('.blog-sidebar > div:last-child a');

  for (const link of otherLinks) {
    if (link.textContent.trim().toLowerCase() === 'twitter') {
      // Remove the whole <li>, so the list is not left with an empty item
      link.closest('li').remove();
    }
  }
}

document.addEventListener('DOMContentLoaded', removeTwitterLink);

// EXTRA 2: clicking a "Continua a leggere" link removes the block it belongs to.
// The hero link removes the jumbotron, each featured post link removes its card.

const readMoreLinks = document.querySelectorAll('.jumbotron .lead > a, .stretched-link');

function removeParentBlock(event) {
  // The links point to "#": without this the page would also jump back to the top
  event.preventDefault();

  // The card of a featured post is the bordered box around the link
  const parentBlock = event.currentTarget.closest('.jumbotron, .border');
  parentBlock.remove();
}

for (const link of readMoreLinks) {
  link.addEventListener('click', removeParentBlock);
}

// EXTRA 3: an alert with the author's name every time the cursor moves over the author of a post

const authorLinks = document.querySelectorAll('.blog-post-meta a');

function showAuthorName(event) {
  alert(event.currentTarget.textContent.trim());
}

for (const author of authorLinks) {
  // mouseenter fires once each time the cursor enters the name
  author.addEventListener('mouseenter', showAuthorName);
}
