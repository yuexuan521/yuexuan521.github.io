import * as params from '@params';

let fuse; // holds our search engine
let resList = document.getElementById('searchResults');
let sInput = document.getElementById('searchInput');
let first, last, current_elem = null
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

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function (char) {
        return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char];
    });
}

let loading = false;

function notify(name) {
    document.dispatchEvent(new CustomEvent(name));
}

// Load the index only when the visitor shows intent to search (focus/typing).
function loadIndex() {
    if (fuse || loading) return;
    loading = true;
    notify('search-index-loading');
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
                    notify('search-index-loaded');
                    if (sInput.value.trim()) runSearch();
                    return;
                }
            } catch (err) { /* fall through to the error event */ }
        }
        notify('search-index-error');
    };
    xhr.onerror = function () {
        loading = false;
        notify('search-index-error');
    };
    xhr.send();
}

function activeToggle(ae) {
    document.querySelectorAll('.focus').forEach(function (element) {
        element.classList.remove('focus');
    });
    if (ae) {
        ae.focus();
        document.activeElement = current_elem = ae;
        ae.parentElement.classList.add('focus');
    } else {
        document.activeElement.parentElement.classList.add('focus');
    }
}

function reset() {
    resultsAvailable = false;
    resList.innerHTML = sInput.value = '';
    sInput.focus();
}

function runSearch() {
    if (!fuse) return;
    const query = sInput.value.trim();
    if (!query) {
        resultsAvailable = false;
        resList.innerHTML = '';
        return;
    }
    const limit = params.fuseOpts && params.fuseOpts.limit;
    const results = fuse.search(query, limit ? { limit: limit } : undefined);
    if (results.length !== 0) {
        let resultSet = '';
        for (let item in results) {
            const title = escapeHTML(results[item].item.title);
            resultSet += `<li class="post-entry"><header class="entry-header">${title}&nbsp;»</header>` +
                `<a href="${escapeHTML(results[item].item.permalink)}" aria-label="${title}"></a></li>`;
        }
        resList.innerHTML = resultSet;
        resultsAvailable = true;
        first = resList.firstChild;
        last = resList.lastChild;
    } else {
        resultsAvailable = false;
        resList.innerHTML = '';
    }
}

// `input` also fires after IME composition, unlike a plain keyup handler.
sInput.addEventListener('focus', loadIndex);
sInput.addEventListener('input', function () {
    loadIndex();
    runSearch();
});

sInput.addEventListener('search', function () {
    if (!this.value) reset();
});

document.onkeydown = function (e) {
    let key = e.key;
    let ae = document.activeElement;
    let inbox = document.getElementById('searchbox').contains(ae);

    if (ae === sInput) {
        let elements = document.getElementsByClassName('focus');
        while (elements.length > 0) {
            elements[0].classList.remove('focus');
        }
    } else if (current_elem) ae = current_elem;

    if (key === 'Escape') {
        reset();
    } else if (!resultsAvailable || !inbox) {
        return;
    } else if (key === 'ArrowDown') {
        e.preventDefault();
        if (ae == sInput) {
            activeToggle(resList.firstChild.lastChild);
        } else if (ae.parentElement != last) {
            activeToggle(ae.parentElement.nextSibling.lastChild);
        }
    } else if (key === 'ArrowUp') {
        e.preventDefault();
        if (ae.parentElement == first) {
            activeToggle(sInput);
        } else if (ae != sInput) {
            activeToggle(ae.parentElement.previousSibling.lastChild);
        }
    } else if (key === 'ArrowRight') {
        ae.click();
    }
};
