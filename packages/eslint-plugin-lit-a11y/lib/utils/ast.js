import { isText } from 'domhandler';

/**
 * @param {import('domhandler').Node} node
 * @return {node is import('domhandler').Text}
 */
function isTextNode(node) {
  return isText(node);
}

export { isTextNode };
