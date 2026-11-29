const searchDialog = document.querySelector('#search-dialog');
const searchButton = document.querySelector('[data-search-open]');
const searchInput = document.querySelector('#search-input');
const status = document.querySelector('.search-status');
const results = document.querySelector('.search-results');
let searchIndex;

function loadIndex() {
  searchIndex ??= fetch('assets/search.json')
    .then(response => {
      if (!response.ok) throw new Error('Search index request failed');
      return response.json();
    })
    .catch(error => {
      searchIndex = undefined;
      throw error;
    });
  return searchIndex;
}

async function findResults() {
  const query = searchInput.value.trim().toLowerCase();
  results.replaceChildren();
  if (!query) {
    status.textContent = '찾을 용어를 입력하세요.';
    return;
  }
  status.textContent = '검색 중';
  try {
    const index = await loadIndex();
    if (searchInput.value.trim().toLowerCase() !== query) return;
    const terms = query.split(/\s+/);
    const matches = index.flatMap(row => {
      const title = row.title.toLowerCase();
      const text = row.text.toLowerCase();
      if (!terms.every(term => title.includes(term) || text.includes(term))) return [];
      const score = terms.reduce((total, term) => total + (title.includes(term) ? 3 : 1), 0);
      return [{ row, score }];
    }).sort((left, right) => right.score - left.score);

    const visible = matches.slice(0, 18);
    if (!matches.length) status.textContent = '일치하는 내용이 없습니다.';
    else if (matches.length > visible.length) status.textContent = `검색 결과 ${matches.length}개 중 ${visible.length}개 표시`;
    else status.textContent = `검색 결과 ${matches.length}개`;
    for (const { row } of visible) {
      const item = document.createElement('li');
      const link = document.createElement('a');
      const title = document.createElement('strong');
      const chapter = document.createElement('span');
      link.href = row.url;
      title.textContent = row.title;
      chapter.textContent = row.page;
      link.append(title, chapter);
      link.addEventListener('click', () => searchDialog.close());
      item.append(link);
      results.append(item);
    }
  } catch {
    status.textContent = '검색 자료를 불러오지 못했습니다. 검색어를 다시 입력해 주세요.';
  }
}

function openSearch() {
  if (searchDialog.open) return;
  searchDialog.showModal();
  searchInput.focus();
  findResults();
}

searchButton.addEventListener('click', openSearch);
searchInput.addEventListener('input', findResults);
document.addEventListener('keydown', event => {
  if (event.key === '/' && !event.altKey && !event.ctrlKey && !event.metaKey
      && !event.target.closest('input, textarea, [contenteditable]')) {
    event.preventDefault();
    openSearch();
  }
});
