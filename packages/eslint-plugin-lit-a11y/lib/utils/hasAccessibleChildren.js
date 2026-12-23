import { isHiddenFromScreenReader } from './isHiddenFromScreenReader.js';

/**
 * @param {import('domhandler').Node} node
 * @return {node is import('domhandler').Element}
 */
function isElement(node) {
  // NB: this isn't accurate, but suffices for use in `hasAccessibleChildren`.
  return node.type !== 'text' && node.type !== 'comment';
}

/**
 * @param {import('domhandler').Node} node
 * @return {boolean}
 */
function isAccessibleChild(node) {
  return node.type === 'text' || (isElement(node) && !isHiddenFromScreenReader(node));
}

/**
 * @param {import('domhandler').Element} element
 */
function hasAccessibleChildren(element) {
  return element.children.some(isAccessibleChild);
}

export { hasAccessibleChildren };
