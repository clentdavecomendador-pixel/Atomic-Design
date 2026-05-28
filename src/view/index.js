// #region CONTAINER
export const containerElm = (
    tagName = '', // For example: 'div', 'section', 'article', etc.
    classNames = ''
) => {
    const el = document.createElement(tagName);
    el.className = classNames;
    return el;
}
// #endregion CONTAINER

// #region TEXT
export const textElm = (
    tagName = '', // For example: 'h1' - 'h6', 'p', 'span', etc.
    textContent = '',
    classNames = ''
) => {
    const el = document.createElement(tagName);
    el.textContent = textContent;
    el.className = classNames;
    return el;
}
// #endregion TEXT

// #region NAVIGATION
export const navigationElm = (
    tagName = '', // For example: 'nav', 'ul', etc.
    classNames = '',
) => {
    const el = document.createElement(tagName);
    el.className = classNames;
    return el;
}
// #endregion NAVIGATION

// #region LIST
export const listElm = (
    classNames = '',
) => {
    const el = document.createElement('li');
    el.className = classNames;
    return el;
}
// #endregion LIST

// #region LINK
export const linkElm = (
    href = '#',
    textContent = '',
    classNames = ''
) => {
    const el = document.createElement('a');
    el.href = href;
    el.textContent = textContent;
    el.className = classNames;
    return el;
}
// #endregion LINK

// #region MEDIA
export const mediaElm = (
    tagName = '', // For example: 'img', 'video', etc.
    src = '',
    classNames = ''
) => {
    const el = document.createElement(tagName);
    if (tagName === 'img') {
        el.alt = '';
    }
    if (tagName === 'video' || tagName === 'audio') {
        el.controls = true;
    }
    el.src = src;
    el.className = classNames;
    return el;
}
// #endregion MEDIA