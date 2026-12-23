/**
 * Is the element hidden from the screen-reader?
 * @param {import('domhandler').Element} element
 * @return {boolean}
 */
function isHiddenFromScreenReader(element) {
  const type = element.name;
  const attributes = element.attribs;
  if (type.toUpperCase() === 'INPUT') {
    const hidden = attributes.type;

    if (hidden && hidden.toUpperCase() === 'HIDDEN') {
      return true;
    }
  }

  const ariaHidden = attributes['aria-hidden'];
  return ariaHidden === 'true' || ariaHidden === '';
}

export { isHiddenFromScreenReader };
