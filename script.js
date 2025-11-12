// grabbing all's box
const all = document.getElementById('allPages');

// Select all checkboxes whose id starts with "page"
const pages = Array.from(document.querySelectorAll('input.checkbox[id^="page"]'));

// Sync the "All pages" state based on individuals
function syncAllState() {
  const checkedCount = pages.filter(p => p.checked).length;
  if (checkedCount === 0) {
    all.checked = false;
    all.indeterminate = false;
  } else if (checkedCount === pages.length) {
    all.checked = true;
    all.indeterminate = false;
  } else {
    all.checked = false;
    all.indeterminate = true; // shows the dash
  }
}

// When "All pages" changes, toggle all
all.addEventListener('change', () => {
  const shouldCheck = all.checked;
  pages.forEach(p => { p.checked = shouldCheck; });
  all.indeterminate = false; // reset the dash
});

// When any page changes, reflect it in "All pages"
pages.forEach(p => p.addEventListener('change', syncAllState));


syncAllState();
