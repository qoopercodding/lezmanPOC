# LEZMAN POC — Task Spec dla Agenta
# Repo: https://github.com/qoopercodding/lezmanPOC
# Deploy: https://qoopercodding.github.io/lezmanPOC/
# Stack: React + TypeScript + Vite + HashRouter

---

## WYNIKI AUDYTU — Stan przed zmianami

### Co istnieje i działa (po zalogowaniu przez React events):
- Strona główna: hero, pakiety, mapa, why-us, IPTV, formularz kontaktowy
- Portal klienta: login, dashboard, usługi (z modalem zmiany pakietu), faktury, zgłoszenia (z modalem nowego zgłoszenia), speedtest, profil
- Panel admina: login, dashboard, CMS treści (promocje/cennik/banery)

### KRYTYCZNE BUGI do naprawy (priorytet 1):

**BUG-1: Logowanie przez UI nie działa**
- Problem: React controlled inputs nie przyjmują tekstu wpisywanego z klawiatury
- Efekt: użytkownik nie może się zalogować klikając w pole i pisząc
- Fix: zmień inputy na uncontrolled lub dodaj `onChange` handler który poprawnie aktualizuje state przez React synthetic events
- Credentials do zachowania: portal = `klient@lezman.pl` / `demo2026`, admin = `admin` / `lezman2026!`
- Po poprawce: wpisanie credentials i kliknięcie "Zaloguj się" musi działać bez żadnego JS hacka

**BUG-2: Brak persystencji auth — odświeżenie strony wyrzuca z portalu**
- Problem: `isAuth` jest w React component state bez zapisu do localStorage/sessionStorage
- Efekt: F5 na dashboardzie = powrót na login
- Fix: przy udanym logowaniu zapisz do `sessionStorage.setItem('lezman_portal_auth', 'true')`, przy init sprawdź czy jest
- Dla admina: `sessionStorage.setItem('lezman_admin_auth', 'true')`

**BUG-3: Numer telefonu placeholder na stronie głównej**
- Problem: `+48 17 XXX XX XX` widoczny w sekcji coverage i contact
- Fix: zamień na `+48 17 240 00 00` (sensowny placeholder do prezentacji)

---

## TASK 1 — Naprawa logowania (PRIORYTET 1)

### 1.1 Portal klienta — PortalLogin.tsx (lub podobna nazwa)

Znajdź komponent logowania portalu klienta. Zmień implementację inputów:

```tsx
// STARY pattern (nie działa):
<input value={login} onChange={...} />

// NOWY pattern — użyj useRef albo poprawny onChange:
const [login, setLogin] = useState('');
const [password, setPassword] = useState('');

<input
  type="email"
  value={login}
  onChange={(e) => setLogin(e.target.value)}
  autoComplete="email"
/>
<input
  type="password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  autoComplete="current-password"
/>
```

Logika weryfikacji (FE only — hardcoded):
```tsx
const handleLogin = (e: React.FormEvent) => {
  e.preventDefault();
  if (login === 'klient@lezman.pl' && password === 'demo2026') {
    sessionStorage.setItem('lezman_portal_auth', 'true');
    setIsAuth(true);
    navigate('/portal/dashboard');
  } else {
    setError('Nieprawidłowy login lub hasło.');
  }
};
```

### 1.2 Admin — AdminLogin.tsx

Identyczna naprawa:
```tsx
const handleLogin = (e: React.FormEvent) => {
  e.preventDefault();
  if (login === 'admin' && password === 'lezman2026!') {
    sessionStorage.setItem('lezman_admin_auth', 'true');
    setIsAdminAuth(true);
    navigate('/admin/dashboard');
  } else {
    setError('Nieprawidłowe dane logowania.');
  }
};
```

### 1.3 Persystencja auth przy init

W głównym komponencie App.tsx lub w Auth context:
```tsx
const [isAuth, setIsAuth] = useState(
  sessionStorage.getItem('lezman_portal_auth') === 'true'
);
const [isAdminAuth, setIsAdminAuth] = useState(
  sessionStorage.getItem('lezman_admin_auth') === 'true'
);
```

Przy wylogowaniu:
```tsx
const handleLogout = () => {
  sessionStorage.removeItem('lezman_portal_auth');
  setIsAuth(false);
  navigate('/portal/login');
};
```

---

## TASK 2 — Uzupełnienia Portalu Klienta

### 2.1 Dashboard — brakujące elementy

Obecny stan: 4 karty, szybkie akcje, ostatnia aktywność — dobry fundament.

Dodaj pod kartami sekcję **"Status sieci"**:
```tsx
<div className="network-status">
  <div className="status-indicator green" />
  <span>Sieć działa normalnie</span>
  <span className="status-time">Sprawdzono: dzisiaj 08:00</span>
</div>
```

Dodaj **baner ostrzegawczy** (warunkowo, gdy umowa wygasa < 60 dni):
```tsx
// Mock: umowa do 28.02.2027 — NIE pokazuj baneru (za daleko)
// Gdyby była do 28.05.2026 — pokaż:
<div className="warning-banner">
  ⚠️ Twoja umowa wygasa za 30 dni (28 maja 2026).
  <button>Przedłuż umowę →</button>
</div>
```

### 2.2 Moje usługi — dodaj sekcję historii zmian

Pod przyciskami "Zmień pakiet" / "Przedłuż umowę" dodaj:

```tsx
<section className="service-history">
  <h3>Historia usługi</h3>
  <ul>
    <li>01.03.2024 — Aktywacja: Światłowód START 150/50 Mb/s</li>
    <li>01.03.2024 — Instalacja bezpłatna (umowa 24 msc)</li>
  </ul>
</section>
```

### 2.3 Faktury — napraw przycisk PDF

Obecny stan: przycisk "PDF" przy każdej fakturze istnieje.
Problem do sprawdzenia: czy kliknięcie czegoś robi? Jeśli nie:

```tsx
const handlePdfClick = (invoiceNum: string) => {
  // Mock — pokaż toast
  showToast(`Faktura ${invoiceNum} — funkcja niedostępna w wersji demo`);
};
```

Dodaj **filtrowanie faktur** po roku (radio buttons: 2026 | 2025 | Wszystkie).

### 2.4 Zgłoszenia — rozwiń funkcjonalność

**Obecny stan:** lista 2 mocków + modal nowego zgłoszenia — działa.

**Do dodania:**

a) Kliknięcie w istniejące zgłoszenie (#1024) otwiera **widok szczegółowy** z historią komentarzy:

```
#1024 — Spadek prędkości wieczorami
Status: Rozwiązane | Kategoria: Wolny internet | Data: 8 marca 2026

Historia:
[08.03 12:30] Jan Kowalski: Wieczorami od 19:00 prędkość spada z 150 do ~20 Mb/s
[08.03 14:15] Serwis LEZMAN: Przyjęliśmy zgłoszenie. Sprawdzamy węzeł w rejonie.
[09.03 09:00] Serwis LEZMAN: Problem usunięty — wymieniliśmy moduł SFP. Proszę sprawdzić.
[09.03 09:45] Jan Kowalski: Działa, dziękuję!
[09.03 10:00] Serwis LEZMAN: Zamykamy zgłoszenie. Pozdrawiamy!
```

b) Po wysłaniu nowego zgłoszenia przez modal — **pojawia się na liście** ze statusem "🔴 Nowe" i losowym ID (#1026).

c) Dodaj **badge z liczbą** aktywnych zgłoszeń w sidebar nav (jeśli > 0).

### 2.5 Speedtest — dodaj animację wyniku

Obecny stan: przycisk START istnieje.

Po kliknięciu START — uruchom **mockową animację**:
1. 0-2s: "Łączenie z serwerem..." (pulsujący krąg)
2. 2-4s: "Mierzenie prędkości pobierania..." (animowany progress od 0 do 148)
3. 4-6s: "Mierzenie prędkości wysyłania..." (animowany progress od 0 do 47)
4. 6s: Wyniki — Pobieranie: **148 Mb/s** | Wysyłanie: **47 Mb/s** | Ping: **8 ms**
5. Pod wynikami: "Twój pakiet gwarantuje 150/50 Mb/s ✅ Prędkość w normie"
6. Dodaj wynik do historii testów z aktualną datą/godziną

```tsx
const runSpeedtest = () => {
  setTesting(true);
  setPhase('connecting');
  setTimeout(() => setPhase('download'), 2000);
  setTimeout(() => setPhase('upload'), 4000);
  setTimeout(() => {
    setTesting(false);
    setResults({ download: 148, upload: 47, ping: 8 });
    addToHistory({ download: 148, upload: 47, ping: 8, date: new Date() });
  }, 6000);
};
```

### 2.6 Profil — napraw "Zapisz zmiany" i "Zmień hasło"

Obie akcje powinny pokazywać **toast po kliknięciu**:

```tsx
// Po kliknięciu "Zapisz zmiany":
showToast('✅ Dane zostały zaktualizowane', 'success');

// Po kliknięciu "Zmień hasło" (jeśli nowe hasło = potwierdzenie):
showToast('✅ Hasło zostało zmienione', 'success');

// Jeśli hasła się nie zgadzają:
showToast('❌ Hasła nie są identyczne', 'error');
```

### 2.7 Toast system — globalny

Jeśli nie ma systemu toastów — dodaj prosty:

```tsx
// ToastContext lub prosty komponent:
// - pojawia się w prawym dolnym rogu
// - znika po 3 sekundach
// - warianty: success (zielony), error (czerwony), info (niebieski)
```

---

## TASK 3 — Uzupełnienia Panelu Admina

### 3.1 Brakujące sekcje admina

Obecny stan: dashboard (4 karty + ostatnie zapytania + tickety), CMS treści (promocje/cennik/banery).

**Brakuje:** Zapytania (pełna lista), Zgłoszenia (pełna lista), Klienci.

Sprawdź czy te route'y istnieją: `#/admin/inquiries`, `#/admin/tickets`, `#/admin/clients`.

Jeśli nie istnieją — zbuduj:

### 3.2 Admin — Zapytania kontaktowe (/admin/inquiries)

```
Tabela z kolumnami:
| Data | Imię i Nazwisko | Telefon | Adres | Pakiet | Status | Akcje |

Mock dane (5 wierszy):
- 04.04.2026 | Anna Nowak | 601 111 222 | ul. Kościuszki 5, Leżajsk | Światłowód 150/50 | 🔴 Nowe | [Oddzwoń] [✓]
- 04.04.2026 | Piotr Wiśniewski | 602 333 444 | ul. Piłsudskiego 12, Leżajsk | Internet Radiowy | 🔴 Nowe | [Oddzwoń] [✓]
- 03.04.2026 | Maria Kowalczyk | 603 555 666 | ul. Słowackiego 3/7, Leżajsk | Światłowód 250/50 | 🔴 Nowe | [Oddzwoń] [✓]
- 02.04.2026 | Tomasz Zieliński | 604 777 888 | ul. Mickiewicza 8, Leżajsk | Światłowód 150/50 | ✅ Załatwione | —
- 01.04.2026 | Katarzyna Maj | 605 999 000 | ul. Rejtana 22, Leżajsk | IPTV + Internet | ✅ Załatwione | —

Przyciski akcji:
- [Oddzwoń] — kopia numeru do schowka + toast "Numer skopiowany"
- [✓] — zmienia status na "Załatwione" (inline update)

Nad tabelą: filtr "Wszystkie | Nowe (3) | Załatwione"
Nad tabelą: licznik "3 nieobsłużone zapytania"
```

### 3.3 Admin — Zgłoszenia supportowe (/admin/tickets)

```
Tabela z kolumnami:
| ID | Klient | Problem | Priorytet | Status | Data | Akcje |

Mock dane (4 wiersze):
- #1025 | Marek Jabłoński | Brak internetu od rana | 🔴 Pilny | 🟡 W realizacji | 04.04.2026 | [Szczegóły] [Zamknij]
- #1024 | Jan Kowalski | Spadek prędkości wieczorami | Normalny | ✅ Rozwiązane | 08.03.2026 | [Szczegóły]
- #1019 | Jan Kowalski | Router WiFi 5GHz | Normalny | ✅ Rozwiązane | 15.01.2026 | [Szczegóły]
- #1010 | Barbara Nowak | Brak sygnału TV | Normalny | ✅ Rozwiązane | 02.12.2025 | [Szczegóły]

Kliknięcie [Szczegóły] → modal z historią komentarzy (tak samo jak w portalu klienta)
Kliknięcie [Zamknij] → zmienia status na "✅ Rozwiązane"
```

### 3.4 Admin — Lista klientów (/admin/clients)

```
Nad tabelą: wyszukiwarka (search input), licznik "247 aktywnych klientów"

Tabela z kolumnami:
| Nr klienta | Imię i Nazwisko | Adres | Pakiet | Status | Data od | Akcje |

Mock dane (8 wierszy, wszystkie Leżajsk):
- 12345 | Jan Kowalski | ul. Mickiewicza 12/3 | Światłowód 150/50 | ✅ Aktywny | 01.03.2024 | [Szczegóły]
- 12344 | Anna Nowak | ul. Kościuszki 5 | Światłowód 250/50 | ✅ Aktywny | 15.01.2024 | [Szczegóły]
- 12343 | Piotr Wiśniewski | ul. Piłsudskiego 12 | Internet Radiowy | ✅ Aktywny | 03.11.2023 | [Szczegóły]
- 12342 | Maria Kowalczyk | ul. Słowackiego 3/7 | Światłowód 150/50 + IPTV | ✅ Aktywny | 20.08.2023 | [Szczegóły]
- 12341 | Tomasz Zieliński | ul. Mickiewicza 8 | Światłowód 150/50 | ✅ Aktywny | 10.05.2023 | [Szczegóły]
- 12310 | Barbara Nowak | ul. Rejtana 22 | Światłowód 150/50 + IPTV | ✅ Aktywny | 02.03.2022 | [Szczegóły]
- 12285 | Marek Jabłoński | ul. Sobieskiego 7 | Światłowód 250/50 | ✅ Aktywny | 15.01.2021 | [Szczegóły]
- 10001 | Zbigniew Kowal | ul. Targowa 3 | Internet Radiowy | ⚫ Nieaktywny | 12.03.2019 | [Szczegóły]

Wyszukiwarka: filtruje po nazwisku lub numerze klienta (live, bez submita)
```

### 3.5 Admin — CMS (wow moment dla prezentacji)

Obecny stan: zakładki Promocje / Cennik / Banery — sprawdź czy działają.

**Kluczowy element demo:** zmiana ceny pakietu w CMS powinna **natychmiast** aktualizować cennik na stronie głównej.

Jeśli nie ma tej funkcjonalności — zaimplementuj przez React Context lub Zustand:

```tsx
// Globalny store cen (uproszczony przykład):
interface PriceStore {
  radio: number;      // domyślnie 40
  fiber150: number;   // domyślnie 40
  fiber250: number;   // domyślnie 60
  setPrices: (prices: Partial<PriceStore>) => void;
}

// W CMS admin — edytowalny input:
<input
  type="number"
  value={prices.fiber150}
  onChange={(e) => setPrices({ fiber150: Number(e.target.value) })}
/>

// Na stronie głównej — wyświetla aktualną cenę ze store:
<span>{prices.fiber150} zł/mies</span>
```

Dodaj przycisk **"Zapisz i opublikuj"** w CMS z toastem: `✅ Zmiany opublikowane na stronie głównej`.

Dodaj zakładkę **"Hero"** w CMS obok Promocji/Cennika/Banerów:
```
Pola edytowalne:
- Headline: [Szybki Internet dla Leżajska] (input)
- Subheadline: [Światłowód i internet radiowy. Działamy od 1994 roku.] (input)
- [Zapisz i opublikuj]
```

---

## TASK 4 — Formularz kontaktowy 3-krokowy (strona główna)

Obecny stan: jednoetapowy prosty formularz w sekcji contact.

Zastąp go **wizard 3-krokowym** z paskiem postępu:

```
[● Twoje dane] — [○ Adres] — [○ Szczegóły]
```

### Krok 1 — Twoje dane:
- Imię i nazwisko * (input text)
- Numer telefonu * (input tel, walidacja: 9 cyfr)
- Email (input email, opcjonalny)
- Przycisk: "Dalej →" (disabled jeśli brak wymaganych pól)

### Krok 2 — Twój adres:
- Ulica * (input text)
- Numer domu/mieszkania * (input text)
- Miejscowość * (input text, defaultowo "Leżajsk")
- Info box: "Sprawdzamy zasięg w Twoim rejonie. W przypadku braku zasięgu — poinformujemy Cię o planach rozbudowy."
- Przyciski: "← Wstecz" | "Dalej →"

### Krok 3 — Szczegóły:
- Dropdown: Który pakiet Cię interesuje?
  - "Internet Radiowy 20/4 Mb/s — 40 zł/mies"
  - "Światłowód 150/50 Mb/s — 40 zł/mies"
  - "Światłowód 250/50 Mb/s — 60 zł/mies"
  - "Telewizja IPTV (z pakietem internetowym)"
  - "Nie wiem, doradzcie mi"
- Checkbox: "Interesuje mnie również telewizja IPTV"
- Radio: Kiedy możemy zadzwonić?
  - Rano (8:00–12:00)
  - Południe (12:00–16:00)
  - Wieczór (16:00–20:00)
- Textarea: Dodatkowe informacje (opcjonalnie, max 300 znaków)
- Przyciski: "← Wstecz" | "Wyślij zapytanie ✓"

### Po wysłaniu:
Zamień formularz na **ekran sukcesu**:
```
✅
Dziękujemy za zapytanie!
Skontaktujemy się z Tobą do końca dnia roboczego.

Jan Kowalski | 601 234 567 | Światłowód 150/50 Mb/s

[Wyślij kolejne zapytanie]
```

---

## TASK 5 — Poprawki UX strony głównej

### 5.1 Navbar — link "Zaloguj się"
Sprawdź czy link nawigacyjny "Zaloguj się" w navbarze prowadzi do `#/portal/login` i działa.

### 5.2 Sekcja hero — zamień placeholder telefonu
`+48 17 XXX XX XX` → `+48 17 240 00 00`

### 5.3 Sekcja opinions — dodaj opinie klientów
Dodaj nową sekcję między "Dlaczego LEZMAN" a IPTV:

```
Tytuł: "Co mówią nasi klienci?"

Karta 1:
"Używam internetu od Lezmana od ponad 8 lat. Zawsze szybka reakcja na zgłoszenia,
nigdy nie czekałem dłużej niż 24 godziny."
— Piotr W., klient od 2016 r. ⭐⭐⭐⭐⭐

Karta 2:
"Przeszedłem z Orange i różnica jest kolosalna. Cena niższa, a jakość lepsza.
Polecam każdemu w Leżajsku."
— Tomasz K., klient od 2022 r. ⭐⭐⭐⭐⭐

Karta 3:
"Instalacja w jeden dzień, zero problemów. Technicy przyjeżdżają punktualnie
i tłumaczą wszystko po ludzku."
— Anna M., klientka od 2023 r. ⭐⭐⭐⭐⭐
```

Layout: 3 karty w wierszu (responsywnie: 1 kolumna na mobile).
Styl: dark card, cudzysłów w akcentowym kolorze, gwiazdki żółte.

### 5.4 Mapa zasięgu — usuń linki Leaflet attribution
Leaflet pokazuje link do leafletjs.com i CARTO w prawym dolnym rogu mapy.
To wygląda nieprofesjonalnie w prezentacji. Ustaw `attributionControl: false` przy inicjalizacji mapy.

---

## TASK 6 — Dodatkowe wodotryski (jeśli zostanie czas)

### 6.1 Admin — "Live preview" zmiany ceny
Gdy admin zmienia cenę w CMS, show real-time preview jak wygląda karta pakietu po zmianie (miniatura obok inputa).

### 6.2 Portal — sekcja "Awarie w mojej okolicy"
Wzorowane na Netii. Prosta sekcja na dashboardzie:
```
🟢 Brak awarii w Twoim rejonie
Ostatnia weryfikacja: dzisiaj 08:00
```
Toggle na `🔴 Planowana przerwa techniczna: 10.04.2026, godz. 02:00–04:00` (mock toggle w admin CMS).

### 6.3 Portal — "Zaproś znajomego"
Nowa zakładka w sidebar portalu:
```
Poleć LEZMAN znajomemu i zyskaj miesiąc internetu za darmo!

Twój unikalny link:
[https://lezajski.net/polecam/JanK12345] [Kopiuj]

Twoje polecenia: 0
Przyznane rabaty: 0 miesięcy
```

---

## DANE TECHNICZNE

### Credentials (FE hardcoded):
| Rola | Login | Hasło |
|---|---|---|
| Portal klienta | `klient@lezman.pl` | `demo2026` |
| Panel admina | `admin` | `lezman2026!` |

### SessionStorage keys:
- `lezman_portal_auth` = `'true'` — czy zalogowany w portalu
- `lezman_admin_auth` = `'true'` — czy zalogowany w adminie

### Routing (HashRouter):
```
/                       strona główna
/portal/login           logowanie portal
/portal/dashboard       dashboard klienta
/portal/services        moje usługi
/portal/invoices        faktury
/portal/support         zgłoszenia
/portal/speedtest       test prędkości
/portal/profile         profil
/admin/login            logowanie admin
/admin/dashboard        dashboard admin
/admin/inquiries        zapytania kontaktowe
/admin/tickets          zgłoszenia supportowe
/admin/content          CMS (promocje/cennik/banery/hero)
/admin/clients          lista klientów
```

### Deploy:
```bash
# Po każdej zmianie:
git add -am "fix: [opis zmiany]"
git push origin main
# GitHub Actions automatycznie deploye na gh-pages
```

---

## KOLEJNOŚĆ WYKONANIA

1. **BUG-1 + BUG-2** — naprawa logowania i persystencji auth (bez tego demo nie działa)
2. **BUG-3** — podmiana numeru telefonu
3. **TASK 3.2 + 3.3 + 3.4** — brakujące sekcje admina (zapytania, zgłoszenia, klienci)
4. **TASK 3.5** — CMS wow moment (live price update)
5. **TASK 2.5** — animacja speedtest
6. **TASK 2.4** — szczegóły zgłoszenia + historia komentarzy
7. **TASK 4** — formularz 3-krokowy
8. **TASK 5.3** — sekcja opinii klientów
9. **TASK 2.6** — toast system + feedback na profilowych akcjach
10. **TASK 6** — wodotryski jeśli zostanie czas

---

## WERYFIKACJA PO KAŻDYM KROKU

Po naprawie BUG-1 przetestuj:
1. Wejdź na `#/portal/login`
2. Kliknij w pole Login, wpisz `klient@lezman.pl`
3. Kliknij w pole Hasło, wpisz `demo2026`
4. Kliknij "Zaloguj się"
5. Powinnaś być na `#/portal/dashboard`
6. Odśwież stronę (F5) — powinnaś nadal być na dashboard (nie na login)

Po naprawie CMS przetestuj:
1. Zaloguj do admina
2. Wejdź na Treści (CMS) → Cennik
3. Zmień cenę Światłowód START z 40 na 35
4. Kliknij "Zapisz i opublikuj"
5. Otwórz stronę główną w nowej karcie
6. Sekcja pakietów powinna pokazywać 35 zł

---

*Wersja: 1.1 | Data audytu: 4 kwiecień 2026 | Na podstawie: MCP browser audit + Netia portal review*
