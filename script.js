(() => {
  'use strict';

  const TICKET_PRICE = 150;
  const KEYS = {
    DRAFT: 'cv_draft_booking_v1',
    BOOKINGS: 'cv_bookings_v1',
    BOOKED_SEATS: 'cv_booked_seats_v1',
    CUSTOM_MOVIES: 'cv_custom_movies_v1',
    DEMO_USERS: 'cv_demo_users_v1',
    SESSION_USER: 'cv_session_user_v1',
    REMEMBER_EMAIL: 'cv_remember_email_v1'
  };

  function demoToken(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i += 1) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return `demo_${(h >>> 0).toString(16)}`;
  }

  const DEFAULT_MOVIES = [
    {
      id: 'toxic-2026',
      title: 'Toxic (2026)',
      rating: '8.9',
      genre: 'Action, Thriller',
      category: 'Action',
      language: 'Hindi',
      year: '2026',
      releaseDate: '19 Mar 2026',
      duration: '2h 38m',
      section: 'featured',
      poster: 'assets/images/toxic-2026.svg',
      description: 'A stylish, high-octane 2026 action thriller set in a neon-lit coastal underworld.',
      cast: ['Yash', 'Kiara Advani', 'Nayanthara', 'Huma Qureshi'],
      trailerNote: 'Official 2026 IMAX Teaser • Neon Underworld Preview'
    },
    {
      id: 'ramayana-2026',
      title: 'Ramayana: Part One (2026)',
      rating: '9.3',
      genre: 'Drama',
      category: 'Drama',
      language: 'Hindi',
      year: '2026',
      releaseDate: '23 Oct 2026',
      duration: '2h 55m',
      section: 'featured',
      poster: 'assets/images/ramayana-2026.svg',
      description: 'A grand 2026 cinematic retelling of the timeless epic with breathtaking visuals.',
      cast: ['Ranbir Kapoor', 'Sai Pallavi', 'Yash', 'Sunny Deol'],
      trailerNote: 'Epic First Look • Dolby Atmos Theatrical Glimpse'
    },
    {
      id: 'odyssey-2026',
      title: 'The Odyssey (2026)',
      rating: '9.0',
      genre: 'Drama, Action',
      category: 'Drama',
      language: 'English',
      year: '2026',
      releaseDate: '17 Jul 2026',
      duration: '2h 48m',
      section: 'featured',
      poster: 'assets/images/odyssey-2026.svg',
      description: 'An epic 2026 mythological voyage across treacherous seas in search of home.',
      cast: ['Matt Damon', 'Tom Holland', 'Anne Hathaway', 'Zendaya'],
      trailerNote: 'IMAX 70mm Voyage Trailer • Official Preview'
    },
    {
      id: 'doomsday-2026',
      title: 'Avengers: Doomsday (2026)',
      rating: '9.1',
      genre: 'Action, Thriller',
      category: 'Action',
      language: 'English',
      year: '2026',
      releaseDate: '01 May 2026',
      duration: '2h 52m',
      section: 'trending',
      poster: 'assets/images/doomsday-2026.svg',
      description: 'Earth’s mightiest heroes unite in 2026 against a multiversal threat.',
      cast: ['Robert Downey Jr.', 'Pedro Pascal', 'Anthony Mackie', 'Florence Pugh'],
      trailerNote: 'Multiverse Threat Teaser • Official 2026 Trailer'
    },
    {
      id: 'love-war-2026',
      title: 'Love & War (2026)',
      rating: '8.5',
      genre: 'Romance, Drama',
      category: 'Romance',
      language: 'Hindi',
      year: '2026',
      releaseDate: '14 Aug 2026',
      duration: '2h 32m',
      section: 'trending',
      poster: 'assets/images/love-war-2026.svg',
      description: 'An intense 2026 romantic drama where passion and duty collide.',
      cast: ['Ranbir Kapoor', 'Alia Bhatt', 'Vicky Kaushal'],
      trailerNote: 'Musical Romance Teaser • Cinema Preview'
    },
    {
      id: 'alpha-2026',
      title: 'Alpha (2026)',
      rating: '8.4',
      genre: 'Action, Thriller',
      category: 'Thriller',
      language: 'Hindi',
      year: '2026',
      releaseDate: '25 Dec 2026',
      duration: '2h 24m',
      section: 'trending',
      poster: 'assets/images/alpha-2026.svg',
      description: 'Elite intelligence operatives race against time in this 2026 espionage thriller.',
      cast: ['Alia Bhatt', 'Sharvari', 'Bobby Deol', 'Anil Kapoor'],
      trailerNote: 'Spy Universe Action Preview • 2026'
    },
    {
      id: 'project-hail-2026',
      title: 'Project Hail Mary (2026)',
      rating: '8.8',
      genre: 'Drama, Thriller',
      category: 'Drama',
      language: 'English',
      year: '2026',
      releaseDate: '20 Mar 2026',
      duration: '2h 30m',
      section: 'trending',
      poster: 'assets/images/project-hail-2026.svg',
      description: 'A lone astronaut awakens light-years from Earth on a desperate 2026 mission to save humanity.',
      cast: ['Ryan Gosling', 'Sandra Huller', 'Milana Vayntrub'],
      trailerNote: 'Deep Space Mission Trailer • IMAX'
    },
    {
      id: 'border2-2026',
      title: 'Border 2 (2026)',
      rating: '8.7',
      genre: 'Action, Drama',
      category: 'Action',
      language: 'Hindi',
      year: '2026',
      releaseDate: '23 Jan 2026',
      duration: '2h 45m',
      section: 'featured',
      poster: 'assets/images/border2-2026.svg',
      description: 'A gripping 2026 war drama honoring courage, brotherhood, and sacrifice.',
      cast: ['Sunny Deol', 'Varun Dhawan', 'Diljit Dosanjh', 'Ahan Shetty'],
      trailerNote: 'Republic Day Special Theatrical Trailer'
    },
    {
      id: 'king-2026',
      title: 'King (2026)',
      rating: '8.9',
      genre: 'Action, Thriller',
      category: 'Thriller',
      language: 'Hindi',
      year: '2026',
      releaseDate: '02 Oct 2026',
      duration: '2h 35m',
      section: 'upcoming',
      poster: 'assets/images/king-2026.svg',
      description: 'A ruthless mentor and his protégé navigate high-stakes international crime in 2026.',
      cast: ['Shah Rukh Khan', 'Suhana Khan', 'Abhishek Bachchan'],
      trailerNote: 'Announcement Teaser • 2026'
    },
    {
      id: 'bhoot-2026',
      title: 'Bhoot Bangla (2026)',
      rating: '8.1',
      genre: 'Comedy',
      category: 'Comedy',
      language: 'Hindi',
      year: '2026',
      releaseDate: '15 May 2026',
      duration: '2h 15m',
      section: 'upcoming',
      poster: 'assets/images/bhoot-2026.svg',
      description: 'A hilarious 2026 horror-comedy where a haunted mansion turns into total chaos.',
      cast: ['Akshay Kumar', 'Tabu', 'Paresh Rawal', 'Rajpal Yadav'],
      trailerNote: 'Comedy Chaos Teaser • 2026'
    },
    {
      id: 'spider-2026',
      title: 'Brand New Day (2026)',
      rating: '8.8',
      genre: 'Action',
      category: 'Action',
      language: 'English',
      year: '2026',
      releaseDate: '31 Jul 2026',
      duration: '2h 28m',
      section: 'upcoming',
      poster: 'assets/images/spider-2026.svg',
      description: 'A fresh 2026 chapter of street-level heroism, new alliances, and formidable foes.',
      cast: ['Tom Holland', 'Zendaya', 'Sadie Sink'],
      trailerNote: 'Summer Blockbuster Teaser • 2026'
    },
    {
      id: 'dhadak2-2026',
      title: 'Dhadak 2 (2026)',
      rating: '8.2',
      genre: 'Romance, Drama',
      category: 'Romance',
      language: 'Hindi',
      year: '2026',
      releaseDate: '12 Jun 2026',
      duration: '2h 18m',
      section: 'upcoming',
      poster: 'assets/images/dhadak2-2026.svg',
      description: 'Two young hearts fight against social barriers in this poignant 2026 romantic drama.',
      cast: ['Siddhant Chaturvedi', 'Triptii Dimri'],
      trailerNote: 'Romantic Melody Preview • 2026'
    }
  ];

  const CINEMAS = [
    { id: 'pvr-cinemas', name: 'PVR Cinemas', location: 'Phoenix Marketcity, Lower Parel' },
    { id: 'inox-cinema', name: 'INOX Cinema', location: 'Nariman Point, Marine Drive' },
    { id: 'cinepolis', name: 'Cinepolis', location: 'Viviana Mall, Thane West' },
    { id: 'cineverse-mall', name: 'CineVerse Mall Multiplex', location: 'MG Road, Central Plaza' },
    { id: 'royal-cinema', name: 'Royal Cinema', location: 'Heritage Square, Downtown' },
    { id: 'galaxy-multiplex', name: 'Galaxy Multiplex', location: 'Tech Park Avenue' }
  ];

  const SHOWTIMES = ['10:00 AM', '01:00 PM', '04:00 PM', '07:00 PM', '10:00 PM'];
  const ROWS = ['A', 'B', 'C', 'D', 'E'];
  const COLS = [1, 2, 3, 4, 5, 6, 7, 8];

  // ==================== STORAGE & AUTH HELPERS ====================
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function getDemoUsers() {
    const users = loadJSON(KEYS.DEMO_USERS, []);
    const hasDefault = users.some((u) => u.email === 'demo@cineverse.com');
    if (!hasDefault) {
      users.unshift({
        name: 'Demo Student',
        email: 'demo@cineverse.com',
        mobile: '9876543210',
        gender: 'Prefer not to say',
        dob: '2003-05-15',
        token: demoToken('demo1234')
      });
      saveJSON(KEYS.DEMO_USERS, users);
    }
    return users;
  }

  function getSessionUser() {
    try {
      const raw = sessionStorage.getItem(KEYS.SESSION_USER);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function setSessionUser(user) {
    sessionStorage.setItem(KEYS.SESSION_USER, JSON.stringify(user));
  }

  function clearSessionUser() {
    sessionStorage.removeItem(KEYS.SESSION_USER);
  }

  function getAllMovies() {
    const custom = loadJSON(KEYS.CUSTOM_MOVIES, []);
    return [...DEFAULT_MOVIES, ...custom];
  }

  function getBookings() {
    return loadJSON(KEYS.BOOKINGS, []);
  }

  function getBookedSeatsMap() {
    return loadJSON(KEYS.BOOKED_SEATS, {});
  }

  function getDraft() {
    return loadJSON(KEYS.DRAFT, null);
  }

  function saveDraft(draft) {
    saveJSON(KEYS.DRAFT, draft);
  }

  function getSlotKey(movieId, cinemaId, dateStr, showtime) {
    return `${movieId}__${cinemaId}__${dateStr}__${showtime}`;
  }

  function getSeededBookedSeats(slotKey) {
    const all = [];
    ROWS.forEach((r) => COLS.forEach((c) => all.push(`${r}${c}`)));
    let hash = 0;
    for (let i = 0; i < slotKey.length; i += 1) {
      hash = (hash * 31 + slotKey.charCodeAt(i)) % 100000;
    }
    const count = 6 + (hash % 6);
    const set = new Set();
    for (let i = 0; i < count; i += 1) {
      set.add(all[(hash + i * 7) % all.length]);
    }
    return Array.from(set);
  }

  function getBookedSeatsForSlot(movieId, cinemaId, dateStr, showtime) {
    const slotKey = getSlotKey(movieId, cinemaId, dateStr, showtime);
    const map = getBookedSeatsMap();
    const userBooked = map[slotKey] || [];
    const seeded = getSeededBookedSeats(slotKey);
    return new Set([...seeded, ...userBooked]);
  }

  function formatDateISO(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function getWeekdayName(dateStr) {
    if (!dateStr) return '';
    const [y, m, d] = dateStr.split('-').map(Number);
    return new Date(y, m - 1, d).toLocaleDateString('en-US', { weekday: 'long' });
  }

  function formatPrettyDate(dateStr) {
    if (!dateStr) return '';
    const [y, m, d] = dateStr.split('-').map(Number);
    return new Date(y, m - 1, d).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  function getQueryParam(name) {
    return new URLSearchParams(window.location.search).get(name);
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  // ==================== SHARED NAVBAR ====================
  function initNavbar() {
    const badge = document.getElementById('navBookingBadge');
    if (badge) {
      badge.textContent = String(getBookings().length);
    }

    const authActionEl = document.getElementById('navAuthAction');
    const sessionUser = getSessionUser();
    if (authActionEl) {
      if (sessionUser) {
        authActionEl.textContent = 'Logout';
        authActionEl.href = '#logout';
        authActionEl.classList.add('btn', 'btn-danger', 'btn-sm');
        authActionEl.addEventListener('click', (e) => {
          e.preventDefault();
          clearSessionUser();
          window.location.href = 'login.html';
        });
      } else {
        authActionEl.textContent = 'Login';
        authActionEl.href = 'login.html';
        authActionEl.classList.add('btn', 'btn-secondary', 'btn-sm');
      }
    }

    const toggle = document.getElementById('navToggleBtn');
    const links = document.getElementById('navLinks');
    if (toggle && links) {
      toggle.addEventListener('click', () => {
        links.classList.toggle('open');
      });
    }
  }

  // ==================== MOVIE CARD TEMPLATE ====================
  function createMovieCardHTML(m) {
    return `
      <article class="movie-card">
        <div class="poster-wrap">
          <img src="${m.poster}" alt="${m.title} Poster" loading="lazy" />
          <div class="poster-badges">
            <span class="rating-badge">★ ${m.rating}/10</span>
            <span class="lang-badge">${m.language}</span>
          </div>
        </div>
        <div class="movie-body">
          <h3 class="movie-title">${m.title}</h3>
          <p class="movie-meta">${m.genre} • ${m.duration}</p>
          <p style="font-size:0.78rem; color:var(--text-muted);">Release: ${m.releaseDate || m.year}</p>
          <p class="movie-desc">${m.description}</p>
          <div class="movie-actions">
            <a href="movie-details.html?movieId=${encodeURIComponent(m.id)}" class="btn btn-secondary btn-sm">View Details</a>
            <button type="button" class="btn btn-primary btn-sm book-now-btn" data-movie-id="${m.id}">Book Tickets</button>
          </div>
        </div>
      </article>
    `;
  }

  function startBookingForMovie(movieId) {
    const movie = getAllMovies().find((m) => m.id === movieId);
    if (!movie) return;
    const todayStr = formatDateISO(new Date());
    saveDraft({
      movieId: movie.id,
      cinemaId: CINEMAS[0].id,
      dateStr: todayStr,
      weekday: getWeekdayName(todayStr),
      showtime: SHOWTIMES[0],
      seats: []
    });
    window.location.href = `booking.html?movieId=${encodeURIComponent(movie.id)}`;
  }

  function attachBookButtonDelegation(container) {
    if (!container) return;
    container.addEventListener('click', (e) => {
      const btn = e.target.closest('.book-now-btn');
      if (!btn) return;
      startBookingForMovie(btn.dataset.movieId);
    });
  }

  // ==================== HOME PAGE ====================
  function initHomePage() {
    const movies = getAllMovies();
    const spotlight = document.getElementById('heroSpotlight');
    if (spotlight && movies.length > 0) {
      const m = movies[0];
      spotlight.innerHTML = `
        <img src="${m.poster}" alt="${m.title} Poster" />
        <div>
          <span class="rating-badge">★ ${m.rating}/10 • ${m.language}</span>
          <h3 style="margin: 10px 0 6px;">${m.title}</h3>
          <p style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 12px;">${m.description}</p>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <a href="movie-details.html?movieId=${encodeURIComponent(m.id)}" class="btn btn-ghost btn-sm">Details</a>
            <a href="booking.html?movieId=${encodeURIComponent(m.id)}" class="btn btn-primary btn-sm">Book Tickets</a>
          </div>
        </div>
      `;
    }

    const featuredGrid = document.getElementById('featuredMoviesGrid');
    const trendingGrid = document.getElementById('trendingMoviesGrid');
    const upcomingGrid = document.getElementById('upcomingMoviesGrid');

    if (featuredGrid) {
      featuredGrid.innerHTML = movies.filter((m) => m.section === 'featured').map(createMovieCardHTML).join('');
      attachBookButtonDelegation(featuredGrid);
    }
    if (trendingGrid) {
      trendingGrid.innerHTML = movies.filter((m) => m.section === 'trending').map(createMovieCardHTML).join('');
      attachBookButtonDelegation(trendingGrid);
    }
    if (upcomingGrid) {
      upcomingGrid.innerHTML = movies.filter((m) => m.section === 'upcoming').map(createMovieCardHTML).join('');
      attachBookButtonDelegation(upcomingGrid);
    }

    const homeSearch = document.getElementById('homeSearchForm');
    if (homeSearch) {
      homeSearch.addEventListener('submit', (e) => {
        e.preventDefault();
        const q = document.getElementById('movieSearchInput').value.trim();
        window.location.href = `movies.html${q ? `?search=${encodeURIComponent(q)}` : ''}`;
      });
    }
  }

  // ==================== MOVIES LISTING PAGE ====================
  function initMoviesPage() {
    const grid = document.getElementById('allMoviesGrid');
    const searchInput = document.getElementById('movieSearchInput');
    const filterContainer = document.getElementById('movieFilterPills');
    const emptyEl = document.getElementById('noMoviesMessage');

    let activeFilter = getQueryParam('category') || 'All';
    let query = getQueryParam('search') || '';
    if (searchInput && query) searchInput.value = query;

    if (filterContainer) {
      filterContainer.querySelectorAll('.pill').forEach((p) => {
        p.classList.toggle('active', p.dataset.filter.toLowerCase() === activeFilter.toLowerCase());
      });
    }

    function draw() {
      const movies = getAllMovies();
      const filtered = movies.filter((m) => {
        const f = activeFilter.toLowerCase();
        const matchFilter =
          f === 'all' ||
          m.genre.toLowerCase().includes(f) ||
          m.language.toLowerCase() === f ||
          (m.category && m.category.toLowerCase() === f);

        const q = query.trim().toLowerCase();
        const matchSearch =
          !q ||
          m.title.toLowerCase().includes(q) ||
          m.genre.toLowerCase().includes(q) ||
          m.language.toLowerCase().includes(q) ||
          m.description.toLowerCase().includes(q);

        return matchFilter && matchSearch;
      });

      if (emptyEl) emptyEl.classList.toggle('hidden', filtered.length > 0);
      grid.innerHTML = filtered.map(createMovieCardHTML).join('');
    }

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        query = e.target.value;
        draw();
      });
    }

    if (filterContainer) {
      filterContainer.addEventListener('click', (e) => {
        const pill = e.target.closest('.pill');
        if (!pill) return;
        activeFilter = pill.dataset.filter;
        filterContainer.querySelectorAll('.pill').forEach((p) => p.classList.remove('active'));
        pill.classList.add('active');
        draw();
      });
    }

    attachBookButtonDelegation(grid);
    draw();
  }

  // ==================== MOVIE DETAILS PAGE ====================
  function initMovieDetailsPage() {
    const movies = getAllMovies();
    const movieId = getQueryParam('movieId');
    const movie = movies.find((m) => m.id === movieId) || movies[0];

    document.getElementById('detailsPoster').src = movie.poster;
    document.getElementById('detailsPoster').alt = `${movie.title} Poster`;
    document.getElementById('detailsTitle').textContent = movie.title;
    document.getElementById('detailsDesc').textContent = movie.description;
    document.getElementById('detailsRating').textContent = `★ ${movie.rating}/10`;
    document.getElementById('detailsLanguage').textContent = movie.language;
    document.getElementById('detailsGenre').textContent = movie.genre;
    document.getElementById('detailsDuration').textContent = movie.duration;
    document.getElementById('detailsRelease').textContent = movie.releaseDate || movie.year;

    const castGrid = document.getElementById('detailsCastGrid');
    const castList = movie.cast && movie.cast.length ? movie.cast : ['Lead Cast TBA'];
    castGrid.innerHTML = castList
      .map(
        (actor, idx) => `
      <div class="cast-card">
        <strong style="display:block;">${actor}</strong>
        <span style="font-size:0.8rem; color:var(--text-secondary);">${idx === 0 ? 'Lead Role' : 'Starring'}</span>
      </div>
    `
      )
      .join('');

    const trailerNoteEl = document.getElementById('detailsTrailerNote');
    if (trailerNoteEl) {
      trailerNoteEl.textContent = movie.trailerNote || `${movie.title} — Official 2026 Theatrical Preview`;
    }

    document.getElementById('playDemoTrailerBtn').addEventListener('click', () => {
      document.getElementById('trailerPreviewStatus').classList.remove('hidden');
    });

    document.getElementById('detailsBookBtn').addEventListener('click', () => {
      startBookingForMovie(movie.id);
    });
  }

  // ==================== LOGIN PAGE ====================
  function initLoginPage() {
    const form = document.getElementById('loginForm');
    const emailInput = document.getElementById('loginEmail');
    const pwInput = document.getElementById('loginPassword');
    const rememberBox = document.getElementById('rememberMeCheckbox');
    const togglePwBtn = document.getElementById('toggleLoginPw');
    const errorEl = document.getElementById('loginError');
    const forgotLink = document.getElementById('forgotPasswordLink');
    const forgotBox = document.getElementById('forgotPasswordNotice');

    const remembered = localStorage.getItem(KEYS.REMEMBER_EMAIL);
    if (remembered && emailInput) {
      emailInput.value = remembered;
      if (rememberBox) rememberBox.checked = true;
    }

    togglePwBtn.addEventListener('click', () => {
      const isHidden = pwInput.type === 'password';
      pwInput.type = isHidden ? 'text' : 'password';
      togglePwBtn.textContent = isHidden ? 'Hide' : 'Show';
    });

    forgotLink.addEventListener('click', (e) => {
      e.preventDefault();
      forgotBox.classList.toggle('hidden');
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      errorEl.classList.add('hidden');

      const email = emailInput.value.trim().toLowerCase();
      const pw = pwInput.value;

      if (!email || !pw) {
        errorEl.textContent = 'Please enter both email and password.';
        errorEl.classList.remove('hidden');
        return;
      }

      if (!isValidEmail(email)) {
        errorEl.textContent = 'Please enter a valid email address.';
        errorEl.classList.remove('hidden');
        return;
      }

      const users = getDemoUsers();
      const matched = users.find((u) => u.email === email && u.token === demoToken(pw));
      if (!matched) {
        errorEl.textContent = 'Invalid email or password. Try demo@cineverse.com / demo1234 or create a new account.';
        errorEl.classList.remove('hidden');
        return;
      }

      if (rememberBox && rememberBox.checked) {
        localStorage.setItem(KEYS.REMEMBER_EMAIL, email);
      } else {
        localStorage.removeItem(KEYS.REMEMBER_EMAIL);
      }

      setSessionUser({
        name: matched.name,
        email: matched.email,
        mobile: matched.mobile,
        gender: matched.gender,
        dob: matched.dob
      });

      window.location.href = 'index.html';
    });
  }

  // ==================== SIGNUP PAGE ====================
  function initSignupPage() {
    const form = document.getElementById('signupForm');
    const errorEl = document.getElementById('signupError');
    const successEl = document.getElementById('signupSuccess');
    const pwInput = document.getElementById('signupPassword');
    const confirmInput = document.getElementById('signupConfirmPassword');
    const toggleBtn = document.getElementById('toggleSignupPw');

    toggleBtn.addEventListener('click', () => {
      const isHidden = pwInput.type === 'password';
      pwInput.type = isHidden ? 'text' : 'password';
      confirmInput.type = isHidden ? 'text' : 'password';
      toggleBtn.textContent = isHidden ? 'Hide' : 'Show';
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      errorEl.classList.add('hidden');
      successEl.classList.add('hidden');

      const name = document.getElementById('signupName').value.trim();
      const email = document.getElementById('signupEmail').value.trim().toLowerCase();
      const mobile = document.getElementById('signupMobile').value.trim();
      const pw = pwInput.value;
      const confirmPw = confirmInput.value;
      const gender = document.getElementById('signupGender').value;
      const dob = document.getElementById('signupDob').value;
      const agreed = document.getElementById('termsCheckbox').checked;

      if (!name || !email || !mobile || !pw || !confirmPw) {
        errorEl.textContent = 'Please fill in all required fields.';
        errorEl.classList.remove('hidden');
        return;
      }

      if (!isValidEmail(email)) {
        errorEl.textContent = 'Please enter a valid email address.';
        errorEl.classList.remove('hidden');
        return;
      }

      if (!/^\d{10}$/.test(mobile)) {
        errorEl.textContent = 'Please enter a valid 10-digit mobile number.';
        errorEl.classList.remove('hidden');
        return;
      }

      if (pw.length < 6) {
        errorEl.textContent = 'Password must be at least 6 characters long.';
        errorEl.classList.remove('hidden');
        return;
      }

      if (pw !== confirmPw) {
        errorEl.textContent = 'Password and Confirm Password do not match.';
        errorEl.classList.remove('hidden');
        return;
      }

      if (!agreed) {
        errorEl.textContent = 'Please agree to the Terms and Conditions.';
        errorEl.classList.remove('hidden');
        return;
      }

      const users = getDemoUsers();
      if (users.some((u) => u.email === email)) {
        errorEl.textContent = 'An account with this email already exists. Please log in.';
        errorEl.classList.remove('hidden');
        return;
      }

      users.push({
        name,
        email,
        mobile,
        gender: gender || 'Not specified',
        dob: dob || 'Not specified',
        token: demoToken(pw)
      });
      saveJSON(KEYS.DEMO_USERS, users);

      successEl.classList.remove('hidden');
      setTimeout(() => {
        window.location.href = 'login.html';
      }, 1300);
    });
  }

  // ==================== PROFILE PAGE ====================
  function initProfilePage() {
    const user = getSessionUser();
    const guestBox = document.getElementById('profileGuestState');
    const contentBox = document.getElementById('profileContent');

    if (!user) {
      guestBox.classList.remove('hidden');
      contentBox.classList.add('hidden');
      return;
    }

    guestBox.classList.add('hidden');
    contentBox.classList.remove('hidden');
    document.getElementById('pName').textContent = user.name;
    document.getElementById('pEmail').textContent = user.email;
    document.getElementById('pMobile').textContent = user.mobile || '—';
    document.getElementById('pGender').textContent = user.gender || 'Not specified';
    document.getElementById('pDob').textContent = user.dob || 'Not specified';
    document.getElementById('pBookingCount').textContent = String(getBookings().length);

    document.getElementById('profileLogoutBtn').addEventListener('click', () => {
      clearSessionUser();
      window.location.href = 'login.html';
    });
  }

  // ==================== BOOKING PAGE ====================
  function initBookingPage() {
    const movies = getAllMovies();
    const paramMovieId = getQueryParam('movieId');
    const draft = getDraft() || {};
    const movie =
      movies.find((m) => m.id === paramMovieId) ||
      movies.find((m) => m.id === draft.movieId) ||
      movies[0];

    const today = new Date();
    const maxDate = new Date();
    maxDate.setDate(today.getDate() + 30);
    const minStr = formatDateISO(today);
    const maxStr = formatDateISO(maxDate);

    let selectedCinemaId = draft.cinemaId || CINEMAS[0].id;
    let selectedDate =
      draft.dateStr && draft.dateStr >= minStr && draft.dateStr <= maxStr ? draft.dateStr : minStr;
    let selectedShowtime = draft.showtime || SHOWTIMES[0];

    const bannerEl = document.getElementById('bookingMovieBanner');
    if (bannerEl) {
      bannerEl.innerHTML = `
        <img src="${movie.poster}" alt="${movie.title}" />
        <div>
          <span class="rating-badge">★ ${movie.rating}/10 • ${movie.language}</span>
          <h2 style="margin: 8px 0 4px;">${movie.title}</h2>
          <p style="color: var(--text-secondary); font-size: 0.9rem;">${movie.genre} • ${movie.duration}</p>
          <p style="color: var(--text-secondary); font-size: 0.88rem; margin-top: 6px;">${movie.description}</p>
        </div>
      `;
    }

    const cinemaGrid = document.getElementById('cinemaSelectionGrid');
    const dateInput = document.getElementById('movieDateInput');
    const weekdayDisplay = document.getElementById('weekdayDisplay');
    const showtimeGrid = document.getElementById('showtimeSelectionGrid');
    const bookingInfoPreview = document.getElementById('bookingInfoPreview');
    const errorEl = document.getElementById('bookingPageError');

    if (dateInput) {
      dateInput.min = minStr;
      dateInput.max = maxStr;
      dateInput.value = selectedDate;
    }

    function renderCinemas() {
      cinemaGrid.innerHTML = CINEMAS.map(
        (c) => `
        <button type="button" class="cinema-card ${selectedCinemaId === c.id ? 'selected' : ''}" data-cinema-id="${c.id}">
          <div style="font-weight:700; margin-bottom:4px;">${c.name}</div>
          <div style="font-size:0.82rem; color:var(--text-secondary);">${c.location}</div>
        </button>
      `
      ).join('');
    }

    function renderShowtimes() {
      showtimeGrid.innerHTML = SHOWTIMES.map(
        (t) => `
        <button type="button" class="showtime-btn ${selectedShowtime === t ? 'selected' : ''}" data-time="${t}">
          ${t}
        </button>
      `
      ).join('');
    }

    function updatePreview() {
      const cinema = CINEMAS.find((c) => c.id === selectedCinemaId);
      const weekday = getWeekdayName(selectedDate);
      if (weekdayDisplay) weekdayDisplay.textContent = `${formatPrettyDate(selectedDate)} (${weekday})`;
      if (bookingInfoPreview) {
        bookingInfoPreview.innerHTML = `
          <div class="summary-row"><span class="label">Movie</span><span class="value">${movie.title}</span></div>
          <div class="summary-row"><span class="label">Cinema</span><span class="value">${cinema ? cinema.name : '—'}</span></div>
          <div class="summary-row"><span class="label">Date</span><span class="value">${formatPrettyDate(selectedDate)}</span></div>
          <div class="summary-row"><span class="label">Weekday</span><span class="value accent-pink">${weekday}</span></div>
          <div class="summary-row"><span class="label">Showtime</span><span class="value accent-cyan">${selectedShowtime}</span></div>
        `;
      }
    }

    cinemaGrid.addEventListener('click', (e) => {
      const card = e.target.closest('.cinema-card');
      if (!card) return;
      selectedCinemaId = card.dataset.cinemaId;
      renderCinemas();
      updatePreview();
    });

    dateInput.addEventListener('change', (e) => {
      const val = e.target.value;
      if (val < minStr || val > maxStr) {
        errorEl.textContent = 'Please select a date between today and 30 days ahead.';
        errorEl.classList.remove('hidden');
        dateInput.value = selectedDate;
        return;
      }
      errorEl.classList.add('hidden');
      selectedDate = val;
      updatePreview();
    });

    showtimeGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('.showtime-btn');
      if (!btn) return;
      selectedShowtime = btn.dataset.time;
      renderShowtimes();
      updatePreview();
    });

    document.getElementById('proceedToSeatsBtn').addEventListener('click', () => {
      if (!selectedCinemaId || !selectedDate || !selectedShowtime) {
        errorEl.textContent = 'Please select a cinema, valid date, and showtime.';
        errorEl.classList.remove('hidden');
        return;
      }
      saveDraft({
        movieId: movie.id,
        cinemaId: selectedCinemaId,
        dateStr: selectedDate,
        weekday: getWeekdayName(selectedDate),
        showtime: selectedShowtime,
        seats: []
      });
      window.location.href = 'seats.html';
    });

    renderCinemas();
    renderShowtimes();
    updatePreview();
  }

  // ==================== SEATS PAGE ====================
  function initSeatsPage() {
    const draft = getDraft();
    if (!draft || !draft.movieId || !draft.cinemaId || !draft.dateStr || !draft.showtime) {
      window.location.href = 'movies.html';
      return;
    }

    const movie = getAllMovies().find((m) => m.id === draft.movieId);
    const cinema = CINEMAS.find((c) => c.id === draft.cinemaId);
    if (!movie || !cinema) {
      window.location.href = 'movies.html';
      return;
    }

    let selectedSeats = Array.isArray(draft.seats) ? [...draft.seats] : [];
    const seatMapEl = document.getElementById('seatMapGrid');
    const summaryEl = document.getElementById('seatBookingSummary');
    const errorEl = document.getElementById('seatsPageError');
    const viewerNameInput = document.getElementById('viewerNameInput');
    const sessionUser = getSessionUser();
    if (viewerNameInput && sessionUser && !viewerNameInput.value) {
      viewerNameInput.value = sessionUser.name;
    }

    function renderSeats() {
      const bookedSet = getBookedSeatsForSlot(movie.id, cinema.id, draft.dateStr, draft.showtime);
      selectedSeats = selectedSeats.filter((s) => !bookedSet.has(s));

      seatMapEl.innerHTML = ROWS.map((row) => {
        const rowBtns = COLS.map((col) => {
          const seatId = `${row}${col}`;
          const isBooked = bookedSet.has(seatId);
          const isSelected = selectedSeats.includes(seatId);
          const cls = isBooked ? 'booked' : isSelected ? 'selected' : '';
          return `
            <button type="button" class="seat-btn ${cls}" data-seat-id="${seatId}" ${isBooked ? 'disabled' : ''}>${seatId}</button>
          `;
        }).join('');
        return `<div class="seat-row"><span class="row-label">${row}</span>${rowBtns}</div>`;
      }).join('');
    }

    function renderSummary() {
      const count = selectedSeats.length;
      const total = count * TICKET_PRICE;
      summaryEl.innerHTML = `
        <div class="summary-row"><span class="label">Movie</span><span class="value">${movie.title}</span></div>
        <div class="summary-row"><span class="label">Cinema</span><span class="value">${cinema.name}</span></div>
        <div class="summary-row"><span class="label">Date</span><span class="value">${formatPrettyDate(draft.dateStr)}</span></div>
        <div class="summary-row"><span class="label">Weekday</span><span class="value">${draft.weekday}</span></div>
        <div class="summary-row"><span class="label">Showtime</span><span class="value">${draft.showtime}</span></div>
        <div class="summary-row"><span class="label">Selected Seats</span><span class="value accent-cyan">${count ? selectedSeats.join(', ') : 'None'}</span></div>
        <div class="summary-row"><span class="label">Total Tickets</span><span class="value">${count}</span></div>
        <div class="summary-row summary-total"><span>Total Amount</span><span class="accent-pink">₹${total}</span></div>
      `;
    }

    seatMapEl.addEventListener('click', (e) => {
      const btn = e.target.closest('.seat-btn');
      if (!btn || btn.disabled) return;
      const seatId = btn.dataset.seatId;
      const idx = selectedSeats.indexOf(seatId);
      if (idx === -1) {
        selectedSeats.push(seatId);
        selectedSeats.sort();
      } else {
        selectedSeats.splice(idx, 1);
      }
      errorEl.classList.add('hidden');
      renderSeats();
      renderSummary();
    });

    document.getElementById('confirmSeatsBtn').addEventListener('click', () => {
      if (selectedSeats.length === 0) {
        errorEl.textContent = 'Please select at least 1 seat before continuing.';
        errorEl.classList.remove('hidden');
        return;
      }
      const viewerName = viewerNameInput ? viewerNameInput.value.trim() : '';
      if (!viewerName) {
        errorEl.textContent = 'Please enter your full name for the ticket.';
        errorEl.classList.remove('hidden');
        viewerNameInput.focus();
        return;
      }

      const bookedSet = getBookedSeatsForSlot(movie.id, cinema.id, draft.dateStr, draft.showtime);
      const conflict = selectedSeats.find((s) => bookedSet.has(s));
      if (conflict) {
        errorEl.textContent = `Seat ${conflict} is already booked. Please choose another seat.`;
        errorEl.classList.remove('hidden');
        renderSeats();
        renderSummary();
        return;
      }

      saveDraft({
        ...draft,
        seats: selectedSeats,
        viewerName,
        totalAmount: selectedSeats.length * TICKET_PRICE
      });
      window.location.href = 'payment.html';
    });

    renderSeats();
    renderSummary();
  }

  // ==================== PAYMENT PAGE ====================
  function initPaymentPage() {
    const draft = getDraft();
    if (!draft || !draft.seats || draft.seats.length === 0) {
      window.location.href = 'movies.html';
      return;
    }

    const movie = getAllMovies().find((m) => m.id === draft.movieId);
    const cinema = CINEMAS.find((c) => c.id === draft.cinemaId);
    if (!movie || !cinema) {
      window.location.href = 'movies.html';
      return;
    }

    const totalAmount = draft.seats.length * TICKET_PRICE;
    document.getElementById('paymentSummary').innerHTML = `
      <div class="summary-row"><span class="label">Movie</span><span class="value">${movie.title}</span></div>
      <div class="summary-row"><span class="label">Cinema</span><span class="value">${cinema.name}</span></div>
      <div class="summary-row"><span class="label">Date &amp; Day</span><span class="value">${formatPrettyDate(draft.dateStr)} (${draft.weekday})</span></div>
      <div class="summary-row"><span class="label">Showtime</span><span class="value">${draft.showtime}</span></div>
      <div class="summary-row"><span class="label">Seats</span><span class="value accent-cyan">${draft.seats.join(', ')}</span></div>
      <div class="summary-row summary-total"><span>Payable Amount</span><span class="accent-pink">₹${totalAmount}</span></div>
    `;

    let selectedMethod = 'UPI';
    const methodBtns = document.querySelectorAll('.payment-option');
    const upiFields = document.getElementById('upiFields');
    const cardFields = document.getElementById('cardFields');
    const cashFields = document.getElementById('cashFields');
    const errorEl = document.getElementById('paymentError');

    methodBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedMethod = btn.dataset.method;
        methodBtns.forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
        upiFields.classList.toggle('hidden', selectedMethod !== 'UPI');
        cardFields.classList.toggle('hidden', selectedMethod !== 'Card');
        cashFields.classList.toggle('hidden', selectedMethod !== 'Cash');
        errorEl.classList.add('hidden');
      });
    });

    document.getElementById('completePaymentBtn').addEventListener('click', () => {
      if (selectedMethod === 'UPI') {
        const upi = document.getElementById('upiIdInput').value.trim();
        if (!upi || !upi.includes('@')) {
          errorEl.textContent = 'Please enter a valid demo UPI ID (e.g., user@upi).';
          errorEl.classList.remove('hidden');
          return;
        }
      } else if (selectedMethod === 'Card') {
        const cardNum = document.getElementById('cardNumberInput').value.replace(/\s+/g, '');
        if (cardNum.length < 12) {
          errorEl.textContent = 'Please enter a 12-16 digit demo card number.';
          errorEl.classList.remove('hidden');
          return;
        }
      }

      const bookedSet = getBookedSeatsForSlot(movie.id, cinema.id, draft.dateStr, draft.showtime);
      const conflict = draft.seats.find((s) => bookedSet.has(s));
      if (conflict) {
        errorEl.textContent = `Seat ${conflict} was already booked. Please re-select seats.`;
        errorEl.classList.remove('hidden');
        return;
      }

      const bookingId = `CV-${String(Date.now()).slice(-4)}${Math.random().toString(36).substring(2, 5).toUpperCase()}`;
      const booking = {
        bookingId,
        viewerName: draft.viewerName || 'Guest',
        movieId: movie.id,
        movieTitle: movie.title,
        movieMeta: `${movie.genre} • ${movie.language} • ${movie.duration}`,
        cinemaId: cinema.id,
        cinemaName: cinema.name,
        cinemaLocation: cinema.location,
        dateStr: draft.dateStr,
        datePretty: formatPrettyDate(draft.dateStr),
        weekday: draft.weekday,
        showtime: draft.showtime,
        seats: [...draft.seats],
        ticketCount: draft.seats.length,
        totalAmount,
        paymentMethod: `${selectedMethod} (Simulated)`,
        status: 'Confirmed',
        createdAt: new Date().toISOString()
      };

      const bookings = getBookings();
      bookings.unshift(booking);
      saveJSON(KEYS.BOOKINGS, bookings);

      const slotKey = getSlotKey(movie.id, cinema.id, draft.dateStr, draft.showtime);
      const seatsMap = getBookedSeatsMap();
      seatsMap[slotKey] = Array.from(new Set([...(seatsMap[slotKey] || []), ...draft.seats]));
      saveJSON(KEYS.BOOKED_SEATS, seatsMap);

      localStorage.removeItem(KEYS.DRAFT);

      document.getElementById('paymentFormSection').classList.add('hidden');
      document.getElementById('paymentSuccessSection').classList.remove('hidden');
      document.getElementById('successBookingId').textContent = bookingId;
      document.getElementById('viewDigitalTicketLink').href = `ticket.html?bookingId=${encodeURIComponent(bookingId)}`;
      initNavbar();
    });
  }

  // ==================== TICKET PAGE ====================
  function renderQr(container, text) {
    container.innerHTML = '';
    if (typeof window.QRCode === 'function') {
      new window.QRCode(container, {
        text,
        width: 128,
        height: 128,
        colorDark: '#000000',
        colorLight: '#ffffff',
        correctLevel: window.QRCode.CorrectLevel.M
      });
      return;
    }
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, 128, 128);
    ctx.fillStyle = '#000000';
    let seed = 0;
    for (let i = 0; i < text.length; i += 1) seed = (seed * 33 + text.charCodeAt(i)) % 65535;
    const size = 16;
    const cell = 128 / size;
    for (let r = 0; r < size; r += 1) {
      for (let c = 0; c < size; c += 1) {
        const finder = (r < 4 && c < 4) || (r < 4 && c >= size - 4) || (r >= size - 4 && c < 4);
        if (finder || (seed + r * 17 + c * 31) % 3 === 0) {
          ctx.fillRect(c * cell, r * cell, cell - 0.5, cell - 0.5);
        }
      }
    }
    container.appendChild(canvas);
  }

  function initTicketPage() {
    const bookings = getBookings();
    const paramId = getQueryParam('bookingId');
    const booking = paramId ? bookings.find((b) => b.bookingId === paramId) : bookings[0];

    const container = document.getElementById('ticketContainer');
    const emptyEl = document.getElementById('noTicketFound');

    if (!booking) {
      container.classList.add('hidden');
      emptyEl.classList.remove('hidden');
      return;
    }

    document.getElementById('tMovieTitle').textContent = booking.movieTitle;
    document.getElementById('tMovieMeta').textContent = booking.movieMeta;
    document.getElementById('tBookingId').textContent = booking.bookingId;
    document.getElementById('tViewerName').textContent = booking.viewerName;
    document.getElementById('tCinema').textContent = `${booking.cinemaName} (${booking.cinemaLocation})`;
    document.getElementById('tDate').textContent = `${booking.datePretty} (${booking.weekday})`;
    document.getElementById('tShowtime').textContent = booking.showtime;
    document.getElementById('tSeats').textContent = booking.seats.join(', ');
    document.getElementById('tAmount').textContent = `₹${booking.totalAmount} • ${booking.paymentMethod}`;
    document.getElementById('tQrLabel').textContent = booking.bookingId;

    const qrData = JSON.stringify({
      id: booking.bookingId,
      movie: booking.movieTitle,
      cinema: booking.cinemaName,
      date: `${booking.datePretty} (${booking.weekday})`,
      time: booking.showtime,
      seats: booking.seats.join(','),
      paid: `INR ${booking.totalAmount}`
    });
    renderQr(document.getElementById('ticketQrBox'), qrData);
    document.getElementById('printTicketBtn').addEventListener('click', () => window.print());
  }

  // ==================== BOOKING HISTORY PAGE ====================
  function initHistoryPage() {
    const grid = document.getElementById('historyGrid');
    const emptyEl = document.getElementById('emptyHistory');
    const clearBtn = document.getElementById('clearAllBookingsBtn');

    function draw() {
      const bookings = getBookings();
      initNavbar();

      if (bookings.length === 0) {
        grid.innerHTML = '';
        emptyEl.classList.remove('hidden');
        clearBtn.classList.add('hidden');
        return;
      }

      emptyEl.classList.add('hidden');
      clearBtn.classList.remove('hidden');
      grid.innerHTML = bookings
        .map(
          (b) => `
        <article class="history-card">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px;">
            <div>
              <h3>${b.movieTitle}</h3>
              <p style="font-size:0.84rem; color:var(--text-secondary);">${b.cinemaName}</p>
            </div>
            <span class="status-badge">${b.status}</span>
          </div>
          <div class="ticket-grid" style="margin-top:4px;">
            <div class="ticket-field"><span class="label">Booking ID</span><span class="value mono accent-cyan">${b.bookingId}</span></div>
            <div class="ticket-field"><span class="label">Date &amp; Time</span><span class="value">${b.datePretty} • ${b.showtime}</span></div>
            <div class="ticket-field"><span class="label">Seats</span><span class="value">${b.seats.join(', ')}</span></div>
            <div class="ticket-field"><span class="label">Total Paid</span><span class="value accent-pink">₹${b.totalAmount}</span></div>
          </div>
          <div style="margin-top:auto; padding-top:10px; border-top:1px solid var(--border-subtle); display:flex; justify-content:space-between; align-items:center;">
            <span style="font-size:0.82rem; color:var(--text-secondary);">${b.weekday}</span>
            <a href="ticket.html?bookingId=${encodeURIComponent(b.bookingId)}" class="btn btn-secondary btn-sm">View Ticket</a>
          </div>
        </article>
      `
        )
        .join('');
    }

    clearBtn.addEventListener('click', () => {
      if (window.confirm('Clear all saved CineVerse bookings from LocalStorage?')) {
        localStorage.removeItem(KEYS.BOOKINGS);
        localStorage.removeItem(KEYS.BOOKED_SEATS);
        draw();
      }
    });

    draw();
  }

  // ==================== TICKET STATUS PAGE ====================
  function initStatusPage() {
    const form = document.getElementById('statusSearchForm');
    const input = document.getElementById('statusBookingIdInput');
    const resultEl = document.getElementById('statusResult');

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const id = input.value.trim().toUpperCase();
      if (!id) {
        resultEl.innerHTML = `<div class="alert-error">Please enter a Booking ID to search.</div>`;
        return;
      }
      const booking = getBookings().find((b) => b.bookingId.toUpperCase() === id);
      if (!booking) {
        resultEl.innerHTML = `
          <div class="card-panel" style="border-color: rgba(239,68,68,0.45);">
            <h3 style="color:#fca5a5;">Booking Not Found</h3>
            <p style="color:var(--text-secondary);">No booking matches ID <strong class="mono">${id}</strong>. Check your Booking ID in My Bookings.</p>
          </div>
        `;
        return;
      }

      resultEl.innerHTML = `
        <div class="card-panel" style="border-color: rgba(34,197,94,0.45);">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px;">
            <h3>${booking.movieTitle}</h3>
            <span class="status-badge">${booking.status}</span>
          </div>
          <div class="ticket-grid">
            <div class="ticket-field"><span class="label">Booking ID</span><span class="value mono accent-cyan">${booking.bookingId}</span></div>
            <div class="ticket-field"><span class="label">Viewer</span><span class="value">${booking.viewerName}</span></div>
            <div class="ticket-field"><span class="label">Cinema</span><span class="value">${booking.cinemaName}</span></div>
            <div class="ticket-field"><span class="label">Date &amp; Day</span><span class="value">${booking.datePretty} (${booking.weekday})</span></div>
            <div class="ticket-field"><span class="label">Showtime</span><span class="value">${booking.showtime}</span></div>
            <div class="ticket-field"><span class="label">Seats</span><span class="value">${booking.seats.join(', ')}</span></div>
            <div class="ticket-field"><span class="label">Total Paid</span><span class="value accent-pink">₹${booking.totalAmount}</span></div>
          </div>
          <div style="margin-top:18px;">
            <a href="ticket.html?bookingId=${encodeURIComponent(booking.bookingId)}" class="btn btn-primary btn-sm">Open Digital Ticket &amp; QR</a>
          </div>
        </div>
      `;
    });
  }

  // ==================== ADMIN DASHBOARD PAGE ====================
  function initAdminPage() {
    const moviesEl = document.getElementById('adminTotalMovies');
    const bookingsEl = document.getElementById('adminTotalBookings');
    const ticketsEl = document.getElementById('adminTotalTickets');
    const revenueEl = document.getElementById('adminRevenue');
    const movieTableBody = document.getElementById('adminMovieTableBody');
    const bookingTableBody = document.getElementById('adminBookingTableBody');
    const addMovieForm = document.getElementById('adminAddMovieForm');

    function renderDashboard() {
      const movies = getAllMovies();
      const customIds = new Set(loadJSON(KEYS.CUSTOM_MOVIES, []).map((m) => m.id));
      const bookings = getBookings();
      const totalTickets = bookings.reduce((sum, b) => sum + (b.ticketCount || b.seats.length), 0);
      const totalRevenue = bookings.reduce((sum, b) => sum + (b.totalAmount || 0), 0);

      moviesEl.textContent = String(movies.length);
      bookingsEl.textContent = String(bookings.length);
      ticketsEl.textContent = String(totalTickets);
      revenueEl.textContent = `₹${totalRevenue}`;

      movieTableBody.innerHTML = movies
        .map(
          (m) => `
        <tr>
          <td><strong>${m.title}</strong></td>
          <td>${m.genre}</td>
          <td>${m.language}</td>
          <td>★ ${m.rating}</td>
          <td>
            ${
              customIds.has(m.id)
                ? `<button type="button" class="btn btn-danger btn-sm delete-movie-btn" data-id="${m.id}">Remove</button>`
                : `<span style="color:var(--text-muted); font-size:0.8rem;">Built-in Demo</span>`
            }
          </td>
        </tr>
      `
        )
        .join('');

      if (bookings.length === 0) {
        bookingTableBody.innerHTML = `<tr><td colspan="6" style="color:var(--text-secondary); text-align:center;">No demo bookings recorded yet.</td></tr>`;
      } else {
        bookingTableBody.innerHTML = bookings
          .map(
            (b) => `
          <tr>
            <td class="mono accent-cyan">${b.bookingId}</td>
            <td>${b.movieTitle}</td>
            <td>${b.cinemaName}</td>
            <td>${b.datePretty} • ${b.showtime}</td>
            <td>${b.seats.join(', ')}</td>
            <td class="accent-pink"><strong>₹${b.totalAmount}</strong></td>
          </tr>
        `
          )
          .join('');
      }
    }

    addMovieForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('adminMovieTitle').value.trim();
      const genre = document.getElementById('adminMovieGenre').value;
      const language = document.getElementById('adminMovieLanguage').value;
      const rating = document.getElementById('adminMovieRating').value.trim() || '8.5';
      const desc = document.getElementById('adminMovieDesc').value.trim() || '2026 CineVerse Special Release.';
      if (!title) return;

      const custom = loadJSON(KEYS.CUSTOM_MOVIES, []);
      custom.push({
        id: `custom-${Date.now()}`,
        title: title.includes('2026') ? title : `${title} (2026)`,
        rating,
        genre,
        category: genre,
        language,
        year: '2026',
        releaseDate: '2026',
        duration: '2h 20m',
        section: 'upcoming',
        poster: DEFAULT_MOVIES[0].poster,
        description: desc,
        cast: ['Special Cast']
      });
      saveJSON(KEYS.CUSTOM_MOVIES, custom);
      addMovieForm.reset();
      renderDashboard();
    });

    movieTableBody.addEventListener('click', (e) => {
      const btn = e.target.closest('.delete-movie-btn');
      if (!btn) return;
      const custom = loadJSON(KEYS.CUSTOM_MOVIES, []).filter((m) => m.id !== btn.dataset.id);
      saveJSON(KEYS.CUSTOM_MOVIES, custom);
      renderDashboard();
    });

    renderDashboard();
  }

  // ==================== BOOTSTRAP ====================
  document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    switch (document.body.dataset.page) {
      case 'home':
        initHomePage();
        break;
      case 'movies':
        initMoviesPage();
        break;
      case 'details':
        initMovieDetailsPage();
        break;
      case 'login':
        initLoginPage();
        break;
      case 'signup':
        initSignupPage();
        break;
      case 'profile':
        initProfilePage();
        break;
      case 'booking':
        initBookingPage();
        break;
      case 'seats':
        initSeatsPage();
        break;
      case 'payment':
        initPaymentPage();
        break;
      case 'ticket':
        initTicketPage();
        break;
      case 'history':
        initHistoryPage();
        break;
      case 'status':
        initStatusPage();
        break;
      case 'admin':
        initAdminPage();
        break;
      default:
        break;
    }
  });
})();
