import * as params from '@params';

let fuse; // holds our search engine
const resList = document.getElementById('searchResults');
const sInput = document.getElementById('searchInput');
const statusEl = document.getElementById('searchStatus');
const metaEl = document.getElementById('searchMeta');

let first = null, last = null, current_elem = null;
let resultsAvailable = false;

const defaultKeys = [
    { name: 'title', weight: 3 },
    { name: 'tags', weight: 2 },
    { name: 'categories', weight: 1.5 },
    { name: 'summary', weight: 1.2 },
    { name: 'content', weight: 0.6 },
    { name: 'permalink', weight: 0.2 }
];

// Fuse's default tokenizer only separates on whitespace, which makes a whole
// Chinese paragraph one token. Split CJK runs into unigrams and bigrams so
// queries like 凯撒 / 专升本 / 内网穿透 can match; keep ASCII words intact.
function cjkTokenize(text) {
    if (!text) return [];
    const source = String(text).toLowerCase();
    const tokens = [];
    const re = /[\u3400-\u9fff]+|[a-z0-9]+/g;
    let match;
    while ((match = re.exec(source)) !== null) {
        const chunk = match[0];
        if (/^[\u3400-\u9fff]+$/.test(chunk)) {
            for (let i = 0; i < chunk.length; i++) {
                tokens.push(chunk[i]);
                if (i + 1 < chunk.length) {
                    tokens.push(chunk.slice(i, i + 2));
                }
            }
        } else {
            tokens.push(chunk);
        }
    }
    return tokens;
}

let loading = false;
let showTimer = null;
let slowTimer = null;

function notify(name) {
    document.dispatchEvent(new CustomEvent(name));
}

function setMeta(text) {
    if (metaEl) metaEl.textContent = text || '';
}

function showLoadingSoon() {
    if (!statusEl) return;
    statusEl.textContent = '正在载入检索索引（约 2 MB），首次搜索请稍候…';
    statusEl.classList.remove('is-visible');
    clearTimeout(showTimer);
    clearTimeout(slowTimer);
    showTimer = setTimeout(function () {
        if (loading) statusEl.classList.add('is-visible');
    }, 600);
    slowTimer = setTimeout(function () {
        if (loading) statusEl.textContent = '索引仍在载入，网络较慢时可以稍等片刻…';
    }, 12000);
}

function finishLoading() {
    if (!statusEl) return;
    clearTimeout(showTimer);
    clearTimeout(slowTimer);
    statusEl.classList.remove('is-visible');
    setTimeout(function () {
        if (!loading && statusEl) statusEl.textContent = '';
    }, 250);
}

function failLoading() {
    if (!statusEl) return;
    clearTimeout(showTimer);
    clearTimeout(slowTimer);
    statusEl.textContent = '检索索引加载失败，请检查网络后重试。';
    statusEl.classList.add('is-visible');
}

// Load the index only when the visitor shows intent to search (focus/typing).
function loadIndex() {
    if (fuse || loading) return;
    loading = true;
    notify('search-index-loading');
    showLoadingSoon();

    const xhr = new XMLHttpRequest();
    xhr.open('GET', '../index.json');
    xhr.onload = function () {
        loading = false;
        if (xhr.status === 200) {
            try {
                const data = JSON.parse(xhr.responseText);
                if (data) {
                    let options = {
                        distance: 1000,
                        threshold: 0.35,
                        ignoreLocation: true,
                        minMatchCharLength: 1,
                        keys: defaultKeys,
                        tokenize: cjkTokenize
                    };
                    if (params.fuseOpts) {
                        options = {
                            isCaseSensitive: params.fuseOpts.iscasesensitive ?? false,
                            includeScore: params.fuseOpts.includescore ?? false,
                            includeMatches: params.fuseOpts.includematches ?? false,
                            minMatchCharLength: params.fuseOpts.minmatchcharlength ?? 1,
                            shouldSort: params.fuseOpts.shouldsort ?? true,
                            findAllMatches: params.fuseOpts.findallmatches ?? false,
                            keys: params.fuseOpts.keys ?? defaultKeys,
                            location: params.fuseOpts.location ?? 0,
                            threshold: params.fuseOpts.threshold ?? 0.35,
                            distance: params.fuseOpts.distance ?? 1000,
                            ignoreLocation: params.fuseOpts.ignorelocation ?? true,
                            tokenize: cjkTokenize
                        };
                    }
                    fuse = new Fuse(data, options);
                    finishLoading();
                    notify('search-index-loaded');
                    if (sInput && sInput.value.trim()) runSearch();
                    return;
                }
            } catch (err) { /* fall through to the error state */ }
        }
        failLoading();
        notify('search-index-error');
    };
    xhr.onerror = function () {
        loading = false;
        failLoading();
        notify('search-index-error');
    };
    xhr.send();
}

function focusResult(el) {
    document.querySelectorAll('.focus').forEach(function (element) {
        element.classList.remove('focus');
    });
    if (!el) return;
    el.focus();
    current_elem = el;
    if (el !== sInput && el.parentElement) {
        el.parentElement.classList.add('focus');
    }
}

function reset() {
    resultsAvailable = false;
    first = last = current_elem = null;
    if (resList) resList.replaceChildren();
    if (sInput) {
        sInput.value = '';
        sInput.focus();
    }
    setMeta('');
}

function buildResultItem(item) {
    const li = document.createElement('li');
    li.className = 'post-entry';

    const header = document.createElement('header');
    header.className = 'entry-header';
    header.textContent = (item.title || '') + '\u00a0\u00bb';

    const link = document.createElement('a');
    link.href = item.permalink;
    link.setAttribute('aria-label', item.title || '');

    li.appendChild(header);
    li.appendChild(link);
    return li;
}

function runSearch() {
    if (!fuse || !resList) return;
    const query = sInput.value.trim();
    if (!query) {
        resultsAvailable = false;
        first = last = null;
        resList.replaceChildren();
        setMeta('');
        return;
    }

    const limit = params.fuseOpts && params.fuseOpts.limit;
    const allResults = fuse.search(query);
    const total = allResults.length;
    const shown = limit ? allResults.slice(0, limit) : allResults;

    resList.replaceChildren.apply(resList, shown.map(function (result) {
        return buildResultItem(result.item);
    }));

    if (total === 0) {
        resultsAvailable = false;
        first = last = null;
        setMeta('未找到与「' + query + '」相关的文章。试试更短的关键词，或检查输入是否正确。');
        return;
    }

    resultsAvailable = true;
    first = resList.firstElementChild;
    last = resList.lastElementChild;

    let message = '共找到 ' + total + ' 篇相关文章';
    if (shown.length < total) {
        message += '，显示前 ' + shown.length + ' 篇（可输入更精确的关键词缩小范围）';
    }
    setMeta(message + '。');
}

if (resList && sInput) {
    // `input` also fires after IME composition, unlike a plain keyup handler.
    sInput.addEventListener('focus', loadIndex);
    sInput.addEventListener('input', function () {
        loadIndex();
        runSearch();
    });

    sInput.addEventListener('search', function () {
        if (!this.value) reset();
    });

    document.addEventListener('keydown', function (e) {
        if (e.isComposing) return;
        const key = e.key;
        let ae = document.activeElement;
        const box = document.getElementById('searchbox');
        const inbox = box ? box.contains(ae) : false;

        if (ae === sInput) {
            document.querySelectorAll('.focus').forEach(function (el) {
                el.classList.remove('focus');
            });
        } else if (current_elem) {
            ae = current_elem;
        }

        if (key === 'Escape') {
            reset();
            return;
        }
        if (!resultsAvailable || !inbox) return;

        if (key === 'Enter' && ae === sInput) {
            const firstLink = resList.querySelector('a');
            if (firstLink) {
                e.preventDefault();
                window.location.href = firstLink.href;
            }
            return;
        }

        const currentLink = ae && ae.closest ? ae.closest('a') : null;

        if (key === 'ArrowDown') {
            e.preventDefault();
            if (ae === sInput) {
                focusResult(resList.querySelector('a'));
            } else if (currentLink) {
                const li = currentLink.closest('li');
                const next = li && li.nextElementSibling;
                if (next) focusResult(next.querySelector('a'));
            }
        } else if (key === 'ArrowUp') {
            e.preventDefault();
            if (currentLink) {
                const li = currentLink.closest('li');
                if (li && li === first) {
                    focusResult(sInput);
                } else if (li && li.previousElementSibling) {
                    focusResult(li.previousElementSibling.querySelector('a'));
                }
            }
        } else if (key === 'ArrowRight' && currentLink) {
            currentLink.click();
        }
    });
}
