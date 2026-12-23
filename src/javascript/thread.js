import {stateManager} from '../javascript/managers/state-manager';

function buildThreadPage(thread) {
    const container = document.getElementById("threadContainer");
    if (!container) return;

    document.title = "Bulletin Bytes - " + thread.title;

    const fragment = document.createDocumentFragment();

    const breadcrumb = document.createElement("div");
    breadcrumb.className = "breadcrumb";
    breadcrumb.appendChild(document.createTextNode("Forum"));
    breadcrumb.appendChild(document.createTextNode(" >> "));
    breadcrumb.appendChild(document.createTextNode(thread.title));
    fragment.appendChild(breadcrumb);

    const strip = document.createElement("div");
    strip.className = "thread-strip";
    fragment.appendChild(strip);

    const titleBar = document.createElement("div");
    titleBar.className = "thread-title";
    titleBar.appendChild(document.createTextNode("Thread: " + thread.title));
    fragment.appendChild(titleBar);

    thread.content.forEach(function (post) {
        fragment.appendChild(buildPostTable(post));
    });

    const footer = document.createElement("div");
    footer.className = "footer";
    const returnLink = document.createElement("a");
    returnLink.href = "bulletinbytes.html";
    returnLink.appendChild(document.createTextNode("Return to Forum"));
    footer.appendChild(returnLink);
    fragment.appendChild(footer);

    container.appendChild(fragment);
}

function buildPostTable(post) {
    const table = document.createElement("table");
    table.className = "post-table";
    table.setAttribute("cellspacing", "1");
    table.setAttribute("cellpadding", "0");

    const headerRow = document.createElement("tr");
    headerRow.className = "post-header";
    const headerCell = document.createElement("td");
    headerCell.appendChild(document.createTextNode(post.date));
    headerRow.appendChild(headerCell);
    table.appendChild(headerRow);

    const bodyRow = document.createElement("tr");
    const bodyCell = document.createElement("td");

    const innerTable = document.createElement("table");
    innerTable.setAttribute("width", "100%");
    innerTable.setAttribute("cellspacing", "0");
    innerTable.setAttribute("cellpadding", "0");

    const innerRow = document.createElement("tr");

    const userPanel = document.createElement("td");
    userPanel.className = "user-panel";
    userPanel.innerHTML = `
        <a href="404pages/bulletinbytes.html" class="username">${escapeHTML(post.author)}</a>
        <div class="user-title">${escapeHTML(post.userTitle)}</div>
        <img src="${escapeHTML(post.avatar)}" class="avatar" alt="avatar" height=80 width=80>
        <div class="user-stats">
            Join Date: ${escapeHTML(post.joinDate)}<br>
            Posts: ${post.postCount}<br>
            Location: ${(post.location)}
        </div>
    `;

    const postContent = document.createElement("td");
    postContent.className = "post-content";

    const postText = document.createElement("div");
    postText.className = "post-text";
    postText.innerHTML = post.text;

    postContent.appendChild(postText);

    if (post.signature) {
        const sig = document.createElement("div");
        sig.className = "signature";
        sig.appendChild(document.createTextNode("__________"));
        sig.appendChild(document.createElement("br"));
        sig.appendChild(document.createTextNode(post.signature));
        postContent.appendChild(sig);
    }

    innerRow.appendChild(userPanel);
    innerRow.appendChild(postContent);
    innerTable.appendChild(innerRow);
    bodyCell.appendChild(innerTable);
    bodyRow.appendChild(bodyCell);
    table.appendChild(bodyRow);
    return table;
}

function buildNotFound() {
    const container = document.getElementById("threadContainer");
    if (!container) return;

    const message = document.createElement("div");
    message.className = "thread-title";
    message.appendChild(document.createTextNode("Thread not found."));
    container.appendChild(message);

    const link = document.createElement("a");
    link.href = "bulletinbytes.html";
    link.appendChild(document.createTextNode("Return to Forum"));
    container.appendChild(link);
}

function escapeHTML(string) {
    const div = document.createElement("div");
    div.appendChild(document.createTextNode(String(string)));
    return div.innerHTML;
}

function getThreadIdFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get("id");
    if (!raw) return null;

    const SAFE_ID_REGEX = /^[a-zA-Z0-9\-_]+$/;
    if (!SAFE_ID_REGEX.test(raw)) return null;

    return raw;
}

function findThread(id) {
  for (let i = 0; i < SEARCH_THREADS.length; i++) {
    if (SEARCH_THREADS[i].type === "thread" && SEARCH_THREADS[i].id === id) {
      return SEARCH_THREADS[i];
    }
  }

  for (let i = 0; i < PUBLIC_THREADS.length; i++) {
    if (PUBLIC_THREADS[i].id === id) {
      return PUBLIC_THREADS[i];
    }
  }

  if (id === SPECIAL_THREAD.id) {
    return SPECIAL_THREAD;
  }

  return null;
}

const threadId = getThreadIdFromUrl();

if (!threadId) {
  buildNotFound();
} else {
  const thread = findThread(threadId);
  if (!thread) {
    buildNotFound();
  } else {
    buildThreadPage(thread);
  }
}

const mallLink = document.querySelector('#mall-link');
if (mallLink) {
  mallLink.addEventListener('click', () => {
    if (stateManager.getStoredIntensity() < 1) stateManager.setIntensity(1);
  });
}