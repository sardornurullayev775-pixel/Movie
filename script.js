// API konfiguratsiyasi
const OMDB_API_KEY = 'c8f561d9'; // OMDB API kalitini bu yerga kiriting (http://www.omdbapi.com/apikey.aspx)
const OMDB_API_URL = 'https://www.omdbapi.com/';

// DOM elementlari
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const loading = document.getElementById('loading');
const error = document.getElementById('error');
const searchResults = document.getElementById('searchResults');
const favoritesSection = document.getElementById('favoritesSection');
const movieModal = document.getElementById('movieModal');
const movieDetails = document.getElementById('movieDetails');
const closeBtn = document.querySelector('.close-btn');
const tabButtons = document.querySelectorAll('.tab-btn');

// Joriy tab
let currentTab = 'search';

// Sahifa yuklanganda
document.addEventListener('DOMContentLoaded', () => {
    // Tab o'zgartirish
    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const tab = btn.dataset.tab;
            switchTab(tab);
        });
    });

    // Qidiruv tugmasi
    searchBtn.addEventListener('click', handleSearch);
    
    // Enter tugmasi bilan qidirish
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });

    // Modal oynani yopish
    closeBtn.addEventListener('click', () => {
        movieModal.classList.add('hidden');
    });

    // Modal oynani tashqariga bosilganda yopish
    window.addEventListener('click', (e) => {
        if (e.target === movieModal) {
            movieModal.classList.add('hidden');
        }
    });

    // Sevimli kinolarni yuklash
    loadFavorites();
    
    // Sahifa yuklanganda mashhur kinolarni ko'rsatish
    loadPopularMovies();
});

// Tab o'zgartirish funksiyasi
function switchTab(tab) {
    currentTab = tab;
    
    // Tab tugmalarini yangilash
    tabButtons.forEach(btn => {
        if (btn.dataset.tab === tab) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    // Kontentni ko'rsatish/yashirish
    if (tab === 'search') {
        searchResults.classList.remove('hidden');
        favoritesSection.classList.add('hidden');
    } else {
        searchResults.classList.add('hidden');
        favoritesSection.classList.remove('hidden');
        displayFavorites();
    }
}

// Qidiruvni boshqarish
async function handleSearch() {
    const query = searchInput.value.trim();
    
    // Agar qidiruv bo'sh bo'lsa, mashhur kinolarni ko'rsatish
    if (!query) {
        loadPopularMovies();
        return;
    }

    // Loading ko'rsatish
    showLoading();
    hideError();
    searchResults.innerHTML = '';

    try {
        // API dan ma'lumot olish
        const movies = await searchMovies(query);
        
        if (movies && movies.length > 0) {
            displayMovies(movies, searchResults);
        } else {
            showError('Hech qanday kino topilmadi. Boshqa nom bilan qayta urinib ko\'ring.');
        }
    } catch (err) {
        showError('Xatolik yuz berdi: ' + err.message);
    } finally {
        hideLoading();
    }
}

// Kinolarni qidirish (API chaqiruvi)
async function searchMovies(query) {
    // OMDB API dan qidiruv natijalarini olish
    const response = await fetch(`${OMDB_API_URL}?apikey=${OMDB_API_KEY}&s=${encodeURIComponent(query)}`);
    const data = await response.json();
    console.log("apimalumotlar", data);

    if (data.Response === 'False') {
        throw new Error(data.Error || 'Xatolik yuz berdi');
    }

    // Har bir kino uchun to'liq ma'lumotlarni olish
    const movies = [];
    for (const movie of data.Search.slice(0, 10)) { // Birinchi 10 ta kinoni olish
        try {
            const fullData = await getMovieDetails(movie.imdbID);
            movies.push(fullData);
        } catch (err) {
            console.error('Kino ma\'lumotlarini olishda xatolik:', err);
        }
    }

    return movies;
}

// Kino tafsilotlarini olish
async function getMovieDetails(imdbID) {
    const response = await fetch(`${OMDB_API_URL}?apikey=${OMDB_API_KEY}&i=${imdbID}&plot=full`);
    const data = await response.json();

    if (data.Response === 'False') {
        throw new Error(data.Error || 'Xatolik yuz berdi');
    }

    return data;
}

// Kinolarni ekranda ko'rsatish
function displayMovies(movies, container) {
    container.innerHTML = '';

    movies.forEach(movie => {
        const movieCard = createMovieCard(movie);
        container.appendChild(movieCard);
    });
}

// Kino kartasi yaratish
function createMovieCard(movie) {
    const card = document.createElement('div');
    card.className = 'movie-card';
    
    // Kino poster
    const poster = movie.Poster && movie.Poster !== 'N/A' 
        ? movie.Poster 
        : 'https://via.placeholder.com/300x450?text=Poster+Yo\'q';

    // Rating ma'lumotlari
    const rating = getRating(movie);
    
    // Sevimlilarga qo'shilganligini tekshirish
    const isFavorite = isInFavorites(movie.imdbID);

    card.innerHTML = `
        <img src="${poster}" alt="${movie.Title}" class="movie-poster" 
             onerror="this.src='https://via.placeholder.com/300x450?text=Poster+Yo\'q'">
        <div class="movie-info">
            <h3 class="movie-title">${movie.Title}</h3>
            <p class="movie-year">${movie.Year} | ${movie.Type || 'Movie'}</p>
            ${rating ? `<p style="color: #667eea; font-weight: bold; margin-bottom: 10px;">⭐ ${rating}</p>` : ''}
            <div class="movie-actions">
                <button class="btn btn-details" onclick="showMovieDetails('${movie.imdbID}')">
                    Tafsilotlar
                </button>
                <button class="btn btn-favorite ${isFavorite ? 'active' : ''}" 
                        onclick="toggleFavorite('${movie.imdbID}')">
                    ${isFavorite ? '✓ Sevimli' : '+ Sevimli'}
                </button>
            </div>
        </div>
    `;

    return card;
}

// Rating olish
function getRating(movie) {
    if (movie.Ratings && movie.Ratings.length > 0) {
        // IMDb ratingni qaytarish
        const imdbRating = movie.Ratings.find(r => r.Source === 'Internet Movie Database');
        if (imdbRating) {
            return imdbRating.Value;
        }
        // Yoki birinchi ratingni qaytarish
        return movie.Ratings[0].Value;
    }
    return null;
}

// Kino tafsilotlarini ko'rsatish
async function showMovieDetails(imdbID) {
    showLoading();
    movieModal.classList.remove('hidden');

    try {
        const movie = await getMovieDetails(imdbID);
        displayMovieDetails(movie);
    } catch (err) {
        movieDetails.innerHTML = `<p style="color: red;">Xatolik: ${err.message}</p>`;
    } finally {
        hideLoading();
    }
}

// Kino tafsilotlarini ekranda ko'rsatish
function displayMovieDetails(movie) {
    const poster = movie.Poster && movie.Poster !== 'N/A' 
        ? movie.Poster 
        : 'https://via.placeholder.com/300x450?text=Poster+Yo\'q';

    // Ratinglarni formatlash
    let ratingsHTML = '';
    if (movie.Ratings && movie.Ratings.length > 0) {
        ratingsHTML = '<div class="details-rating">';
        movie.Ratings.forEach(rating => {
            ratingsHTML += `
                <div class="rating-item">
                    <span class="rating-source">${rating.Source}:</span>
                    <span class="rating-value">${rating.Value}</span>
                </div>
            `;
        });
        ratingsHTML += '</div>';
    }

    // Meta ma'lumotlar
    const metaInfo = [
        { label: 'Janr', value: movie.Genre },
        { label: 'Rejissor', value: movie.Director },
        { label: 'Aktyorlar', value: movie.Actors },
        { label: 'Mamlakat', value: movie.Country },
        { label: 'Til', value: movie.Language },
        { label: 'Davomiyligi', value: movie.Runtime },
        { label: 'Chiqarilgan sana', value: movie.Released },
        { label: 'Byudjet', value: movie.BoxOffice || 'N/A' }
    ].filter(item => item.value && item.value !== 'N/A');

    let metaHTML = '<div class="details-meta-info">';
    metaInfo.forEach(item => {
        metaHTML += `
            <div class="meta-item">
                <div class="meta-label">${item.label}</div>
                <div class="meta-value">${item.value}</div>
            </div>
        `;
    });
    metaHTML += '</div>';

    const isFavorite = isInFavorites(movie.imdbID);

    movieDetails.innerHTML = `
        <div class="details-header">
            <div class="details-poster">
                <img src="${poster}" alt="${movie.Title}" 
                     onerror="this.src='https://via.placeholder.com/300x450?text=Poster+Yo\'q'">
            </div>
            <div class="details-info">
                <h2 class="details-title">${movie.Title}</h2>
                <p class="details-meta">${movie.Year} | ${movie.Rated || 'N/A'} | ${movie.Runtime || 'N/A'}</p>
                ${ratingsHTML}
                <div style="margin-top: 20px;">
                    <button class="btn btn-favorite ${isFavorite ? 'active' : ''}" 
                            onclick="toggleFavorite('${movie.imdbID}'); showMovieDetails('${movie.imdbID}')">
                        ${isFavorite ? '✓ Sevimlilardan o\'chirish' : '+ Sevimlilarga qo\'shish'}
                    </button>
                </div>
            </div>
        </div>
        <div class="details-plot">
            <h3 style="margin-bottom: 10px; color: #667eea;">Sujet</h3>
            <p>${movie.Plot || 'Sujet mavjud emas.'}</p>
        </div>
        ${metaHTML}
    `;
}

// Sevimlilarga qo'shish/olib tashlashB
function toggleFavorite(imdbID) {
    let favorites = getFavorites();
    
    const index = favorites.indexOf(imdbID);
    if (index > -1) {
        // Olib tashlash
        favorites.splice(index, 1);
    } else {
        // Qo'shish
        favorites.push(imdbID);
    }

    // LocalStorage ga saqlash
    localStorage.setItem('movieFavorites', JSON.stringify(favorites));

    // Agar sevimlilar tabida bo'lsa, yangilash
    if (currentTab === 'favorites') {
        displayFavorites();
    } else {
        // Qidiruv natijalarini yangilash
        const query = searchInput.value.trim();
        if (query) {
            handleSearch();
        }
    }
}

// Sevimlilarda borligini tekshirish
function isInFavorites(imdbID) {
    const favorites = getFavorites();
    return favorites.includes(imdbID);
}

// LocalStorage dan sevimlilarni olish
function getFavorites() {
    const stored = localStorage.getItem('movieFavorites');
    return stored ? JSON.parse(stored) : [];
}

// Sevimli kinolarni yuklash
async function loadFavorites() {
    if (currentTab === 'favorites') {
        displayFavorites();
    }
}

// Sevimli kinolarni ko'rsatish
async function displayFavorites() {
    const favorites = getFavorites();
    favoritesSection.innerHTML = '';

    if (favorites.length === 0) {
        favoritesSection.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: white;  border-radius: 15px;">
                <h2>Hozircha sevimli kino yo'q</h2>
                <p>Kinolarni qidiring va sevimlilarga qo'shing!</p>
            </div>
        `;
        return;
    }

    showLoading();

    try {
        const movies = [];
        for (const imdbID of favorites) {
            try {
                const movie = await getMovieDetails(imdbID);
                movies.push(movie);
            } catch (err) {
                console.error('Kino ma\'lumotlarini olishda xatolik:', err);
            }
        }

        displayMovies(movies, favoritesSection);
    } catch (err) {
        showError('Sevimli kinolarni yuklashda xatolik: ' + err.message);
    } finally {
        hideLoading();
    }
}

// Loading ko'rsatish
function showLoading() {
    loading.classList.remove('hidden');
}

// Loading yashirish
function hideLoading() {
    loading.classList.add('hidden');
}

// Xato xabarini ko'rsatish
function showError(message) {
    error.textContent = message;
    error.classList.remove('hidden');
}

// Xato xabarini yashirish
function hideError() {
    error.classList.add('hidden');
}

// Mashhur kinolarni yuklash va ko'rsatish
async function loadPopularMovies() {
    // Mashhur kino nomlari ro'yxati (turli xil janrlar)
    const popularMovieQueries = [
        'avengers',
        'batman',
        'spider',
        'inception',
        'matrix',
        'titanic',
        'avatar',
        'iron man',
        'harry potter',
        'lord of the rings'
    ];

    // Loading ko'rsatish
    showLoading();
    hideError();
    searchResults.innerHTML = '';

    try {
        // Har bir so'rovdan bir nechta kino olish
        const allMovies = [];
        const moviesPerQuery = 1; // Har bir so'rovdan 1 ta kino (jami 10 ta)

        for (const query of popularMovieQueries.slice(0, 10)) {
            try {
                const movies = await searchMovies(query);
                if (movies && movies.length > 0) {
                    // Har bir so'rovdan birinchi kinoni olish
                    allMovies.push(movies[0]);
                }
            } catch (err) {
                console.error(`"${query}" qidiruvida xatolik:`, err);
            }
        }

        if (allMovies.length > 0) {
            displayMovies(allMovies, searchResults);
        } else {
            // Agar mashhur kinolar topilmasa, "movie" so'zi bilan qidirish
            try {
                const movies = await searchMovies('movie');
                if (movies && movies.length > 0) {
                    displayMovies(movies.slice(0, 10), searchResults);
                } else {
                    searchResults.innerHTML = `
                        <div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: white; background: white; border-radius: 15px;">
                            <h2>Kinolar yuklanmoqda...</h2>
                            <p>Iltimos, kuting yoki kino nomini kiriting va qidiring.</p>
                        </div>
                    `;
                }
            } catch (err) {
                searchResults.innerHTML = `
                    <div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: white; background: white; border-radius: 15px;">
                        <h2>Kinolar yuklanmoqda...</h2>
                        <p>Iltimos, kino nomini kiriting va qidiring.</p>
                    </div>
                `;
            }
        }
    } catch (err) {
        console.error('Mashhur kinolarni yuklashda xatolik:', err);
        searchResults.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: white; background: white; border-radius: 15px;">
                <h2>Kinolar yuklanmoqda...</h2>
                <p>Iltimos, kino nomini kiriting va qidiring.</p>
            </div>
        `;
    } finally {
        hideLoading();
    }
}