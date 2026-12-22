const listBox = document.getElementById("list-box");
const countNum = document.getElementById("count-num");

let savedIssues = [];

function showWait() {
    listBox.innerHTML = `
        <div class="wait-box">
            <span class="wait-ring"></span>
        </div>
    `;
}

const fetchAllIssues = async () => {
    showWait();
    const endpoint = "https://phi-lab-server.vercel.app/api/v1/lab/issues";
    const resp = await fetch(endpoint);
    const payload = await resp.json();
    savedIssues = payload.data;
    drawCards(savedIssues);
};

function buildChips(tags) {
    let out = "";
    tags.forEach(tag => {
        let chipClass = "chip-default";
        let iconCode = "ph-tag";

        if (tag === "bug") {
            chipClass = "chip-bug";
            iconCode = "ph-bug-droid";
        } else if (tag === "help wanted") {
            chipClass = "chip-help";
            iconCode = "ph-lifebuoy";
        } else if (tag === "enhancement") {
            chipClass = "chip-enhancement";
            iconCode = "ph-sparkle";
        } else if (tag === "good first issue") {
            chipClass = "chip-good";
            iconCode = "ph-star";
        } else if (tag === "documentation") {
            chipClass = "chip-docs";
            iconCode = "ph-file-text";
        }

        out += `<span class="chip ${chipClass}"><i class="ph ${iconCode}"></i>${tag}</span>`;
    });
    return out;
}

function formatShortDate(rawDate) {
    const dt = new Date(rawDate);
    return dt.toLocaleDateString("en-US");
}

function drawCards(rows) {
    listBox.innerHTML = "";
    countNum.innerText = rows.length;

    if (rows.length === 0) {
        listBox.innerHTML = `<p class="empty-note">No issues found.</p>`;
        return;
    }

    rows.forEach(row => {
        const badgeImg = row.status === "open" ? "assets/Open-Status.png" : "assets/Closed-Status.png";

        const cardWrap = document.createElement("div");
        cardWrap.className = `item-edge ${row.status}`;
        cardWrap.addEventListener("click", function () {
            openDetails(row.id);
        });
        cardWrap.innerHTML = `
            <div class="item-card">
                <div class="item-top">
                    <div class="item-state-row">
                        <img src="${badgeImg}" alt="${row.status}">
                        <span class="level-pill level-${row.priority}">${row.priority}</span>
                    </div>
                    <div class="item-copy">
                        <h4 class="item-title">${row.title}</h4>
                        <p class="item-desc">${row.description}</p>
                    </div>
                    <div class="chips">
                        ${buildChips(row.labels)}
                    </div>
                </div>
                <div class="item-bottom">
                    <p>#${row.id} by ${row.author}</p>
                    <p>${formatShortDate(row.createdAt)}</p>
                </div>
            </div>
        `;
        listBox.appendChild(cardWrap);
    });
}
const infoDialog = document.getElementById("info-dialog");
const infoBody = document.getElementById("info-body");

const openDetails = async (issueId) => {
    infoBody.innerHTML = `
        <div class="wait-box">
            <span class="wait-ring"></span>
        </div>
    `;
    infoDialog.showModal();

    const endpoint = `https://phi-lab-server.vercel.app/api/v1/lab/issue/${issueId}`;
    const resp = await fetch(endpoint);
    const payload = await resp.json();
    drawDetails(payload.data);
};

function drawDetails(row) {
    const dtText = new Date(row.createdAt).toLocaleDateString("en-GB");
    const statusLabel = row.status === "open" ? "Opened" : "Closed";
    const ownerName = row.assignee ? row.assignee : "Unassigned";

    infoBody.innerHTML = `
        <div class="info-head">
            <h2 class="info-title">${row.title}</h2>
            <div class="info-meta">
                <span class="state-tag ${row.status}">${statusLabel}</span>
                <span class="mini-dot"></span>
                <span>${statusLabel} by ${row.author}</span>
                <span class="mini-dot"></span>
                <span>${dtText}</span>
            </div>
        </div>

        <div class="chips">
            ${buildChips(row.labels)}
        </div>

        <p class="info-desc">${row.description}</p>

        <div class="info-grid">
            <div>
                <p class="meta-key">Assignee:</p>
                <p class="meta-val">${ownerName}</p>
            </div>
            <div>
                <p class="meta-key">Priority:</p>
                <span class="level-pill level-${row.priority}">${row.priority}</span>
            </div>
        </div>

        <div class="info-action">
            <button class="close-btn" onclick="infoDialog.close()">Close</button>
        </div>
    `;
}

infoDialog.addEventListener("click", function (evt) {
    if (evt.target === infoDialog) {
        infoDialog.close();
    }
});

const tabBtns = document.querySelectorAll(".filter-tab");

function markActiveTab(selectedBtn) {
    tabBtns.forEach(btn => btn.classList.remove("active"));
    selectedBtn.classList.add("active");
}

function filterRows(targetStatus, selectedBtn) {
    markActiveTab(selectedBtn);
    showWait();

    setTimeout(() => {
        if (targetStatus === "all") {
            drawCards(savedIssues);
        } else {
            const matches = savedIssues.filter(row => row.status === targetStatus);
            drawCards(matches);
        }
    }, 300);
}

document.getElementById("btn-all").addEventListener("click", function () {
    filterRows("all", this);
});

document.getElementById("btn-open").addEventListener("click", function () {
    filterRows("open", this);
});

document.getElementById("btn-closed").addEventListener("click", function () {
    filterRows("closed", this);
});

const findInput = document.getElementById("find-input");
const findBtn = document.getElementById("find-btn");

const runSearch = async () => {
    const queryText = findInput.value.trim();

    markActiveTab(document.getElementById("btn-all"));

    if (queryText === "") {
        drawCards(savedIssues);
        return;
    }

    showWait();
    const endpoint = `https://phi-lab-server.vercel.app/api/v1/lab/issues/search?q=${queryText}`;
    const resp = await fetch(endpoint);
    const payload = await resp.json();
    drawCards(payload.data);
};

findBtn.addEventListener("click", runSearch);

findInput.addEventListener("keyup", function (evt) {
    if (evt.key === "Enter") {
        runSearch();
    }
    if (findInput.value === "") {
        runSearch();
    }
});

fetchAllIssues();