// ==========================================
// KUBS 라디오 선곡 신청 & 알림 시스템 JS 로직
// ==========================================

// 1. Mock Spotify 음원 데이터베이스 (검색용)
const MOCK_SPOTIFY_DB = [
    // 1. 고려대학교 응원가 및 관련 곡
    { id: "ku01", title: "민족의 아리아", artist: "고려대학교 응원단", album: "고려대학교 응원가 Vol.1", art: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=150&auto=format&fit=crop&q=80" },
    { id: "ku02", title: "엘리제를 위하여", artist: "고려대학교 응원단", album: "고려대학교 응원가 Vol.1", art: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=150&auto=format&fit=crop&q=80" },
    { id: "ku03", title: "출사표", artist: "고려대학교 응원단", album: "고려대학교 응원가 Vol.2", art: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=150&auto=format&fit=crop&q=80" },
    { id: "ku04", title: "뱃노래", artist: "고려대학교 응원단", album: "고려대학교 응원가 Vol.1", art: "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=150&auto=format&fit=crop&q=80" },
    { id: "ku05", title: "들어라 보아라 희망의 찬가", artist: "고려대학교 응원단", album: "고려대학교 응원가 Vol.2", art: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=150&auto=format&fit=crop&q=80" },
    { id: "ku06", title: "지중해", artist: "고려대학교 응원단", album: "고려대학교 응원가 Vol.3", art: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=150&auto=format&fit=crop&q=80" },
    { id: "ku07", title: "영원한 챔프", artist: "고려대학교 응원단", album: "고려대학교 응원가 Vol.3", art: "https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=150&auto=format&fit=crop&q=80" },
    { id: "ku08", title: "고래등", artist: "고려대학교 응원단", album: "고려대학교 응원가 Vol.2", art: "https://images.unsplash.com/photo-1487180142328-0c4e37023af5?w=150&auto=format&fit=crop&q=80" },
    { id: "ku09", title: "젊은 그대", artist: "김수철", album: "젊은 그대 Single", art: "https://images.unsplash.com/photo-1482440308425-276ad0f28b19?w=150&auto=format&fit=crop&q=80" },
    { id: "ku10", title: "고대교가", artist: "고려대학교 합창단", album: "고려대학교 공식 교가", art: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=150&auto=format&fit=crop&q=80" },
    
    // 2. DAY6 & QWER (락 밴드)
    { id: "rock01", title: "한 페이지가 될 수 있게", artist: "DAY6 (데이식스)", album: "The Book of Us : Gravity", art: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=150&auto=format&fit=crop&q=80" },
    { id: "rock02", title: "Welcome to the Show", artist: "DAY6 (데이식스)", album: "Fourever", art: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=150&auto=format&fit=crop&q=80" },
    { id: "rock03", title: "예뻤어", artist: "DAY6 (데이식스)", album: "Sunrise", art: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=150&auto=format&fit=crop&q=80" },
    { id: "rock04", title: "녹아내려요", artist: "DAY6 (데이식스)", album: "Band Aid", art: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=150&auto=format&fit=crop&q=80" },
    { id: "rock05", title: "Happy", artist: "DAY6 (데이식스)", album: "Fourever", art: "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=150&auto=format&fit=crop&q=80" },
    { id: "rock06", title: "고민중독", artist: "QWER (큐더블유이알)", album: "MANITO", art: "https://images.unsplash.com/photo-1487180142328-0c4e37023af5?w=150&auto=format&fit=crop&q=80" },
    { id: "rock07", title: "내 이름 맑음", artist: "QWER (큐더블유이알)", album: "Algorithm's Blossom", art: "https://images.unsplash.com/photo-1482440308425-276ad0f28b19?w=150&auto=format&fit=crop&q=80" },
    { id: "rock08", title: "Discord", artist: "QWER (큐더블유이알)", album: "Harmony from Discord", art: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=150&auto=format&fit=crop&q=80" },

    // 3. 최신 K-POP (아이돌 그룹)
    { id: "kpop01", title: "Hype Boy", artist: "NewJeans (뉴진스)", album: "New Jeans", art: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=150&auto=format&fit=crop&q=80" },
    { id: "kpop02", title: "How Sweet", artist: "NewJeans (뉴진스)", album: "How Sweet", art: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=150&auto=format&fit=crop&q=80" },
    { id: "kpop03", title: "Supernova", artist: "aespa (에스파)", album: "Armageddon", art: "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=150&auto=format&fit=crop&q=80" },
    { id: "kpop04", title: "Armageddon", artist: "aespa (에스파)", album: "Armageddon", art: "https://images.unsplash.com/photo-1487180142328-0c4e37023af5?w=150&auto=format&fit=crop&q=80" },
    { id: "kpop05", title: "Drama", artist: "aespa (에스파)", album: "Drama - The 4th Mini Album", art: "https://images.unsplash.com/photo-1482440308425-276ad0f28b19?w=150&auto=format&fit=crop&q=80" },
    { id: "kpop06", title: "Magnetic", artist: "ILLIT (아일릿)", album: "SUPER REAL ME", art: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=150&auto=format&fit=crop&q=80" },
    { id: "kpop07", title: "SPOT! (feat. JENNIE)", artist: "지코 (ZICO)", album: "SPOT!", art: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=150&auto=format&fit=crop&q=80" },
    { id: "kpop08", title: "Fate (운명)", artist: "(G)I-DLE (여자아이들)", album: "2", art: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=150&auto=format&fit=crop&q=80" },
    { id: "kpop09", title: "Super Shy", artist: "NewJeans (뉴진스)", album: "Get Up", art: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=150&auto=format&fit=crop&q=80" },
    { id: "kpop10", title: "Ditto", artist: "NewJeans (뉴진스)", album: "OMG", art: "https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=150&auto=format&fit=crop&q=80" },
    { id: "kpop11", title: "Attention", artist: "NewJeans (뉴진스)", album: "New Jeans", art: "https://images.unsplash.com/photo-1483412033650-1015ddeb83d1?w=150&auto=format&fit=crop&q=80" },
    { id: "kpop12", title: "Love Dive", artist: "IVE (아이브)", album: "LOVE DIVE", art: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=150&auto=format&fit=crop&q=80" },
    { id: "kpop13", title: "I AM", artist: "IVE (아이브)", album: "I've IVE", art: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=150&auto=format&fit=crop&q=80" },
    { id: "kpop14", title: "Baddie", artist: "IVE (아이브)", album: "I'VE MINE", art: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=150&auto=format&fit=crop&q=80" },
    { id: "kpop15", title: "Spicy", artist: "aespa (에스파)", album: "MY WORLD", art: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=150&auto=format&fit=crop&q=80" },
    { id: "kpop16", title: "Perfect Night", artist: "LE SSERAFIM (르세라핌)", album: "Perfect Night", art: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=150&auto=format&fit=crop&q=80" },
    { id: "kpop17", title: "EASY", artist: "LE SSERAFIM (르세라핌)", album: "EASY", art: "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=150&auto=format&fit=crop&q=80" },
    { id: "kpop18", title: "Dynamite", artist: "BTS (방탄소년단)", album: "Dynamite (Single)", art: "https://images.unsplash.com/photo-1487180142328-0c4e37023af5?w=150&auto=format&fit=crop&q=80" },
    { id: "kpop19", title: "Butter", artist: "BTS (방탄소년단)", album: "Butter (Single)", art: "https://images.unsplash.com/photo-1482440308425-276ad0f28b19?w=150&auto=format&fit=crop&q=80" },
    { id: "kpop20", title: "Seven (feat. Latto)", artist: "정국 (Jungkook)", album: "GOLDEN", art: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=150&auto=format&fit=crop&q=80" },
    { id: "kpop21", title: "Pink Venom", artist: "BLACKPINK (블랙핑크)", album: "BORN PINK", art: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=150&auto=format&fit=crop&q=80" },
    { id: "kpop22", title: "How You Like That", artist: "BLACKPINK (블랙핑크)", album: "THE ALBUM", art: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=150&auto=format&fit=crop&q=80" },
    { id: "kpop23", title: "SHEESH", artist: "BABYMONSTER (베이비몬스터)", album: "BABYMONS7ER", art: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=150&auto=format&fit=crop&q=80" },
    { id: "kpop24", title: "Midas Touch", artist: "KISS OF LIFE (키스오브라이프)", album: "Midas Touch", art: "https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=150&auto=format&fit=crop&q=80" },
    { id: "kpop25", title: "Sticky", artist: "KISS OF LIFE (키스오브라이프)", album: "Sticky", art: "https://images.unsplash.com/photo-1483412033650-1015ddeb83d1?w=150&auto=format&fit=crop&q=80" },

    // 4. 솔로 / 발라드 / 인디 (IU, 태연, 발라드 등)
    { id: "solo01", title: "Love wins all", artist: "아이유 (IU)", album: "The Winning", art: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=150&auto=format&fit=crop&q=80" },
    { id: "solo02", title: "밤양갱", artist: "비비 (BIBI)", album: "밤양갱", art: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=150&auto=format&fit=crop&q=80" },
    { id: "solo03", title: "To. X", artist: "태연 (TAEYEON)", album: "To. X - The 5th Mini Album", art: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=150&auto=format&fit=crop&q=80" },
    { id: "solo04", title: "너의 모든 순간", artist: "성시경", album: "별에서 온 그대 OST", art: "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=150&auto=format&fit=crop&q=80" },
    { id: "solo05", title: "주저하는 연인들을 위해", artist: "잔나비", album: "전설", art: "https://images.unsplash.com/photo-1487180142328-0c4e37023af5?w=150&auto=format&fit=crop&q=80" },
    { id: "solo06", title: "뜨거운 여름밤은 가고 남은 건 볼품없지만", artist: "잔나비", album: "MONKEY HOTEL", art: "https://images.unsplash.com/photo-1482440308425-276ad0f28b19?w=150&auto=format&fit=crop&q=80" },
    { id: "solo07", title: "사랑인가 봐", artist: "멜로망스", album: "사내맞선 OST", art: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=150&auto=format&fit=crop&q=80" },
    { id: "solo08", title: "모든 날, 모든 순간", artist: "폴킴", album: "키스 먼저 할까요? OST", art: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=150&auto=format&fit=crop&q=80" },
    { id: "solo09", title: "여행", artist: "볼빨간사춘기", album: "Red Diary Page.2", art: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=150&auto=format&fit=crop&q=80" },
    { id: "solo10", title: "에잇 (Prod. & Feat. SUGA)", artist: "아이유 (IU)", album: "에잇", art: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=150&auto=format&fit=crop&q=80" },
    { id: "solo11", title: "블루밍 (Blueming)", artist: "아이유 (IU)", album: "Love poem", art: "https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=150&auto=format&fit=crop&q=80" },
    { id: "solo12", title: "그대만 있다면 (여름날 우리 OST)", artist: "너드커넥션 (Nerd Connection)", album: "그대만 있다면", art: "https://images.unsplash.com/photo-1483412033650-1015ddeb83d1?w=150&auto=format&fit=crop&q=80" },
    { id: "solo13", title: "사건의 지평선", artist: "윤하 (YOUNHA)", album: "END THEORY : Special Edition", art: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=150&auto=format&fit=crop&q=80" },
    { id: "solo14", title: "첫 눈", artist: "EXO (엑소)", album: "Miracles in December", art: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=150&auto=format&fit=crop&q=80" },
    { id: "solo15", title: "봄날", artist: "BTS (방탄소년단)", album: "YOU NEVER WALK ALONE", art: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=150&auto=format&fit=crop&q=80" },

    // 5. 팝송 / 유명 트랙 (Pop Hits)
    { id: "pop01", title: "Shape of You", artist: "Ed Sheeran", album: "÷ (Deluxe)", art: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=150&auto=format&fit=crop&q=80" },
    { id: "pop02", title: "Uptown Funk (feat. Bruno Mars)", artist: "Mark Ronson", album: "Uptown Special", art: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=150&auto=format&fit=crop&q=80" },
    { id: "pop03", title: "Cruel Summer", artist: "Taylor Swift", album: "Lover", art: "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=150&auto=format&fit=crop&q=80" },
    { id: "pop04", title: "bad guy", artist: "Billie Eilish", album: "WHEN WE ALL FALL ASLEEP, WHERE DO WE GO?", art: "https://images.unsplash.com/photo-1487180142328-0c4e37023af5?w=150&auto=format&fit=crop&q=80" },
    { id: "pop05", title: "Viva La Vida", artist: "Coldplay", album: "Viva La Vida or Death and All His Friends", art: "https://images.unsplash.com/photo-1482440308425-276ad0f28b19?w=150&auto=format&fit=crop&q=80" },
    { id: "pop06", title: "Bohemian Rhapsody", artist: "Queen", album: "A Night at the Opera", art: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=150&auto=format&fit=crop&q=80" },
    { id: "pop07", title: "Stay (with Justin Bieber)", artist: "The Kid LAROI", album: "F*CK LOVE 3: OVER YOU", art: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=150&auto=format&fit=crop&q=80" },
    { id: "pop08", title: "As It Was", artist: "Harry Styles", album: "Harry's House", art: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=150&auto=format&fit=crop&q=80" },
    { id: "pop09", title: "Closer (feat. Halsey)", artist: "The Chainsmokers", album: "Collage EP", art: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=150&auto=format&fit=crop&q=80" },
    { id: "pop10", title: "Off My Face", artist: "Justin Bieber", album: "Justice", art: "https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=150&auto=format&fit=crop&q=80" },

    // 6. 클래식 / 연주곡 / OST
    { id: "class01", title: "Chopin: Nocturne No. 2 in E-Flat Major, Op. 9 No. 2", artist: "Frédéric Chopin", album: "Chopin Masterpieces", art: "https://images.unsplash.com/photo-1483412033650-1015ddeb83d1?w=150&auto=format&fit=crop&q=80" },
    { id: "class02", title: "Bach: Air on the G String", artist: "Johann Sebastian Bach", album: "Baroque Classics", art: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=150&auto=format&fit=crop&q=80" },
    { id: "class03", title: "Chopin: Fantaisie-Impromptu in C-Sharp Minor, Op. 66", artist: "Frédéric Chopin", album: "Piano Favorites", art: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=150&auto=format&fit=crop&q=80" },
    { id: "class04", title: "Summer (Kikujiro OST)", artist: "Joe Hisaishi (히사이시 조)", album: "Kikujiro OST", art: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=150&auto=format&fit=crop&q=80" },
    { id: "class05", title: "Merry-Go-Round of Life (하울의 움직이는 성 OST)", artist: "Joe Hisaishi (히사이시 조)", album: "Howl's Moving Castle", art: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=150&auto=format&fit=crop&q=80" }
];

// 비속어 필터링 목록
const BAD_WORDS_FILTER = ["새끼", "쌍놈", "존나", "개새끼", "씨발", "병신", "미친년", "좆", "18놈", "시발"];

// 2. 가상 인메모리 상태 데이터
let currentUser = null; // 로그인한 사용자 정보 { email, studentId }
let verificationCode = null; // 이메일 인증 발송 코드
let selectedTrack = null; // 현재 선곡 신청 양식에 선택된 곡 정보
let requests = []; // 선곡 신청 데이터베이스
let requestCounter = 1;

// 3. UI 요소 참조
const elements = {
    // 탭 전환
    tabBtns: document.querySelectorAll('.tab-btn'),
    tabContents: document.querySelectorAll('.tab-content'),
    
    // 학생 인증 (Auth)
    studentEmail: document.getElementById('student-email'),
    sendCodeBtn: document.getElementById('send-code-btn'),
    emailStep: document.getElementById('email-step'),
    codeStep: document.getElementById('code-step'),
    verificationCodeInput: document.getElementById('verification-code'),
    sentMockCode: document.getElementById('sent-mock-code'),
    backEmailBtn: document.getElementById('back-email-btn'),
    verifyCodeBtn: document.getElementById('verify-code-btn'),
    successStep: document.getElementById('success-step'),
    userInfoDisplay: document.getElementById('user-info-display'),
    
    // 잠금 잠긴 카드들
    requestCard: document.getElementById('request-card'),
    historyCard: document.getElementById('history-card'),
    
    // 노래 검색 및 신청 (Music Request)
    musicSearch: document.getElementById('music-search'),
    clearSearchBtn: document.getElementById('clear-search-btn'),
    searchDropdown: document.getElementById('search-dropdown'),
    searchResultsList: document.getElementById('search-results-list'),
    customSongBtn: document.getElementById('custom-song-btn'),
    customMusicForm: document.getElementById('custom-music-form'),
    closeCustomBtn: document.getElementById('close-custom-btn'),
    customTitle: document.getElementById('custom-title'),
    customArtist: document.getElementById('custom-artist'),
    customLink: document.getElementById('custom-link'),
    selectedTrackDisplay: document.getElementById('selected-track-display'),
    selectedAlbumArt: document.getElementById('selected-album-art'),
    selectedTitle: document.getElementById('selected-title'),
    selectedArtist: document.getElementById('selected-artist'),
    removeTrackBtn: document.getElementById('remove-track-btn'),
    requestStory: document.getElementById('request-story'),
    preferredSchedule: document.getElementById('preferred-schedule'),
    notificationOptin: document.getElementById('notification-optin'),
    consentFields: document.getElementById('consent-fields'),
    channelKakao: document.getElementById('channel-kakao'),
    channelEmail: document.getElementById('channel-email'),
    userPhone: document.getElementById('user-phone'),
    submitRequestBtn: document.getElementById('submit-request-btn'),
    
    // 내 신청 현황
    myHistoryList: document.getElementById('my-history-list'),
    
    // 관리자 콘솔
    pendingCount: document.getElementById('pending-count'),
    adminRequestQueue: document.getElementById('admin-request-queue'),
    
    // 알림 시뮬레이터
    simTabs: document.querySelectorAll('.sim-tab'),
    simViews: document.querySelectorAll('.sim-view'),
    kakaoTalkBody: document.getElementById('kakao-talk-body'),
    emailInboxBody: document.getElementById('email-inbox-body'),
    emailEmptyState: document.getElementById('email-empty-state'),
    
    // 토스트
    toastContainer: document.getElementById('toast-container')
};

// ==========================================
// 4. 초기화 및 이벤트 리스너 등록
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    initTabEvents();
    initAuthEvents();
    initSearchEvents();
    initRequestEvents();
    initSimulatorEvents();
});

// 토스트 메시지 함수
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    let icon = '<i class="fa-solid fa-circle-info"></i>';
    if (type === 'success') icon = '<i class="fa-solid fa-circle-check"></i>';
    if (type === 'error') icon = '<i class="fa-solid fa-triangle-exclamation"></i>';
    
    toast.innerHTML = `${icon} <span>${message}</span>`;
    elements.toastContainer.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'none';
        toast.offsetHeight; // 트리거 리플로우
        toast.style.animation = 'slideInLeft 0.3s reverse forwards';
        setTimeout(() => toast.remove(), 300);
    }, 3500);
}

// ==========================================
// 5. 탭 전환 이벤트 (학생 포탈 vs 관리자 콘솔)
// ==========================================
function initTabEvents() {
    elements.tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabName = btn.getAttribute('data-tab');
            
            elements.tabBtns.forEach(b => b.classList.remove('active'));
            elements.tabContents.forEach(c => c.classList.remove('active'));
            
            btn.classList.add('active');
            document.getElementById(`tab-${tabName}`).classList.add('active');
            
            // 관리자 탭으로 전환될 때 리스트 갱신
            if (tabName === 'admin') {
                renderAdminQueue();
            }
        });
    });
}

// ==========================================
// 6. 고려대 재학생 인증 시뮬레이터 (Auth)
// ==========================================
function initAuthEvents() {
    // 1단계: 인증 메일 발송 버튼 클릭
    elements.sendCodeBtn.addEventListener('click', () => {
        const emailPrefix = elements.studentEmail.value.trim();
        if (!emailPrefix) {
            showToast('이메일 아이디를 입력해주세요.', 'error');
            return;
        }
        
        // 6자리 가상 인증코드 생성
        verificationCode = Math.floor(100000 + Math.random() * 900000).toString();
        elements.sentMockCode.textContent = verificationCode;
        
        // UI 전환
        elements.emailStep.classList.add('hidden');
        elements.codeStep.classList.remove('hidden');
        showToast('고려대 포탈 인증 메일이 가상 발송되었습니다.', 'success');
    });

    // 인증코드 입력창에서 뒤로 가기
    elements.backEmailBtn.addEventListener('click', () => {
        elements.codeStep.classList.add('hidden');
        elements.emailStep.classList.remove('hidden');
    });

    // 2단계: 인증코드 검증 및 인증 완료
    elements.verifyCodeBtn.addEventListener('click', () => {
        const codeInput = elements.verificationCodeInput.value.trim();
        if (codeInput === verificationCode) {
            // 학생 임의 정보 생성 (포탈 학번 파싱 가상화)
            const randomStudentId = '2022' + Math.floor(100000 + Math.random() * 900000).toString().substring(0, 6);
            currentUser = {
                email: elements.studentEmail.value.trim() + '@korea.ac.kr',
                studentId: randomStudentId,
                name: '고대인'
            };
            
            // UI 업데이트
            elements.codeStep.classList.add('hidden');
            elements.successStep.classList.remove('hidden');
            elements.userInfoDisplay.textContent = `학번: ${currentUser.studentId} | 이메일: ${currentUser.email}`;
            
            // 잠금 장치 해제
            elements.requestCard.classList.remove('locked');
            elements.historyCard.classList.remove('locked');
            
            // 잠금 오버레이 삭제
            document.querySelectorAll('.lock-overlay').forEach(overlay => overlay.remove());
            
            showToast('고려대학교 재학생 인증 성공!', 'success');
        } else {
            showToast('인증코드가 일치하지 않습니다. 다시 확인해주세요.', 'error');
        }
    });
}

// ==========================================
// 7. Spotify Mock 음원 검색 & 드롭다운
// ==========================================
function initSearchEvents() {
    // 실시간 타이핑 검색 이벤트
    elements.musicSearch.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        
        if (!query) {
            elements.clearSearchBtn.classList.add('hidden');
            elements.searchDropdown.classList.add('hidden');
            return;
        }
        
        elements.clearSearchBtn.classList.remove('hidden');
        
        // 디렉토리 검색 필터링
        const filtered = MOCK_SPOTIFY_DB.filter(song => 
            song.title.toLowerCase().includes(query) || 
            song.artist.toLowerCase().includes(query)
        );
        
        renderSearchResults(filtered);
    });

    // 검색어 초기화 버튼
    elements.clearSearchBtn.addEventListener('click', () => {
        elements.musicSearch.value = '';
        elements.clearSearchBtn.classList.add('hidden');
        elements.searchDropdown.classList.add('hidden');
        elements.musicSearch.focus();
    });

    // 직접 입력 폼 열기
    elements.customSongBtn.addEventListener('click', () => {
        elements.searchDropdown.classList.add('hidden');
        elements.customMusicForm.classList.remove('hidden');
        elements.selectedTrackDisplay.classList.add('hidden');
        selectedTrack = { type: 'custom' };
    });

    // 직접 입력 폼 닫기
    elements.closeCustomBtn.addEventListener('click', () => {
        elements.customMusicForm.classList.add('hidden');
        selectedTrack = null;
    });

    // 선택된 트랙 제거 버튼
    elements.removeTrackBtn.addEventListener('click', () => {
        selectedTrack = null;
        elements.selectedTrackDisplay.classList.add('hidden');
        elements.musicSearch.value = '';
        elements.musicSearch.disabled = false;
        elements.searchDropdown.classList.add('hidden');
    });
}

// 검색 결과 리스트 렌더링
function renderSearchResults(songs) {
    elements.searchResultsList.innerHTML = '';
    
    if (songs.length === 0) {
        elements.searchResultsList.innerHTML = `
            <div style="padding: 16px; text-align: center; color: var(--text-muted); font-size: 13px;">
                검색 결과가 없습니다.
            </div>
        `;
    } else {
        songs.forEach(song => {
            const item = document.createElement('div');
            item.className = 'result-item';
            item.innerHTML = `
                <img src="${song.art}" class="result-album-art" alt="Album Art">
                <div class="result-info">
                    <div class="result-title">${song.title}</div>
                    <div class="result-artist">${song.artist} — ${song.album}</div>
                </div>
            `;
            
            // 검색 결과 항목 선택 시
            item.addEventListener('click', () => {
                selectTrack(song);
            });
            
            elements.searchResultsList.appendChild(item);
        });
    }
    
    elements.searchDropdown.classList.remove('hidden');
}

// 트랙 선택 처리
function selectTrack(song) {
    selectedTrack = {
        type: 'spotify',
        id: song.id,
        title: song.title,
        artist: song.artist,
        art: song.art,
        album: song.album
    };
    
    // UI 표시
    elements.selectedAlbumArt.src = song.art;
    elements.selectedTitle.textContent = song.title;
    elements.selectedArtist.textContent = `${song.artist} (${song.album})`;
    
    elements.selectedTrackDisplay.classList.remove('hidden');
    elements.searchDropdown.classList.add('hidden');
    elements.customMusicForm.classList.add('hidden'); // 직접입력 폼이 열려있다면 닫기
    elements.musicSearch.disabled = true;
    elements.musicSearch.value = song.title;
}

// ==========================================
// 8. 선곡 신청서 제출 및 유효성 검사 (Edge Cases 포함)
// ==========================================
function initRequestEvents() {
    // 알림 수신 동의 체크박스 상태 연동
    elements.notificationOptin.addEventListener('change', (e) => {
        if (e.target.checked) {
            elements.consentFields.classList.remove('hidden');
        } else {
            elements.consentFields.classList.add('hidden');
        }
    });

    // 신청 제출 클릭
    elements.submitRequestBtn.addEventListener('click', () => {
        // Edge Case 검사: 로그인 상태인지 확인
        if (!currentUser) {
            showToast('사용자 인증 정보가 유효하지 않습니다.', 'error');
            return;
        }

        // 1. 음원 정보 검증 (Spotify 선택 or 직접 입력 검증)
        let requestTitle = '';
        let requestArtist = '';
        let albumArtUrl = 'https://images.unsplash.com/photo-1484755560695-a4c7300c5c29?w=150&auto=format&fit=crop&q=60'; // 기본 플레이스홀더 (LP 레코드판 형상)
        let isSpotify = true;

        if (!selectedTrack) {
            showToast('신청할 음원을 검색하여 선택하거나 직접 입력해 주세요.', 'error');
            return;
        }

        if (selectedTrack.type === 'spotify') {
            requestTitle = selectedTrack.title;
            requestArtist = selectedTrack.artist;
            albumArtUrl = selectedTrack.art;
        } else {
            // 직접 입력 폼 데이터 검증
            requestTitle = elements.customTitle.value.trim();
            requestArtist = elements.customArtist.value.trim();
            isSpotify = false;
            
            if (!requestTitle || !requestArtist) {
                showToast('직접 입력 시 곡명과 아티스트는 필수 항목입니다.', 'error');
                return;
            }
        }

        // 2. 사연 기입 검증
        const story = elements.requestStory.value.trim();
        if (!story) {
            showToast('라디오 사연을 기입해 주세요.', 'error');
            return;
        }

        // Edge Case 3: 비속어 및 유해 필터링
        const hasBadWord = BAD_WORDS_FILTER.some(word => story.includes(word));
        if (hasBadWord) {
            showToast('사연에 부적절한 언어/비속어가 포함되어 있어 접수할 수 없습니다.', 'error');
            return;
        }

        // Edge Case 3 (2): 중복/도배 신청 차단 (동일 유저가 같은 곡을 연속 신청하는지 확인)
        const isDuplicate = requests.some(req => 
            req.userId === currentUser.studentId && 
            req.title.toLowerCase() === requestTitle.toLowerCase() && 
            req.artist.toLowerCase() === requestArtist.toLowerCase() &&
            req.status !== 'REJECTED'
        );

        if (isDuplicate) {
            showToast('이미 신청하신 동일한 곡이 존재합니다. 중복 스팸을 방지하기 위해 추가 신청을 보류합니다.', 'error');
            return;
        }

        // 3. 알림 동의 검증
        if (!elements.notificationOptin.checked) {
            showToast('선곡 및 방송 리마인드 알림 수신 동의가 필요합니다.', 'error');
            return;
        }

        const emailAgreed = elements.channelEmail.checked;
        const smsAgreed = elements.channelKakao.checked;
        const phone = elements.userPhone.value.trim();

        if (!emailAgreed && !smsAgreed) {
            showToast('최소 한 개 이상의 알림 수신 채널(이메일 또는 알림톡)을 선택해야 합니다.', 'error');
            return;
        }

        if (smsAgreed && !phone) {
            showToast('카카오 알림톡 수신을 위해 휴대전화 번호를 입력해 주세요.', 'error');
            return;
        }

        // 4. 신청서 데이터 객체 생성 및 인메모리 저장
        const newReq = {
            id: `req-${requestCounter++}`,
            userId: currentUser.studentId,
            userEmail: currentUser.email,
            userName: currentUser.name,
            title: requestTitle,
            artist: requestArtist,
            albumArt: albumArtUrl,
            story: story,
            preferredSchedule: elements.preferredSchedule.value,
            isSpotify: isSpotify,
            emailAgreed: emailAgreed,
            smsAgreed: smsAgreed,
            phone: phone,
            status: 'PENDING', // PENDING, APPROVED, REJECTED
            matchedSchedule: null, // 매칭된 방송 스케줄 정보
            created_at: new Date()
        };

        requests.push(newReq);
        showToast('선곡 신청서가 성공적으로 접수되었습니다!', 'success');

        // 5. 학생 내역 리스트 갱신 및 폼 리셋
        renderStudentHistory();
        resetRequestForm();
    } );
}

// 신청서 폼 초기화
function resetRequestForm() {
    selectedTrack = null;
    elements.musicSearch.disabled = false;
    elements.musicSearch.value = '';
    elements.clearSearchBtn.classList.add('hidden');
    elements.searchDropdown.classList.add('hidden');
    elements.customMusicForm.classList.add('hidden');
    elements.customTitle.value = '';
    elements.customArtist.value = '';
    elements.customLink.value = '';
    elements.selectedTrackDisplay.classList.add('hidden');
    elements.requestStory.value = '';
    elements.preferredSchedule.value = 'any';
}

// 학생 마이페이지 신청 이력 렌더링
function renderStudentHistory() {
    elements.myHistoryList.innerHTML = '';
    const userReqs = requests.filter(req => req.userId === currentUser.studentId);
    
    if (userReqs.length === 0) {
        elements.myHistoryList.innerHTML = '<p class="empty-state">아직 신청한 곡이 없습니다. 노래를 신청해보세요!</p>';
        return;
    }

    userReqs.forEach(req => {
        const item = document.createElement('div');
        item.className = 'history-item';
        
        let statusClass = 'status-pending';
        let statusText = '접수 대기';
        if (req.status === 'APPROVED') { statusClass = 'status-approved'; statusText = '선곡 확정'; }
        if (req.status === 'REJECTED') { statusClass = 'status-rejected'; statusText = '반려됨'; }
        if (req.status === 'COMPLETED') { statusClass = 'status-completed'; statusText = '방송 완료'; }

        let scheduleInfoHtml = '';
        if (req.matchedSchedule) {
            scheduleInfoHtml = `
                <div class="schedule-info">
                    <i class="fa-solid fa-calendar-check"></i> 매칭: ${req.matchedSchedule.programName} (${req.matchedSchedule.time})
                </div>
            `;
        }

        item.innerHTML = `
            <img src="${req.albumArt}" alt="Album" style="width: 50px; height: 50px; border-radius: 6px; object-fit: cover;">
            <div class="history-detail">
                <h4>${req.title}</h4>
                <p>${req.artist} | <small>${req.isSpotify ? 'Spotify' : '직접기입'}</small></p>
                ${scheduleInfoHtml}
            </div>
            <span class="status-badge ${statusClass}">${statusText}</span>
        `;
        elements.myHistoryList.appendChild(item);
    });
}

// ==========================================
// 9. 관리자 대시보드 로직 (선곡 매칭 및 1차 알림)
// ==========================================

// 접수 대기열 업데이트
function renderAdminQueue() {
    const pendingReqs = requests.filter(req => req.status === 'PENDING');
    elements.pendingCount.textContent = pendingReqs.length;
    elements.adminRequestQueue.innerHTML = '';

    if (pendingReqs.length === 0) {
        elements.adminRequestQueue.innerHTML = '<p class="empty-state">접수 대기 중인 신청곡이 없습니다.</p>';
        return;
    }

    pendingReqs.forEach(req => {
        const card = document.createElement('div');
        card.className = 'admin-req-card';
        card.innerHTML = `
            <div class="req-header">
                <div class="req-user-meta">
                    <span class="name">${req.userName} 학우</span>
                    <span class="sub">학번: ${req.userId} | 신청시간: ${req.created_at.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                </div>
                <span class="status-badge status-pending">검토 대기</span>
            </div>
            
            <div class="req-music-box">
                <img src="${req.albumArt}" class="req-album-art" alt="Art">
                <div class="req-music-info">
                    <h5>${req.title}</h5>
                    <p>${req.artist} (선호시간대: ${translateSchedule(req.preferredSchedule)})</p>
                </div>
            </div>

            <div class="req-story-box">
                <strong>사연:</strong> "${req.story}"
            </div>

            <div class="req-action-row">
                <select class="schedule-select" id="sched-select-${req.id}">
                    <option value="morning">밝아오는 안암골 (월~금 08:30)</option>
                    <option value="lunch">12는 쿱야월드 (월~금 12:00)</option>
                    <option value="evening">시그널 (월~금 18:00)</option>
                </select>
                <button class="btn secondary-btn" onclick="rejectRequest('${req.id}')">반려</button>
                <button class="btn primary-btn" onclick="approveRequest('${req.id}')">선곡 확정</button>
            </div>
        `;
        elements.adminRequestQueue.appendChild(card);
    });
}

// 스케줄 명 한글 매핑용
function translateSchedule(val) {
    if (val === 'morning') return '밝아오는 안암골';
    if (val === 'lunch') return '12는 쿱야월드';
    if (val === 'evening') return '시그널';
    return '상관없음';
}

// 반려 기능
window.rejectRequest = function(reqId) {
    const req = requests.find(r => r.id === reqId);
    if (req) {
        req.status = 'REJECTED';
        showToast('신청곡이 반려 처리되었습니다.', 'info');
        renderAdminQueue();
        renderStudentHistory();
    }
};

// 승인 및 선곡 확정 (1차 알림 즉각 트리거)
window.approveRequest = function(reqId) {
    const req = requests.find(r => r.id === reqId);
    if (!req) return;

    const selectEl = document.getElementById(`sched-select-${reqId}`);
    const programValue = selectEl.value;
    
    // 방송 상세 스케줄 정보 맵 정의
    let programName = '12는 쿱야월드';
    let broadcastTime = '오늘 낮 12:00';
    let djName = '옥승환';
    
    if (programValue === 'morning') {
        programName = '밝아오는 안암골';
        broadcastTime = '내일 오전 08:30';
        djName = '옥승환';
    } else if (programValue === 'evening') {
        programName = '시그널';
        broadcastTime = '오늘 저녁 06:00';
        djName = '옥승환';
    }

    // 데이터 바인딩
    req.status = 'APPROVED';
    req.matchedSchedule = {
        programName: programName,
        time: broadcastTime,
        dj: djName
    };

    showToast('선곡 확정 및 1차 알림톡/이메일 발송 완료!', 'success');
    renderAdminQueue();
    renderStudentHistory();

    // 1차 실시간 알림 발송 시뮬레이션 가동
    triggerFirstNotification(req);
};

// ==========================================
// 10. 알림 발송 시뮬레이션 및 UI 동적 드로잉 (NOT)
// ==========================================
function initSimulatorEvents() {
    elements.simTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const simName = tab.getAttribute('data-sim');
            
            elements.simTabs.forEach(t => t.classList.remove('active'));
            elements.simViews.forEach(v => v.classList.remove('active'));
            
            tab.classList.add('active');
            document.getElementById(`sim-${simName}`).classList.add('active');
        });
    });
}

// 1차 선곡 확정 알림 (신청자 알림 동의 수단별)
function triggerFirstNotification(req) {
    const timestampString = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    // 1. 카카오 알림톡 수신 시뮬레이션
    if (req.smsAgreed) {
        const alimtalk = document.createElement('div');
        alimtalk.className = 'bubble-message';
        alimtalk.innerHTML = `
            <div class="profile-img"><i class="fa-solid fa-radio"></i></div>
            <div class="message-content">
                <div class="sender">KUBS 교육방송국</div>
                <div class="alimtalk-card">
                    <div class="alimtalk-header">
                        <i class="fa-solid fa-comment"></i> 알림톡 도착 [선곡 확정]
                    </div>
                    <div class="alimtalk-body">
                        <h4>📻 신청곡 방송 확정 안내</h4>
                        안녕하세요, ${req.userName} 학우님! 신청하신 음원이 KUBS 교육방송국의 공식 온에어 트랙으로 최종 선정되었습니다. 축하드립니다!
                        
                        <div class="alimtalk-info-grid">
                            <span class="label">프로그램명</span>
                            <span class="value">${req.matchedSchedule.programName}</span>
                            <span class="label">방송 시간</span>
                            <span class="value">${req.matchedSchedule.time}</span>
                            <span class="label">담당 DJ</span>
                            <span class="value">${req.matchedSchedule.dj} 국원</span>
                            <span class="label">신청 곡</span>
                            <span class="value">${req.title} - ${req.artist}</span>
                        </div>

                        <div class="alimtalk-story-quote">
                            "사연: ${req.story.length > 30 ? req.story.substring(0, 30) + '...' : req.story}"
                        </div>
                    </div>
                    <div class="alimtalk-footer-btn" onclick="triggerSecondNotificationSim('${req.id}')">
                        <i class="fa-solid fa-bell"></i> 2차 리마인드 강제 발송 시뮬레이션
                    </div>
                </div>
                <div class="alimtalk-tag">수신 ${timestampString}</div>
            </div>
        `;
        
        elements.kakaoTalkBody.appendChild(alimtalk);
        elements.kakaoTalkBody.scrollTop = elements.kakaoTalkBody.scrollHeight;
    }

    // 2. 이메일 수신함 시뮬레이션
    if (req.emailAgreed) {
        // 비우기 메세지 삭제
        if (elements.emailEmptyState) elements.emailEmptyState.classList.add('hidden');
        
        const emailItem = document.createElement('div');
        emailItem.className = 'email-item';
        emailItem.innerHTML = `
            <div class="email-meta-row">
                <span>보낸이: KUBS 교육방송국 (kubs@korea.ac.kr)</span>
                <span>${timestampString}</span>
            </div>
            <h4>[KUBS 라디오] ${req.userName}님, 신청하신 곡 "${req.title}" 방송 선곡 안내</h4>
            <div class="email-content-preview">
                고려대학교 교육방송국 라디오 팀입니다. 학우님께서 신청하신 노래가 라디오 방송에 매칭 확정되어 안내해 드립니다.<br><br>
                • <strong>방송:</strong> ${req.matchedSchedule.programName} (DJ ${req.matchedSchedule.dj} 국원)<br>
                • <strong>시간:</strong> ${req.matchedSchedule.time}<br>
                • <strong>신청곡:</strong> ${req.title} - ${req.artist}<br><br>
                방송 시간 정시에 고려대학교 캠퍼스 스피커 및 홈페이지를 통해 실시간 송출됩니다. 많은 청취 바랍니다!
            </div>
        `;
        
        elements.emailInboxBody.appendChild(emailItem);
    }
}

// 2차 리마인드 알림 시뮬레이션 (방송 시작 직전 트리거 발송 모사)
window.triggerSecondNotificationSim = function(reqId) {
    const req = requests.find(r => r.id === reqId);
    if (!req) return;

    req.status = 'COMPLETED'; // 방송 스케줄 시뮬레이션 완료
    renderStudentHistory();

    const timestampString = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    showToast('2차 리마인드 알림톡이 발송되었습니다!', 'info');

    // 카카오 알림톡 2차 추가 발송
    if (req.smsAgreed) {
        const alimtalk = document.createElement('div');
        alimtalk.className = 'bubble-message';
        alimtalk.innerHTML = `
            <div class="profile-img"><i class="fa-solid fa-radio"></i></div>
            <div class="message-content">
                <div class="sender">KUBS 교육방송국</div>
                <div class="alimtalk-card" style="border-left: 4px solid var(--primary-color);">
                    <div class="alimtalk-header" style="background-color: #fffbeb;">
                        <i class="fa-solid fa-clock-rotate-left" style="color: #f59e0b;"></i> 리마인드 알림 [방송 시작 10분 전]
                    </div>
                    <div class="alimtalk-body">
                        <h4>📢 잠시 후 라디오 방송이 시작됩니다!</h4>
                        ${req.userName} 학우님, 신청하신 <strong>"${req.title}"</strong> 곡이 송출되는 [${req.matchedSchedule.programName}] 방송 시작 10분 전입니다.<br><br>
                        채널을 맞추어 학우님의 감동적인 사연과 음악을 청취해 보세요! 📻
                    </div>
                    <div class="alimtalk-footer-btn" style="color: var(--primary-color);" onclick="window.open('https://kubs.korea.ac.kr', '_blank')">
                        <i class="fa-solid fa-play"></i> KUBS 실시간 방송 청취하기 (모의 링크)
                    </div>
                </div>
                <div class="alimtalk-tag">수신 ${timestampString}</div>
            </div>
        `;
        
        elements.kakaoTalkBody.appendChild(alimtalk);
        elements.kakaoTalkBody.scrollTop = elements.kakaoTalkBody.scrollHeight;
    }
};
