import flatpickr from "flatpickr";

const MOCK_DATA = [
    {
        id: 1,
        image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=400&h=400&fit=crop',
        dateToday: 'Today',
        likesToday: 128,
        commentsToday: 31,
        datePast: '9-08-2016',
        likesPast: 67,
        commentsPast: 22,
        uploadDate: '11-04-2016'
    },
    {
        id: 2,
        image: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?q=80&w=400&h=400&fit=crop',
        dateToday: 'Today',
        likesToday: 128,
        commentsToday: 31,
        datePast: '9-08-2016',
        likesPast: 67,
        commentsPast: 22,
        uploadDate: '11-04-2016'
    },
    {
        id: 3,
        image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=400&h=400&fit=crop',
        dateToday: 'Today',
        likesToday: 128,
        commentsToday: 31,
        datePast: '9-08-2016',
        likesPast: 67,
        commentsPast: 22,
        uploadDate: '11-04-2016'
    },
    {
        id: 4,
        image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=400&h=400&fit=crop',
        dateToday: 'Today',
        likesToday: 128,
        commentsToday: 31,
        datePast: '9-08-2016',
        likesPast: 67,
        commentsPast: 22,
        uploadDate: '11-04-2016'
    },
    {
        id: 5,
        image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=400&h=400&fit=crop',
        dateToday: 'Today',
        likesToday: 128,
        commentsToday: 31,
        datePast: '9-08-2016',
        likesPast: 67,
        commentsPast: 22,
        uploadDate: '11-04-2016'
    },
    {
        id: 6,
        image: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?q=80&w=400&h=400&fit=crop',
        dateToday: 'Today',
        likesToday: 128,
        commentsToday: 31,
        datePast: '9-08-2016',
        likesPast: 67,
        commentsPast: 22,
        uploadDate: '11-04-2016'
    },
    {
        id: 7,
        image: 'https://images.unsplash.com/photo-1426604966848-d7adac402bff?q=80&w=400&h=400&fit=crop',
        dateToday: 'Today',
        likesToday: 128,
        commentsToday: 31,
        datePast: '9-08-2016',
        likesPast: 67,
        commentsPast: 22,
        uploadDate: '11-04-2016'
    },
    {
        id: 8,
        image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=400&h=400&fit=crop',
        dateToday: 'Today',
        likesToday: 128,
        commentsToday: 31,
        datePast: '9-08-2016',
        likesPast: 67,
        commentsPast: 22,
        uploadDate: '11-04-2016'
    }
];

const ICONS = {
    heart: `<svg class="icon" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`,
    comment: `<svg class="icon" viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10z"/></svg>`
};

const contentDisplay = document.getElementById('content-display');
const btnGrid = document.getElementById('view-grid');
const btnList = document.getElementById('view-list');
const btnLoadMore = document.getElementById('load-more');

let currentView = 'grid';

function init() {
    setupDatepickers();
    setupEventListeners();
    renderItems();
}

function setupDatepickers() {
    const fpFrom = flatpickr("#date-from", {
        dateFormat: "d-m-Y",
        onChange: (selectedDates, dateStr) => {
            updateInputState(document.getElementById('date-from'), dateStr);
        }
    });
    
    const fpTo = flatpickr("#date-to", {
        dateFormat: "d-m-Y",
        defaultDate: "09-08-2016",
        onReady: (selectedDates, dateStr) => {
            updateInputState(document.getElementById('date-to'), dateStr);
        },
        onChange: (selectedDates, dateStr) => {
            updateInputState(document.getElementById('date-to'), dateStr);
        }
    });

    // Clear logic
    document.getElementById('clear-from').addEventListener('click', () => {
        fpFrom.clear();
        updateInputState(document.getElementById('date-from'), '');
    });

    document.getElementById('clear-to').addEventListener('click', () => {
        fpTo.clear();
        updateInputState(document.getElementById('date-to'), '');
    });
}

function updateInputState(input, value) {
    const wrapper = input.closest('.input-wrapper');
    if (value) {
        wrapper.classList.add('has-value');
    } else {
        wrapper.classList.remove('has-value');
    }
}

function setupEventListeners() {
    btnGrid.addEventListener('click', () => setView('grid'));
    btnList.addEventListener('click', () => setView('list'));
    btnLoadMore.addEventListener('click', () => {
        alert("Loading more items...");
    });
}

function setView(view) {
    if (currentView === view) return;
    currentView = view;
    
    btnGrid.classList.toggle('active', view === 'grid');
    btnList.classList.toggle('active', view === 'list');
    
    contentDisplay.className = `${view}-view`;
    
    renderItems();
}

function renderItems() {
    contentDisplay.innerHTML = '';
    
    MOCK_DATA.forEach(item => {
        const itemHtml = currentView === 'grid' ? createGridCard(item) : createListCard(item);
        contentDisplay.insertAdjacentHTML('beforeend', itemHtml);
    });
}

function createGridCard(item) {
    return `
        <article class="card">
            <img src="${item.image}" alt="Post image" class="card-img" loading="lazy">
            <div class="card-info">
                <div class="card-row">
                    <span class="card-date">${item.dateToday}</span>
                    <span class="card-date">${item.datePast}</span>
                </div>
                <div class="card-row">
                    <div class="card-stats">
                        <div class="stat-group">${ICONS.heart} ${item.likesToday}</div>
                        <div class="stat-group">${ICONS.comment} ${item.commentsToday}</div>
                    </div>
                    <div class="card-stats">
                        <div class="stat-group">${ICONS.heart} ${item.likesPast}</div>
                        <div class="stat-group">${ICONS.comment} ${item.commentsPast}</div>
                    </div>
                </div>
                <div class="card-footer">
                    Image upload ${item.uploadDate}
                </div>
            </div>
        </article>
    `;
}

function createListCard(item) {
    return `
        <article class="card">
            <img src="${item.image}" alt="Post image" class="card-img" loading="lazy">
            <div class="card-info">
                <div class="list-item-col">
                    <span class="card-date">${item.dateToday}</span>
                    <div class="card-stats">
                        <div class="stat-group">${ICONS.heart} ${item.likesToday}</div>
                        <div class="stat-group">${ICONS.comment} ${item.commentsToday}</div>
                    </div>
                </div>
                <div class="list-item-col">
                    <span class="card-date">${item.datePast}</span>
                    <div class="card-stats">
                        <div class="stat-group">${ICONS.heart} ${item.likesPast}</div>
                        <div class="stat-group">${ICONS.comment} ${item.commentsPast}</div>
                    </div>
                </div>
                <div class="list-item-col">
                    <div class="card-footer" style="border:none; padding:0; text-align:left;">
                        Image upload ${item.uploadDate}
                    </div>
                </div>
            </div>
        </article>
    `;
}

document.addEventListener('DOMContentLoaded', init);
