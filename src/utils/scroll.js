/** Smoothly scroll to the element for a hash such as "#about". Returns false if there is none. */
export function scrollToElement(hash) {
  const element = document.getElementById(hash.replace('#', ''));
  if (!element) return false;
  element.scrollIntoView({ behavior: 'smooth' });
  return true;
}
