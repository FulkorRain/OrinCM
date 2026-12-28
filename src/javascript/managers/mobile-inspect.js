import { BAIT, MOBILE_INSPECT as SETTINGS } from './effect-config.js';

const LABELS = SETTINGS.labels;
const TOUCH_QUERY = '(hover: none) and (pointer: coarse)';
const ARMED_CLASS = 'mi-armed';
const LOCKED_CLASS = 'mi-locked';
const HIDDEN_CLASSES = new Set([ARMED_CLASS, LOCKED_CLASS]);
const BAIT_PREFIX = `${BAIT.id}-`;
const SKIP_TAGS = new Set(SETTINGS.skipTags.map(tag => tag.toUpperCase()));
const PASSIVE = { passive: true };
const ACTIVE = { passive: false };

let armed = false;
let root = null;
let menuEl = null;
let treeElement = null;
let actionsEl = null;
let toastEl = null;
let toastTimer = null;
let scrimTapStarted = false;

let pressTimer = null;
let pressStart = null;
let pressTarget = null;
let openedThisPress = false;

const rows = new Map();
const entryByWrap = new WeakMap();
let selected = null;
let editing = null;
let actionsFor;
let treeObserver = null;

function _element(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
}

function _button(label, onTap, extraClass = '') {
    const button = _element('button', `mi-btn ${extraClass}`.trim(), label);
    button.type = 'button';
    button.addEventListener('click', onTap);
    return button;
}

function _truncate(text, max) {
    const chars = [...text];
    return chars.length > max ? chars.slice(0, max - 1).join('') + '...' : text;
}

function _isOwnUI(node) {
    return !!root && root.contains(node);
}

function _isBait(element) {
    return !!element.id && element.id.startsWith(BAIT_PREFIX);
}

function _isHiddenElement(element) {
    return element.hidden || getComputedStyle(element).display === 'none';
}

function _isProtected(node) {
    return node === document.documentElement || node === document.head || node === document.body;
}

function _shouldShow(node) {
    if (_isOwnUI(node)) return false;
    if (node.nodeType === Node.TEXT_NODE) return node.nodeValue.trim() !== '';
    if (node.nodeType === Node.COMMENT_NODE) return SETTINGS.showComments;
    if (node.nodeType !== Node.ELEMENT_NODE) return false;
    if (SKIP_TAGS.has(node.tagName.toUpperCase())) return false;
    if (node.hasAttribute('data-effect-ui')) return _isBait(node);
    return true;
}

function _visibleChildren(node) {
    return [...node.childNodes].filter(_shouldShow);
}

function _buildUI() {
    if (root) return;

    root = _element('div', 'mi-root');
    root.setAttribute('data-effect-ui', '');

    const scrim = _element('div', 'mi-scrim');
    scrim.addEventListener('pointerdown', () => {
        scrimTapStarted = true;
    });
    scrim.addEventListener('click', () => {
        if (scrimTapStarted) _closeAll();
        scrimTapStarted = false;
    });

    menuEl = _element('div', 'mi-menu');
    menuEl.setAttribute('role', 'menu');

    const sheet = _element('section', 'mi-sheet');
    sheet.setAttribute('aria-label', LABELS.elementsTab);

    const header = _element('header', 'mi-sheet__header');
    const close = _button('✕', _closeInspector, 'mi-sheet__close');
    close.setAttribute('aria-label', LABELS.close);
    header.append(_element('span', 'mi-sheet__tab', LABELS.elementsTab), close);

    treeElement = _element('div', 'mi-tree');
    actionsEl = _element('footer', 'mi-actions');
    sheet.append(header, treeElement, actionsEl);

    toastEl = _element('div', 'mi-toast');
    toastEl.setAttribute('role', 'status');

    root.append(scrim, menuEl, sheet, toastEl);
    document.body.appendChild(root);
}

function _toast(text) {
    _buildUI();
    toastEl.textContent = text;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), SETTINGS.toastMs);
}

async function _copy(text) {
    try {
        await navigator.clipboard.writeText(text);
        _toast(LABELS.copied);
    } catch {
        _toast(LABELS.copyFailed);
    }
}

function _share(data) {
    if (navigator.share) {
        navigator.share(data).catch(() => {});
        return;
    }
    _copy(data.url);
}

function _pressedText(target) {
    if (target === document.body || target === document.documentElement) return '';
    const text = (target.innerText ?? target.textContent ?? '').trim();
    return [...text].slice(0, SETTINGS.copyTextMaxLength).join('');
}

function _menuItems(target) {
    const link = target.closest('a[href]');
    const image = target.closest('img');
    const items = [];
    let heading = document.title || location.href;

    if (link) {
        heading = link.href;
        items.push([LABELS.openNewTab, () => window.open(link.href, '_blank', 'noopener')]);
        items.push([LABELS.copyLinkAddress, () => _copy(link.href)]);
        items.push([LABELS.copyLinkText, () => _copy(link.textContent.trim())]);
        items.push([LABELS.shareLink, () => _share({ url: link.href })]);
    } else if (image) {
        const src = image.currentSrc || image.src;
        heading = src;
        items.push([LABELS.openImage, () => window.open(src, '_blank', 'noopener')]);
        items.push([LABELS.copyImageAddress, () => _copy(src)]);
        items.push([LABELS.shareImage, () => _share({ url: src })]);
    } else {
        const text = _pressedText(target);
        if (text) items.push([LABELS.copyText, () => _copy(text)]);
        items.push([LABELS.sharePage, () => _share({ title: document.title, url: location.href })]);
    }

    items.push([LABELS.inspect, () => _openInspector(target)]);
    return { heading, items };
}

function _positionMenu(x, y) {
    const pad = SETTINGS.edgePaddingPx;
    const { width, height } = menuEl.getBoundingClientRect();
    const left = Math.min(Math.max(pad, x - width / 2), window.innerWidth - width - pad);
    const top = Math.min(Math.max(pad, y + pad), window.innerHeight - height - pad);
    menuEl.style.left = `${Math.max(pad, left)}px`;
    menuEl.style.top = `${Math.max(pad, top)}px`;
}

function _openMenu(target, x, y) {
    _buildUI();
    const { heading, items } = _menuItems(target);

    menuEl.replaceChildren(_element('div', 'mi-menu__heading', heading));
    items.forEach(([label, action]) => {
        const item = _element('button', 'mi-menu__item', label);
        item.type = 'button';
        item.setAttribute('role', 'menuitem');
        item.addEventListener('click', () => {
            _closeMenu();
            action();
        });
        menuEl.appendChild(item);
    });

    scrimTapStarted = false;
    root.classList.add('is-menu-open');
    _positionMenu(x, y);
    if (SETTINGS.vibrateMs > 0) navigator.vibrate?.(SETTINGS.vibrateMs);
}

function _isMenuOpen() {
    return !!root && root.classList.contains('is-menu-open');
}

function _closeMenu() {
    root?.classList.remove('is-menu-open');
}

function _closeAll() {
    _closeMenu();
    _closeInspector();
}

function _cancelPress() {
    clearTimeout(pressTimer);
    pressTimer = null;
}

function _onTouchStart(event) {
    _cancelPress();
    openedThisPress = false;
    if (event.touches.length !== 1 || _isOwnUI(event.target)) return;

    const touch = event.touches[0];
    pressStart = { x: touch.clientX, y: touch.clientY };
    pressTarget = event.target;
    pressTimer = setTimeout(_firePress, SETTINGS.longPressMs);
}

function _onTouchMove(event) {
    if (!pressTimer) return;
    const touch = event.touches[0];
    const distance = Math.hypot(touch.clientX - pressStart.x, touch.clientY - pressStart.y);
    if (distance > SETTINGS.moveTolerancePx) _cancelPress();
}

function _onTouchEnd(event) {
    _cancelPress();
    if (openedThisPress && event.cancelable) event.preventDefault();
    openedThisPress = false;
}

function _firePress() {
    pressTimer = null;
    if (_isMenuOpen()) return;
    openedThisPress = true;
    _openMenu(pressTarget, pressStart.x, pressStart.y);
}

function _onContextMenu(event) {
    event.preventDefault();
    if (_isOwnUI(event.target) || _isMenuOpen()) return;
    _cancelPress();
    openedThisPress = true;
    _openMenu(event.target, event.clientX, event.clientY);
}

function _arm() {
    armed = true;
    document.documentElement.classList.add(ARMED_CLASS);
    document.addEventListener('touchstart', _onTouchStart, PASSIVE);
    document.addEventListener('touchmove', _onTouchMove, PASSIVE);
    document.addEventListener('touchend', _onTouchEnd, ACTIVE);
    document.addEventListener('touchcancel', _cancelPress, PASSIVE);
    document.addEventListener('contextmenu', _onContextMenu);
}

function _displayAttributes(element) {
    return [...element.attributes].flatMap(attribute => {
        if (attribute.name !== 'class') return [{name: attribute.name, value: attribute.value}];
        const value = attribute.value.split(/\s+/).filter(name => name && !HIDDEN_CLASSES.has(name)).join(' ');
        return value ? [{name: attribute.name, value}] : [];
    });
}

function _openTag(element) {
    const fragment = document.createDocumentFragment();
    fragment.append(
        _element('span', 'mi-punct', '<'),
        _element('span', 'mi-tag', element.tagName.toLowerCase()),
    );
    _displayAttributes(element).forEach(attr => {
        fragment.append(' ', _element('span', 'mi-attr', attr.name));
        if (attr.value === '') return;
        fragment.append(
            _element('span', 'mi-punct', '="'),
            _element('span', 'mi-value', _truncate(attr.value, SETTINGS.attrMaxLength)),
            _element('span', 'mi-punct', '"'),
        );
    });
    fragment.append(_element('span', 'mi-punct', '>'));
    return fragment;
}

function _closeTag(element) {
    const fragment = document.createDocumentFragment();
    fragment.append(
        _element('span', 'mi-punct', '</'),
        _element('span', 'mi-tag', element.tagName.toLowerCase()),
        _element('span', 'mi-punct', '>'),
    );
    return fragment;
}

function _renderText(entry) {
    const text = _truncate(entry.node.nodeValue.trim(), SETTINGS.textMaxLength);
    entry.label.textContent = entry.node.nodeType === Node.COMMENT_NODE ? `<!-- ${text} -->` : `"${text}"`;
}

function _inlineText(node) {
    const children = _visibleChildren(node);
    if (children.length !== 1 || children[0].nodeType !== Node.TEXT_NODE) return null;
    const text = children[0].nodeValue.trim();
    return [...text].length <= SETTINGS.inlineTextMaxLength ? text : null;
}

function _renderElementLabel(entry) {
    const { node, wrap, label } = entry;
    const inlineText = _inlineText(node);

    if (inlineText && entry.expanded) {
        _setExpanded(entry, false);
        return;
    }

    const hasChildren = !inlineText && _visibleChildren(node).length > 0;

    wrap.classList.toggle('has-children', hasChildren);
    wrap.classList.toggle('is-hidden', _isHiddenElement(node));
    label.replaceChildren(_openTag(node));

    if (inlineText) {
        label.append(_element('span', null, inlineText), _closeTag(node));
        return;
    }

    if (!entry.expanded) {
        if (hasChildren) label.append(_element('span', 'mi-ellipsis', '…'));
        label.append(_closeTag(node));
    }
}

function _buildRow(node, depth) {
    const wrap = _element('div', 'mi-node');
    const row = _element('div', 'mi-row');
    const label = _element('span', 'mi-row__label');
    const kids = _element('div', 'mi-node__children');

    row.style.setProperty('--depth', depth);
    row.append(_element('span', 'mi-row__toggle'), label);
    wrap.append(row, kids);

    const entry = { node, depth, wrap, row, label, kids, expanded: false };
    rows.set(node, entry);
    entryByWrap.set(wrap, entry);

    if (node.nodeType !== Node.ELEMENT_NODE) {
        wrap.classList.add(node.nodeType === Node.COMMENT_NODE ? 'is-comment' : 'is-text');
        _renderText(entry);
    } else {
        const closeRow = _element('div', 'mi-row mi-row--close');
        closeRow.style.setProperty('--depth', depth);
        closeRow.append(_element('span', 'mi-row__toggle'), _closeTag(node));
        wrap.appendChild(closeRow);
        _renderElementLabel(entry);
    }

    row.addEventListener('click', () => _onRowTap(entry));
    return wrap;
}

function _buildDoctypeRow() {
    const row = _element('div', 'mi-row mi-row--doctype');
    row.style.setProperty('--depth', 0);
    row.append(
        _element('span', 'mi-row__toggle'),
        _element('span', null, `<!DOCTYPE ${document.doctype.name}>`)
    );
    return row;
}

function _dropEntries(container) {
    rows.forEach((entry, node) => {
        if (!container.contains(entry.wrap)) return;
        rows.delete(node);
        if (selected === entry) {
            selected = null;
            editing = null;
        }
    });
}

function _renderChildren(entry) {
    const children = _visibleChildren(entry.node);
    const keep = new Set(children);

    [...entry.kids.children].forEach(wrap => {
        const child = entryByWrap.get(wrap);
        if (child && !keep.has(child.node)) _dropEntries(wrap);
    });

    const fragment = document.createDocumentFragment();
    children.forEach(child => {
        const existing = rows.get(child);
        const reuse = existing && existing.wrap.parentNode === entry.kids;
        fragment.appendChild(reuse ? existing.wrap : _buildRow(child, entry.depth + 1));
    });
    entry.kids.replaceChildren(fragment);
}

function _setExpanded(entry, expand) {
    entry.expanded = expand;
    entry.wrap.classList.toggle('is-expanded', expand);

    if (expand) {
        _renderChildren(entry);
    } else {
        _dropEntries(entry.kids);
        entry.kids.replaceChildren();
    }
    _renderElementLabel(entry);
}

function _select(entry) {
    selected?.row.classList.remove('is-selected');
    selected = entry;
    editing = null;
    entry?.row.classList.add('is-selected');
    _renderActions();
}

function _onRowTap(entry) {
    const wasSelected = selected === entry;
    _select(entry);

    if (!entry.wrap.classList.contains('has-children')) return;
    if (!wasSelected && entry.expanded) return;
    _setExpanded(entry, wasSelected ? !entry.expanded : true);
}

function _editTarget(node) {
    if (node.nodeType !== Node.ELEMENT_NODE) return node;
    const textNode = [...node.childNodes].find(
        child => child.nodeType === Node.TEXT_NODE && child.nodeValue.trim() !== '',
    );
    if (textNode) return textNode;
    return node.children.length === 0 ? node : null;
}

function _renderActions(force = false) {
    if (!actionsEl || editing) return;
    if (!force && actionsFor === selected) return;
    actionsFor = selected;
    actionsEl.replaceChildren();

    if (!selected || _isProtected(selected.node)) {
        actionsEl.appendChild(_element('span', 'mi-actions__hint', LABELS.selectHint));
        return;
    }

    const editTarget = _editTarget(selected.node);
    if (editTarget) actionsEl.appendChild(_button(LABELS.editText, () => _startEdit(editTarget)));
    actionsEl.appendChild(_button(LABELS.deleteNode, _deleteSelected, 'mi-btn--danger'));
}

function _startEdit(target) {
    editing = target;
    const input = _element('textarea', 'mi-actions__input');
    input.value = target.textContent;

    actionsEl.replaceChildren(
        input,
        _button(LABELS.cancel, _endEdit),
        _button(LABELS.save, () => {
            target.textContent = input.value;
            _endEdit();
        }, 'mi-btn--primary'),
    );
    input.focus();
}

function _endEdit() {
    editing = null;
    _renderActions(true);
}

function _deleteSelected() {
    if (!selected) return;
    const parent = rows.get(selected.node.parentNode);
    selected.node.remove();
    if (parent) _select(parent);
}

function _onTreeMutations(mutations) {
    const relabel = new Set();
    const rechild = new Set();

    mutations.forEach(mutation => {
        if (_isOwnUI(mutation.target)) return;
        const entry = rows.get(mutation.target);
        if (!entry) {
            const parentEntry = mutation.type === 'characterData' && rows.get(mutation.target.parentNode);
            if (parentEntry) relabel.add(parentEntry);
            return;
        }

        if (mutation.type === 'characterData') _renderText(entry);
        else if (mutation.type === 'attributes') relabel.add(entry);
        else rechild.add(entry);
    });

    rechild.forEach(entry => {
        if (!rows.has(entry.node)) return;
        if (entry.expanded) _renderChildren(entry);
        relabel.add(entry);
    });

    relabel.forEach(entry => {
        if (rows.has(entry.node)) _renderElementLabel(entry);
    });

    _renderActions();
}

function _watchTree() {
    treeObserver?.disconnect();
    treeObserver = new MutationObserver(_onTreeMutations);
    treeObserver.observe(document.documentElement, {
        childList: true,
        characterData: true,
        attributes: true,
        subtree: true,
    });
}

function _expandPathTo(target) {
    const html = document.documentElement;
    const path = [];
    for (let node = target; node && node !== html && html.contains(node); node = node.parentNode) {
        path.unshift(node);
    }

    let entry = rows.get(html);
    for (const node of path) {
        if (!_shouldShow(node)) break;
        if (!entry.expanded) _setExpanded(entry, true);
        const next = rows.get(node);
        if (!next) break;
        entry = next;
    }
    return entry;
}

function _expandBaits() {
    document.querySelectorAll(`[id^="${BAIT_PREFIX}"]`).forEach(bait => {
        const entry = _expandPathTo(bait);
        if (entry.node !== bait || entry.expanded) return;
        if (entry.wrap.classList.contains('has-children')) _setExpanded(entry, true);
    });
}

function _reveal(target) {
    const entry = _expandPathTo(target);
    _select(entry);
    entry.row.scrollIntoView({ block: 'center' });
}

function _resetTree() {
    rows.clear();
    selected = null;
    editing = null;
    treeElement.replaceChildren();
    _renderActions(true);
}

function _openInspector(target) {
    _buildUI();
    _resetTree();
    root.classList.add('is-sheet-open');
    document.documentElement.classList.add(LOCKED_CLASS);

    const html = document.documentElement;
    if (SETTINGS.showDoctype && document.doctype) treeElement.appendChild(_buildDoctypeRow());
    treeElement.appendChild(_buildRow(html, 0));
    _setExpanded(rows.get(html), true);

    const bodyEntry = rows.get(document.body);
    if (bodyEntry) _setExpanded(bodyEntry, true);

    _expandBaits();
    _reveal(target);
    _watchTree();
}

function _closeInspector() {
    if (!root || !root.classList.contains('is-sheet-open')) return;
    root.classList.remove('is-sheet-open');
    document.documentElement.classList.remove(LOCKED_CLASS);
    treeObserver?.disconnect();
    treeObserver = null;
    _resetTree();
}

function closeMobileInspect() {
    _closeAll();
}

function installMobileInspect() {
    if (!SETTINGS.enabled || armed) return false;
    if (!window.matchMedia(TOUCH_QUERY).matches) return false;
    _arm();
    return true;
}

export { installMobileInspect, closeMobileInspect };