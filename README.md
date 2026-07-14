# The Game of Superheroes
**Autori**  
Popescu Andrei si Girbaciu Dragos

## Abstract
The Game of Superheroes este o aplicație web educațională care sprijină adolescenții în dezvoltarea cunoștințelor prin intermediul unei experiențe interactive plină de supereroi, misiuni și provocări tematice. Aplicația oferă utilizatorilor diverse quiz-uri educaționale organizate pe niveluri de dificultate (easy, medium, hard) și permite urmărirea progresului prin intermediul unui sistem de scoruri și clasament global.

## Introducere
Scopul acestei aplicații web este de a oferi utilizatorilor, printr-o interfață user-friendly, o oportunitate de învățare interactivă și distractivă. În timpul creării unui cont, utilizatorul își poate configura profilul, adăugându-și numele, username-ul, țara și ocupația.

Prin intermediul platformei, utilizatorul poate să participe la quiz-uri și să își testeze cunoștințele. După ce un quiz a fost completat, scorul va fi memorat și utilizatorul va apărea într-un clasament global, motivându-l să continue să învețe și să îmbunătățească performanța.

## Structura

### 3.1 HTML
HyperText Markup Language (HTML) este un limbaj de marcare utilizat pentru crearea paginilor web ce pot fi afișate într-un browser (sau navigator). Scopul HTML este mai degrabă prezentarea informațiilor – paragrafe, fonturi, tabele s.a.m.d. – decât descrierea semanticii documentului.

### 3.2 CSS
CSS (Cascading Style Sheets) este un standard pentru formatarea elementelor unui document HTML. Stilurile se pot atașa elementelor HTML prin intermediul unor fișiere externe sau direct în cadrul documentului HTML.

### 3.3 JavaScript
JavaScript (JS) este un limbaj de programare orientat obiect bazat pe conceptul prototipurilor. Este folosit mai ales pentru introducerea unor funcționalități în paginile web, codul JavaScript din aceste pagini fiind rulat de către browser.
Proiectul conține module JavaScript pentru gestionarea quiz-urilor și interacțiunii cu utilizatorul.

### 3.4 NodeJS
Node.js este un mediu de execuție JavaScript de fundal multiplatformă cu sursă deschisă, care rulează pe motorul V8 și execută cod JavaScript în afara unui navigator web.
Pentru a putea fi rulat, trebuie instalate dependențele ("npm install") și pentru a porni serverul, se folosește comanda "npm start".

### 3.5 MongoDB
MongoDB este o bază de date NoSQL open-source orientată pe documente. Această bază de date beneficiază de suport din partea companiei MongoDB Inc. Baza de date The Game of Superheroes conține colecțiile "users", "quizzes_en", "quizzes_ro" și "userScores".

### 3.6 GitHub
GitHub este un serviciu de găzduire web pentru proiecte de dezvoltare a software-ului care utilizează sistemul de control al versiunilor Git.

## Interfața Aplicației

### 4.1 Home
Utilizatorul trebuie să fie autentificat pentru a avea acces la funcționalitățile site-ului. Ulterior autentificării, utilizatorul va avea acces la quiz-uri educaționale, va avea opțiunile de a se deconecta (Logout) – fiind redirecționat către pagina de login sau de a vizualiza clasamentul global.
Pagina beneficiază de un design responsive, navbar-ul fiind strâns într-un "hamburger" – vizibil doar prin apăsarea butonului.

### 4.2 Quizzes
Pagina Quizzes ne oferă un "meniu" cu toate quiz-urile disponibile pe site aranjate pe niveluri de dificultate (easy, medium, hard). Fiecare quiz afișează și punctajul obținut de utilizatorul respectiv la acesta. Utilizatorii pot alege nivelul de dificultate dorit și să înceapă un quiz.

### 4.3 Quiz
Aceasta este pagina pentru fiecare quiz din proiectul nostru. Pagina este organizată într-un format interactiv cu întrebări și răspunsuri. Odată trimise răspunsurile, utilizatorul va primi un punctaj, în funcție de câte răspunsuri corecte a avut și de timpul petrecut. Sistemul de punctaj include bonusuri pentru timp și multiplicatori pentru dificultate.

### 4.4 Register
Pe pagina de register, utilizatorul va trebui să completeze cele 7 câmpuri (FirstName, LastName, Username, Country, Occupation, Email, Password) pentru a-și crea contul. Câmpurile trebuie neapărat completate, altfel va apărea o eroare care reamintește utilizatorului că acele câmpuri nu trebuie omise. Odată ce toate câmpurile sunt completate, utilizatorul va apăsa pe butonul de Register unde va fi redirecționat pe pagina de Login.

### 4.5 Login
Pe pagina de login, utilizatorul are posibilitatea de a se loga pe contul său care a fost creat pe pagina de Register. Cele două câmpuri (Email, Password), asemănător paginii de Register, trebuie să fie completate, altfel clientul va fi atenționat că acele câmpuri nu trebuie lăsate goale și butonul nu va funcționa. Dacă utilizatorul nu are un cont, atunci va apăsa pe butonul de go to Register pentru a-și crea unul, altfel va apăsa pe butonul de Login iar, dacă informațiile din form sunt corecte cu cele salvate din baza de date, atunci el va fi redirecționat pe pagina de Home.

### 4.6 Profile
Pagina profile ne prezintă numele utilizatorului, username-ul, ocupația și țara sa de proveniență. 

### 4.7 About
Pe pagina about este o scurtă descriere a site-ului, misiunea acestuia și informații de contact pentru suport.

### 4.8 Leaderboard
Sistemul de clasament global afișează utilizatorii cu cele mai bune scoruri, motivând competiția și învățarea continuă. Clasamentul este actualizat în timp real și poate fi vizualizat pe pagina principală.

## Concluzie

The Game of Superheroes reprezintă o platformă educațională modernă care combină învățarea cu distracția prin intermediul unor quiz-uri interactive și un sistem de gamification. Aplicația oferă o experiență personalizată pentru fiecare utilizator și îi motivează să continue să învețe prin sistemul de clasament și scoruri. 
