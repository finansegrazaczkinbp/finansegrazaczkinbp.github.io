class GameController {
    constructor() {
        // Baza raportów edukacyjnych przypisanych do data-id w statycznym HTML
        this.scanReports = {
            'brutto': "STATUS UCZNIA I PIT-0: Ponieważ masz mniej niż 26 lat i status ucznia/studenta, jesteś zwolniony z podatku PIT i składek ZUS. Twoja kwota brutto jest równa kwocie netto! Dostajesz całe 5000 zł na rękę.",
            'kara': "KARY UMOWNE: Zawsze czytaj regulamin w całości! Na umowie zlecenie Zleceniodawca może nałożyć kary finansowe. Na tradycyjnej umowie o pracę (UoP) pracownik jest znacznie lepiej chroniony przez kodeks pracy.",
            'probny': "PRACA ZA DARMO: Zgodnie z polskim prawem, nie ma czegoś takiego jak bezpłatny dzień próbny! Za czas spędzony w pracy z polecenia pracodawcy zawsze należy się wynagrodzenie. To częsta sztuczka na pozyskanie darmowej siły roboczej.",
            'koperta': "SZARA STREFA: Wydaje się to kuszące, ale jest to pułapka! Jeśli pracodawca Cię oszuka, nie masz dowodu, ile miał Ci zapłacić. Dodatkowo pozbawiasz się zdolności kredytowej i płacisz mniejsze składki na wypadek choroby oraz emeryturę.",
            'dzielo': "BRAK UBEZPIECZENIA: Umowa o dzieło (w przeciwieństwie do zlecenia) nie podlega pod składki zdrowotne. Jeśli opierasz się wyłącznie na takiej umowie i zachorujesz, za ewentualny pobyt w szpitalu zapłacisz potężne pieniądze z własnej kieszeni!",
            'zbiorowa': "ODPOWIEDZIALNOŚĆ MATERIALNA/ZBIOROWA: Jeśli podpiszesz dokument dotyczący odpowiedzialności za mienie powierzone z takimi klauzulami, szef będzie mógł potrącać z Twojej wypłaty pieniądze za towar, który ukradł ktoś inny!",
            'phish-olx': "PHISHING SPRZEDAŻOWY: Śmiertelne zagrożenie! To nie jest link do InPostu - to strona oszusta stworzona tylko po to, byś po kliknięciu podał login i hasło do banku, myśląc, że logujesz się aby 'odebrać' płatność. Złota zasada: Nigdy nie klikaj w linki do płatności podsyłane przez obcych na czacie w trakcie sprzedaży!",
            'blik': "KRADZIEŻ KONTA (OSZUSTWO NA BLIK): To plaga! Ktoś włamał się na konto znajomego i udaje go. Jeśli wyślesz kod BLIK i go zatwierdzisz, oszust wypłaci od razu pieniądze w bankomacie na drugim końcu kraju. Zawsze dzwoń do tej osoby po otrzymaniu takiej pilnej prośby!",
            'kwota': "SOCJOTECHNIKA (NISKA KWOTA): Oszuści celowo podają kwoty 1-2 zł. Twój mózg uznaje, że 'dla tak drobnej kwoty szkoda ryzykować odłączenie' prądu i pod presją stresu działasz bez zastanowienia.",
            'link': "FAŁSZYWA BRAMKA: Link, tak samo jak na OLX, jest spreparowany pod atak phishingowy, abyś zalogował się fałszywą stroną do banku. Firmy energetyczne podają zazwyczaj dedykowany numer rachunku w powiadomieniu listowym lub we własnej, oficjalnej aplikacji.",
            'formularz': "UKRYTE KANAŁY KONTAKTU: Nierzadko jedyną formą kontaktu z fałszywym sklepem jest niedziałający formularz kontaktowy. Prawdziwe sklepy oferują bezpośredni e-mail z własną domeną, infolinię telefoniczną i adres siedziby.",
            'nip': "FIRMA-WIDMO: Kłamstwo w żywe oczy! Legalnie operujący w Polsce sklep internetowy ma BEZWZGLĘDNY obowiązek podać na stronie nr NIP, REGON i adres fizyczny centrali firmy. Jeśli tego nie ma, po opłaceniu towaru paczka nigdy do Ciebie nie dotrze.",
            'pump': "PUMP AND DUMP (NAGANIANIE): To nagminne oszustwo giełdowe. Influencer na samym początku ładuje do swojego portfela miliony tokenów za ułamek grosza. Następnie 'nagania' fanów i społeczność, by masowo kupowali, podbijając cenę na giełdzie (Pump). Kiedy jego portfel wykazuje np. x10 zysku, cichaczem sprzedaje wszystko zrzucając cenę z powrotem do zera (Dump) – i zostawia naiwnych obserwatorów z bezwartościową walutą.",
            'gwiazdka': "WARUNEK AKTYWNOŚCI: Konto jest promowane jako całkowicie darmowe, ale 'gwiazdka' oznacza ukryty haczyk w regulaminie TOiP (Tabela Opłat i Prowizji). Jeśli zapomnisz w danym miesiącu zrobić kartą np. 5 wymaganych transakcji na określoną kwotę, bank automatycznie zaksięguje na koncie minusowe saldo za 'obsługę' (np. 15 zł). Zawsze czytaj detale pod gwiazdką!",
            'kredyt': "CUDZE PIENIĄDZE (PUŁAPKA DŁUGU): Karta debetowa korzysta bezpośrednio z Twoich zapracowanych pieniędzy zgromadzonych na koncie (jak wypłata w bankomacie). KARTA KREDYTOWA to produkt, przy którym na każdy zakup pożyczasz pieniądze z banku (kredytujesz się). Jeśli spóźnisz się z uregulowaniem jej choćby o jeden dzień po wymaganym terminie (tzw. Grace Period), włączy się mechanizm opresyjnych i gigantycznych odsetek od obrotu!",
            'dcc': "PUŁAPKA DCC (Dynamic Currency Conversion): Zagraniczny operator terminala w sklepie zawsze zachęca do wybrania Twojej macierzystej waluty (PLN), obiecując 'stały gwarantowany kurs'. W praktyce ustala on bandycki kurs z prowizjami dochodzącymi do 10-15%. ZAWSZE będąc za granicą na terminalu wybieraj walutę lokalną państwa, w którym się znajdujesz (np. Euro, Funt, Kuny), pozwalając Twojemu bankowi na znacznie uczciwsze przewalutowanie.",
            'lokata': "MATEMATYKA REKLAMOWA: To gigantyczne '8% z reklamy' obowiązuje w skali całego ROKU. Skoro lokata zakłada tylko 3 miesiące trwania, realnie dostaniesz ćwiartkę tego oprocentowania (czyli 2%). Zatem zamiast sugerowanych zysków, np. z 10 000 zł wyciągniesz tylko 200 zł, od których w dodatku państwo zabierze Ci jeszcze Podatek Belki (19%). Reklamy kłamią licząc na to, że klientowi myli się procent roczny z miesięcznym.",
            'dark': "DARK PATTERNS: To tzw. zwodnicze interfejsy. Twórcy celowo ukrywają przycisk rezygnacji poprzez wkomponowanie go w tło, korzystając z bardzo małej czcionki i dezorientujących kolorów. Ma to jeden cel: abyś zirytowany i zagubiony zapisał się na darmowy dostęp próbny (trial), podpiął kartę i za miesiąc zapomniał anulować drogą subskrypcję!",
            'gwarancja': "ILUZJA OCHRONY GWARANCYJNEJ: Przedłużone gwarancje oferowane w marketach RTV/AGD (czy to w koszyku w sklepie internetowym, czy przymusowo wciskane przez sprzedawców) to jeden z najbardziej lukratywnych biznesów dla sklepów. Ich OWU (Ogólne Warunki Ubezpieczenia) aż roją się od wykluczeń, np. odrzuceń wskutek 'umieszczenia urządzenia w ryzykownym otoczeniu' bądź 'zaniedbania użytkownika'.",
            'drop': "DROPSHIPPING (POŚREDNICTWO Z CHIN): Prestiżowo wyglądający na TikToku i Instagramie sklep lifestylowy to zazwyczaj tylko sprytna powłoka marketingowa. Tacy sprzedawcy nie mają własnego towaru. Gdy kupujesz na ich stronie produkt za 80 zł, oni podpinają Twoje pieniądze i automatycznie zamawiają go sobie za 12 zł z AliExpress, wpisując po prostu Twój adres. Dostajesz produkt z Chin z 2-miesięcznym opóźnieniem, finansując jedynie ogromną marżę dla pośrednika.",
            'prog': "EFEKT DARMOWEJ WYSYŁKI: Iluzja racjonalnej oszczędności finansowej. Sklepy z premedytacją ustawiają darmową wysyłkę na przykład od 200 zł, podczas gdy przedmioty z Twojego koszyka kosztują domyślnie 175 zł. Mózg by 'nie stracić na opłacie za kuriera', nakazuje Ci wrzucenie dodatkowych, nic nieznaczących kabli za 25 zł by przekroczyć próg ratunkowy. Matematycznie wychodzisz na tym 10 zł do tyłu nadwyrężając swój budżet bez powodu.",
            'timer': "FOMO (Ciągła Presja Czasu): Ten wielki krzykliwy timer jest po prostu zaprogramowany w skrypcie sklepu tak, by cofał się o 15 minut przy każdym odświeżeniu witryny. Ma za zadanie wywołać tzw. strach przed przegapieniem okazji i wymusić całkowicie nieracjonalny, szybki zakup pod wpływem pulsującego licznika.",
            'opinie1': "WYFARMIANE OPINIE BOTÓW: Wystawienie 5 recenzji z samymi zachwytami z powtarzalnymi ogólnikami typu 'rewelacyjna sprawa' oraz pochodzących często z tego samego dnia to żelazny dowód oszustwa. Właściciel najpewniej wykupił hurtowo fałszywe profile za grosze aby sztucznie oszukać pozycje swojego produktu w rankingach wizualnych wyszukiwarki towarów.",
            'opinie2': "SZTUCZNY TŁUM: Taki sam wzór podejrzanie równej daty przy wielu zachwycających się rzekomo użytkownikach sklepu nie jest przypadkiem. Algorytmy sprzedażowe korzystają z API botów i sieci prywatnych celem wypchnięcia niszowego sprzedawcy na sam szczyt popularności kosztem dezinformacji kupujących go konsumentów.",
            'odstepne': "CZYNSZ ADMINISTRACYJNY DO WSPÓLNOTY: W wielu z przypadków np. '1600' napisane z pomocą dużego fontu ogłoszenia to pieniądze płacone wyłącznie do kieszeni samego inwestora (wynajmującego odstępne). Przy podpisaniu dodane nam zostanie bez ostrzeżenia kolejne 800 zł opłat tzn. czynszu administracyjnego do spółdzielni za ogrzewanie zimą i wywóz śmieci z góry. CZYTAJ CAŁOŚĆ OPISU DOKŁADNIE.",
            'kaucja': "KAUCJA ZABEZPIECZAJĄCA ZWROTNA: Normalna prawna i rozsądna procedura. Właściciel słusznie wymaga od Ciebie zdeponowania równowartości jednej bądź większej miesięcznej wpłaty na wypadek gdybyś zniszczył cenne wyposażenie bez zamiaru zrekompensowania go we wzywaniu. Jest to bezpieczna i absolutnie przymusowo zwracana kwota po poprawnym, nienaruszonym regulaminowo cyklu opuszczenia i przepisowego oddania kluczy w terminie miesięcznym.",
            'protokol': "PROTOKÓŁ ZDAWCZO-ODBIORCZY: Najważniejsza prawnie kartka papieru na której wchodzisz z walizkami w porozumienie mieszkaniowe! Obowiązkowo musisz dokładnie obfotografować mieszkanie oraz wydać stanowcze wnioski w dopisywaniu usterek zastanych, jeszcze przed dniem rozpoczęcia nocowania w obiekcie, spisując nawet pęknięte szyby w piekarniku. Bez uwag właściciel dopisze ci koszta przy odbiorze i ułamkiem pomniejszy Twoją własną Kaucję.",
            'okreslony': "PUŁAPKA CZASU OKREŚLONEGO W KODEKSIE: Wedle żelaznych przepisów cywilnego prawa w kraju przy standardowej najemnej umowie jeśli podpiszesz deklarację na terminie określonym (12 okrągłych miesięcy) i nie wpiszesz ratunkowych punktów 'Z możliwością ewakuacji', to Twoje opuszczanie za 5 miesięcy w trakcie roku akademickiego staje się bezprawne i bezskuteczne z wyroku egzekucji sędziego cywilnego dla komornika i jesteś zmuszany finansować pusty i niezamieszkały czynsz aż do samego finiszu w lecie.",
            'okazjonalny': "NAJEM OKAZJONALNY: Nie jest oszustwem a całkowicie regulowanym kodeksami postępowaniem zapewniającej spokój dla inwestorów z domami – to najem w którym przy udziale zaufanych i ubezpieczających notariuszy staje się faktem na wyższym etapie ochrony praw rynkowych w miastach wojewódzkich gwarantując zrzeczenie od lokatorstwa narzucającego roszczenia uciążliwymi prawnymi blokadami przed chciwością wywłaszczenia posiadaczy z braku wnoszenia zapłat. Dla zgłoszenia wskazujemy wolny ratunkowy wyznaczony lokal adresowy wycofania gdzie wracamy prawnie bez komplikacji sądowych wyrzuconej przymusowo ułomności na wyrok gdy tracimy spłacalność wynajmujących z rąk przymusowej.",
            'gotowka': "BRAK ŚLEDZENIA ORAZ PAPIERU (BRAK BEZSPORNYCH DOWODÓW FINANSOWYCH): Opłacanie niezwykle ogromnych dla jednostek młodzieżowych transzy z czynszów wyłacznie i bezwzględnie rzuconą po cichu ukradkiem gotówką u gospodarza bez kwitku za oddania z rąk z kwotą rodzi całkowite uległości wyparcia. Tych płatności wcale nie trzeba robić przy obecności obiektywów – ale u progu przed drzwiami obligatoryjnie nakazujesz inwestorom podbicie stemplowanej pieczęci na bloczku asystenckim w postaci papierowego Kwitu Potwierdzającego Odebrane Wartości By Cię chronić historią wobec spornych windykacji na przyszłości."
        };

        this.quizQuestions = [
            {
                "question": "Dlaczego na umowie zleceniu, jeśli masz mniej niż 26 lat i status ucznia, dostajesz całą kwotę na rękę?",
                "answers": [
                    "Bo pracodawca opłaca dodatkowy podatek od studentów.",
                    "Bo wynagrodzenie jest wypłacane jako darowizna.",
                    "Ponieważ jesteś zwolniony z podatku PIT i składek ZUS, więc kwota brutto jest równa netto."
                ],
                "correctIndex": 2
            },
            {
                "question": "Jaka jest jedna z głównych różnic między umową zleceniem a umową o pracę (UoP) w kwestii regulaminu?",
                "answers": [
                    "Na umowie zleceniu zleceniodawca może nałożyć na Ciebie kary finansowe za błędy.",
                    "Umowa zlecenie chroni Cię przed zwolnieniem przez rok.",
                    "Na umowie o pracę nie ma urlopów wypoczynkowych."
                ],
                "correctIndex": 0
            },
            {
                "question": "Co polskie prawo mówi o tzw. bezpłatnych dniach próbnych w pracy?",
                "answers": [
                    "Są legalne, jeśli trwają maksymalnie 8 godzin.",
                    "Są dopuszczalne tylko w gastronomii.",
                    "Nie ma czegoś takiego – za czas spędzony w pracy z polecenia szefa zawsze należy się wynagrodzenie."
                ],
                "correctIndex": 2
            },
            {
                "question": "Dlaczego godzenie się na wypłatę części pieniędzy \"pod stołem\" (w kopercie) jest dla Ciebie groźne?",
                "answers": [
                    "Bo podatek dochodowy będzie wtedy pobrany podwójnie.",
                    "Bo pozbawiasz się dowodów na wypadek oszustwa, tracisz zdolność kredytową i opłacasz niższe składki.",
                    "Ponieważ grozi Ci za to konfiskata majątku przez ZUS."
                ],
                "correctIndex": 1
            },
            {
                "question": "Jakie jest największe ryzyko pracy wyłącznie w oparciu o umowę o dzieło?",
                "answers": [
                    "Brak możliwości wpisania jej do CV.",
                    "Taka umowa nie podlega pod składki zdrowotne, więc za pobyt w szpitalu zapłacisz potężne pieniądze z własnej kieszeni.",
                    "Nie możesz na niej zarobić więcej niż płaca minimalna."
                ],
                "correctIndex": 1
            },
            {
                "question": "Co oznacza zgoda na \"odpowiedzialność materialną/zbiorową\" podpisywana często w sklepach?",
                "answers": [
                    "Pracodawca pokrywa wszystkie koszty dojazdów pracowników.",
                    "Jesteś odpowiedzialny tylko za przedmioty, które sam fizycznie zniszczysz.",
                    "Szef będzie mógł potrącać z Twojej wypłaty pieniądze za towar, który ukradł ktoś inny (np. klient)."
                ],
                "correctIndex": 2
            },
            {
                "question": "Co powinieneś zrobić, gdy kupujący na czacie sprzedażowym podsyła Ci link, np. do InPostu, \"abyś odebrał zapłatę\"?",
                "answers": [
                    "Natychmiast go zignorować – to próba wyłudzenia danych logowania do banku (Phishing).",
                    "Kliknąć link i wpisać dane karty, by system szybko przelał pieniądze.",
                    "Zapytać kuriera, czy taki link jest poprawny."
                ],
                "correctIndex": 0
            },
            {
                "question": "Znajomy prosi Cię pilnie na Messengerze o kod BLIK. Co to najprawdopodobniej oznacza?",
                "answers": [
                    "Że banki mają awarię systemu przelewów.",
                    "Ktoś włamał się na jego konto. Należy zawsze najpierw zadzwonić do tej osoby, by potwierdzić prośbę.",
                    "Że znajomy robi dla Ciebie niespodziankę zakupową."
                ],
                "correctIndex": 1
            },
            {
                "question": "Dlaczego w fałszywych SMS-ach o odcięciu prądu oszuści często proszą o zapłatę zaledwie 1-2 zł?",
                "answers": [
                    "Ponieważ banki nie pobierają prowizji od tak małych kwot.",
                    "Aby uśpić Twoją czujność – mózg bagatelizuje \"drobną kwotę\" i pod presją stresu każe działać bez zastanowienia.",
                    "Bo tylko małe kwoty nie są weryfikowane przez urząd skarbowy."
                ],
                "correctIndex": 1
            },
            {
                "question": "W jaki sposób legalnie działające firmy energetyczne najczęściej informują o zaległościach?",
                "answers": [
                    "Rozsyłają skrócone linki do płatności masowo przez SMS.",
                    "Proszą o wysłanie kodu BLIK na numer telefonu firmy.",
                    "Podają dedykowany numer rachunku w oficjalnym powiadomieniu listowym lub we własnej, bezpiecznej aplikacji."
                ],
                "correctIndex": 2
            },
            {
                "question": "Jaka forma kontaktu na stronie internetowej sklepu powinna natychmiast wzbudzić Twoje podejrzenie o oszustwo?",
                "answers": [
                    "Obecność aktywnej infolinii telefonicznej.",
                    "Obecność wyłącznie niedziałającego formularza kontaktowego, bez podanego adresu e-mail i telefonu.",
                    "Linki do oficjalnych kont firmy na Instagramie i Facebooku."
                ],
                "correctIndex": 1
            },
            {
                "question": "Czego bezwzględnie brakuje w zakładce \"Kontakt\" sklepu będącego tzw. \"firmą-widmem\"?",
                "answers": [
                    "Obowiązkowego podania numeru NIP, REGON i fizycznego adresu centrali firmy.",
                    "Animowanych zdjęć sprzedawanych produktów.",
                    "Regulaminu zwrotów do 365 dni."
                ],
                "correctIndex": 0
            },
            {
                "question": "Na czym polega oszustwo giełdowe typu \"Pump and Dump\" promowane przez nieuczciwych influencerów?",
                "answers": [
                    "Na sprzedawaniu fanom bezwartościowych, fizycznych monet z logiem influencera.",
                    "Influencer kupuje token za grosze, nagania fanów, by wywindowali cenę w górę, a potem po cichu wszystko sprzedaje.",
                    "Na promowaniu legalnych i bezpiecznych akcji spółek technologicznych."
                ],
                "correctIndex": 1
            },
            {
                "question": "Co najczęściej ukrywa się pod małą \"gwiazdką\" w ofertach całkowicie \"darmowych\" kont bankowych dla młodych?",
                "answers": [
                    "Gwarancja braku opłat bez żadnych wymogów aż do 30. roku życia.",
                    "Obowiązek wykupienia drogiego ubezpieczenia podróżnego.",
                    "Ukryty warunek aktywności (np. musisz zrobić 5 transakcji kartą), bez którego bank pobierze miesięczną opłatę."
                ],
                "correctIndex": 2
            },
            {
                "question": "Jakie jest główne ryzyko posiadania i płacenia kartą KREDYTOWĄ w przeciwieństwie do debetowej?",
                "answers": [
                    "Wydajesz pieniądze pożyczone od banku, a w przypadku choćby dnia spóźnienia ze spłatą włączają się gigantyczne odsetki.",
                    "Pieniądze pobierane są bezpośrednio z Twoich oszczędności bez ostrzeżenia.",
                    "Tą kartą nie można wypłacać środków z żadnych bankomatów."
                ],
                "correctIndex": 0
            },
            {
                "question": "Jaką walutę powinieneś ZAWSZE wybierać na terminalu płatniczym, będąc na wakacjach za granicą?",
                "answers": [
                    "Polskiego złotego (PLN), żeby dokładnie widzieć, ile płacisz na miejscu.",
                    "Walutę lokalną kraju (np. Euro), pozwalając własnemu bankowi na uczciwsze przewalutowanie.",
                    "Dowolną walutę, ponieważ operator terminala zawsze liczy kurs sprawiedliwie po danych z NBP."
                ],
                "correctIndex": 1
            },
            {
                "question": "Lokata na 3 miesiące kusi wielkim napisem \"8%\". Ile zysku realnie zostanie naliczone przed opodatkowaniem?",
                "answers": [
                    "Ponieważ \"8%\" to stawka w skali roku, przez 3 miesiące zarobisz zaledwie czwartą część tej kwoty, czyli około 2%.",
                    "Zarobisz dokładnie 8% od przelanej na konto kwoty.",
                    "Bank pomnoży Twoje pieniądze razy osiem, jeśli nie wyjmiesz ich przed czasem."
                ],
                "correctIndex": 0
            },
            {
                "question": "Czym w cyfrowym świecie są tzw. \"Dark Patterns\" (zwodnicze interfejsy)?",
                "answers": [
                    "To złośliwe wirusy instalowane na dysku poprzez załączniki e-mail.",
                    "To techniki ukrywania przycisku anulowania subskrypcji, byś podpiął kartę i zapomniał zrezygnować z płatnej usługi.",
                    "To tryby czytania artykułów w nocy chroniące wzrok."
                ],
                "correctIndex": 1
            },
            {
                "question": "Dlaczego tak zwane \"przedłużone gwarancje\" sprzedawane w marketach to często marna inwestycja?",
                "answers": [
                    "Ponieważ przedłużają one okres działania urządzenia zaledwie o 2 tygodnie.",
                    "Zgodnie z prawem europejskim każda elektronika ma darmową dożywotnią ochronę.",
                    "Ich regulaminy (OWU) mają mnóstwo wykluczeń i sklep łatwo odrzuca roszczenia pod pretekstem \"zaniedbania użytkownika\"."
                ],
                "correctIndex": 2
            },
            {
                "question": "Na czym opiera się popularny w internecie model sprzedaży o nazwie Dropshipping?",
                "answers": [
                    "Na sprzedaży luksusowych towarów z wielkich polskich magazynów z gwarancją dostawy w 24 godziny.",
                    "Sklep nie ma własnego towaru – automatycznie kupuje go za Twoje pieniądze na chińskich portalach z olbrzymią marżą i ogromnym opóźnieniem w dostawie.",
                    "Na wymianie starych używanych produktów pomiędzy konsumentami."
                ],
                "correctIndex": 1
            },
            {
                "question": "Jaki jest prawdziwy cel \"Efektu Darmowej Wysyłki\" stosowanego przez e-sklepy?",
                "answers": [
                    "Wymuszenie na Tobie zakupu niepotrzebnej rzeczy, przez co nadwyrężasz budżet, aby uniknąć niskiej opłaty za kuriera.",
                    "Ochrona środowiska naturalnego poprzez optymalizację przesyłek.",
                    "Zabezpieczenie towarów przed zniszczeniem w transporcie."
                ],
                "correctIndex": 0
            },
            {
                "question": "Jaki mechanizm psychologiczny próbują wywołać agresywne i odliczające czas Timery (\"Jeszcze tylko 15 minut!\") na stronie produktu?",
                "answers": [
                    "Radość z brania udziału w loterii charytatywnej.",
                    "Chęć głębokiej i uważnej analizy parametrów sprzętu elektronicznego.",
                    "FOMO (strach przed przegapieniem okazji), zmuszając Cię pod presją do dokonania nieracjonalnego, nagłego zakupu."
                ],
                "correctIndex": 2
            },
            {
                "question": "Co jest najprostszą wskazówką, że opinie pod produktem zostały \"wyfarmione\" przez boty?",
                "answers": [
                    "Duża ilość rozbudowanych, negatywnych recenzji dodanych z autentycznymi zdjęciami.",
                    "Masowy wysyp 5-gwiazdkowych ocen z powtarzalnymi zachwytami, wystawionymi najczęściej tego samego dnia.",
                    "Opisy wskazujące na lekkie usterki, ale z poleceniem szybkiej wysyłki."
                ],
                "correctIndex": 1
            },
            {
                "question": "Po co algorytmy oszukujących sprzedawców korzystają z API botów i tworzą \"sztuczny tłum\"?",
                "answers": [
                    "Aby zabezpieczyć witrynę przed atakami hackerskimi typu DDoS.",
                    "Żeby system Google szybciej przetłumaczył sklep na inne języki.",
                    "Celem sztucznego wypchnięcia niszowego produktu na sam szczyt wyszukiwarek kosztem dezinformacji konsumentów."
                ],
                "correctIndex": 2
            },
            {
                "question": "Czego często nie uwzględniają ogłoszenia o wynajem pisane wielką czcionką typu \"Wynajmę za 1600 zł!\"?",
                "answers": [
                    "Że wspomniana kwota to zysk właściciela, do którego trzeba dodać tzw. czynsz administracyjny dla spółdzielni (np. za śmieci i wodę).",
                    "Prowizji od sprzedaży potrącanej przez notariusza w Urzędzie Skarbowym.",
                    "Kaucji bezwzględnie przepisywanej na lokatora w księgach wieczystych."
                ],
                "correctIndex": 0
            },
            {
                "question": "Jaka jest podstawowa i najważniejsza zasada dotycząca kaucji przy wynajmie mieszkania?",
                "answers": [
                    "Stanowi ona pierwszy bezzwrotny dochód dla właściciela lokalu po podpisaniu umowy.",
                    "Jest to bezpieczna, zwrotna opłata służąca naprawie szkód – wraca do Ciebie w 100%, jeśli oddasz mieszkanie w nienaruszonym stanie.",
                    "Przeznaczona jest wyłącznie na spłatę podatków na rzecz administracji państwowej."
                ],
                "correctIndex": 1
            },
            {
                "question": "Co jest głównym zadaniem \"Protokołu zdawczo-odbiorczego\" na starcie wynajmu?",
                "answers": [
                    "Skrupulatne opisanie ze zdjęciami usterek przed wniesieniem walizek, aby właściciel nie potrącił Ci z kaucji za zniszczenia byłych lokatorów.",
                    "Potwierdzenie Twoich dochodów, chroniące przed eksmisją przy braku wpłat.",
                    "Formalne założenie własnego konta na liczniki prądu elektrycznego bez pomocy dewelopera."
                ],
                "correctIndex": 0
            },
            {
                "question": "Z jakim ryzykiem wiąże się podpisanie umowy najmu na określony czas (np. rok) bez dopisania konkretnych powodów do wypowiedzenia?",
                "answers": [
                    "Czynsz będzie mógł rosnąć bez powiadomienia co 2 miesiące w zależności od inflacji giełdowej.",
                    "Jeśli opuścisz mieszkanie wcześniej, komornik może ściągać od Ciebie czynsz za pusty lokal aż do czasu zakończenia zawartej umowy.",
                    "Będziesz prawnie zobowiązany do kupienia całego wyposażenia mieszkania po roku."
                ],
                "correctIndex": 1
            },
            {
                "question": "Co jest największym elementem zabezpieczającym właściciela w \"Najmie Okazjonalnym\"?",
                "answers": [
                    "Przymus wskazania przez najemcę ratunkowego lokalu u notariusza, do którego można go błyskawicznie eksmitować bez wielomiesięcznych spraw w sądzie.",
                    "Możliwość odwiedzania studentów bez zapowiedzi w każdy weekend miesiąca przez gospodarzy.",
                    "Gwarancja wypłacania podwójnej kaucji administracyjnej przy podpisywaniu porozumienia."
                ],
                "correctIndex": 0
            },
            {
                "question": "Dlaczego nigdy nie powinieneś oddawać wielkich kwot za kaucję i czynsz właścicielowi \"po cichu\" do ręki?",
                "answers": [
                    "Ponieważ posiadanie kwoty wyższej niż dwa tysiące złotych bez ochrony jest niezgodne z bankowymi konwencjami w Europie.",
                    "Grozi za to areszt z powodu niezgłoszenia dochodów na komendzie policji.",
                    "Powoduje to brak jakichkolwiek bezspornych śladów i papierów na dokonanie transakcji, co ułatwi ewentualnemu oszustowi zignorowanie faktu Twojej wpłaty i żądanie pieniędzy ponownie."
                ],
                "correctIndex": 2
            }
        ];

        this.currentStageIndex = 0; // 0 oznacza ekran Intro
        this.totalStages = document.querySelectorAll('.stage-view').length - 1; // 24
        this.isScannerActive = false;

        // Elementy DOM
        this.dom = {
            body: document.body,
            stageTitle: document.getElementById('stage-title'),
            scannerBtn: document.getElementById('scanner-btn'),
            nextStageBtn: document.getElementById('next-stage-btn'),
            prevStageBtn: document.getElementById('prev-stage-btn'), // NOWY
            gameControls: document.getElementById('game-controls'),
            stageIndicator: document.getElementById('current-stage-display'),
            totalIndicator: document.getElementById('total-stage-display'),
            modal: document.getElementById('report-modal'),
            modalReportText: document.getElementById('report-text'),
            closeModalBtn: document.getElementById('close-modal-btn'),
            startGameBtn: document.getElementById('start-game-btn'), // WPROWADZENIE

            // Kursor
            customScanner: document.getElementById('custom-scanner'), // NOWY

            // Quiz
            quizSection: document.getElementById('quiz-section'),
            quizContainer: document.getElementById('quiz-container'),
            submitQuizBtn: document.getElementById('submit-quiz'),
            quizResult: document.getElementById('quiz-result'),
            retryExamBtn: document.getElementById('retry-exam-btn'),
            // Victory
            victorySection: document.getElementById('victory-section'),
            gameHeader: document.querySelector('.game-header')
        };

        this.init();
    }

    init() {
        this.dom.totalIndicator.textContent = this.totalStages + 1; // Stages + 1 for Final Quiz

        this.dom.scannerBtn.addEventListener('click', () => this.toggleScanner());
        this.dom.nextStageBtn.addEventListener('click', () => this.goToNextStage());
        this.dom.prevStageBtn.addEventListener('click', () => this.goToPrevStage());
        this.dom.closeModalBtn.addEventListener('click', () => this.closeModal());
        this.dom.submitQuizBtn.addEventListener('click', () => this.checkQuiz());

        if (this.dom.retryExamBtn) {
            this.dom.retryExamBtn.addEventListener('click', () => this.restartGameFromExam());
        }

        if (this.dom.startGameBtn) {
            this.dom.startGameBtn.addEventListener('click', () => {
                const introStage = document.getElementById('intro-section');
                if (introStage) introStage.classList.add('hidden');
                this.currentStageIndex = 1;
                this.bindStage(this.currentStageIndex);
            });
        }

        // Skrót deweloperski w konsoli
        window.skipToQuiz = () => {
            this.currentStageIndex = this.totalStages + 1;
            this.startQuiz();
        };

        window.skipToStage = (stageNum) => {
            const num = parseInt(stageNum);
            if (!isNaN(num) && num >= 0 && num <= this.totalStages) {
                this.currentStageIndex = num;
                this.bindStage(this.currentStageIndex);
                console.log(`Przeskoczono do etapu: ${num}`);
            } else if (num === this.totalStages + 1) {
                window.skipToQuiz();
            } else {
                console.error(`Nieprawidłowy numer etapu. Podaj wartość od 0 do ${this.totalStages + 1}`);
            }
        };

        // Śledzenie myszki dla Custom Skanera
        document.addEventListener('mousemove', (e) => {
            this.mouseX = e.clientX;
            this.mouseY = e.clientY;
            if (this.isScannerActive) {
                this.dom.customScanner.style.left = e.clientX + 'px';
                this.dom.customScanner.style.top = e.clientY + 'px';
            }
        });

        this.bindStage(this.currentStageIndex);
    }

    bindStage(index) {
        // Wszystkie stageViews w HTML 
        const allStages = document.querySelectorAll('.stage-view');
        allStages.forEach(st => {
            st.classList.add('hidden');
            st.classList.remove('active');
        });

        // Obsługa ekranu startowego (Intro)
        if (this.currentStageIndex === 0) {
            const introStage = document.getElementById('intro-section');
            if (introStage) {
                introStage.classList.remove('hidden');
                introStage.classList.add('active');
                this.dom.stageTitle.textContent = introStage.getAttribute('data-title');
            }
            this.updateHUD(); // Pokaż interfejs Intro
            return;
        }

        const activeStage = document.getElementById(`stage-${index}`);
        activeStage.classList.remove('hidden');
        activeStage.classList.add('active');

        // Ustawianie tytułu poziomu pobranego z HTML 
        this.dom.stageTitle.textContent = activeStage.getAttribute('data-title');

        // Zapisuj status zaawansowania zeskanowania dla TEGO renderowania i podpinaj nłsluchiwacze na elementy
        this.currentStageScans = 0;
        this.requiredScans = parseInt(activeStage.getAttribute('data-needs'));

        // Podpięcie eventów pod '.scannable' na aktywnym levelu
        const scannables = activeStage.querySelectorAll('.scannable');
        scannables.forEach(el => {
            // Unikaj podwójnych listenerów jeśli back-and-forth występuje
            const freshEl = el.cloneNode(true);
            el.parentNode.replaceChild(freshEl, el);

            freshEl.addEventListener('click', (e) => this.handleScan(e, freshEl));
        });

        this.updateHUD();
    }

    updateHUD() {
        this.dom.stageIndicator.textContent = this.currentStageIndex;

        // Kontrola przycisku Wstecz
        if (this.currentStageIndex > 1) {
            this.dom.prevStageBtn.disabled = false;
        } else {
            this.dom.prevStageBtn.disabled = true;
        }

        // Jeśli to jest Intro (0), wymuszamy stan GUI
        if (this.currentStageIndex === 0) {
            this.dom.stageIndicator.textContent = "Intro";
            this.dom.prevStageBtn.disabled = true;
            this.dom.nextStageBtn.disabled = true;
            this.dom.scannerBtn.disabled = true;
            this.dom.nextStageBtn.innerHTML = 'Kontynuuj ➡️';
            return;
        }

        // Zawsze domyślnie blokuj 'Kontynuuj' jeśli nie ma zeskanowanych haczyków jeszcze w tej iteracji 
        // Chyba że użytkownik np. cofnął się i te elementy MAJĄ już klasę 'scanned'

        const activeStage = document.getElementById(`stage-${this.currentStageIndex}`);
        const scannables = activeStage.querySelectorAll('.scannable');
        let alreadyScannedCount = 0;

        scannables.forEach(el => {
            if (el.classList.contains('scanned')) {
                alreadyScannedCount++;
            }
        });

        // Jeśli postęp z poprzedniego razu już obejmuje całość
        if (alreadyScannedCount >= this.requiredScans) {
            this.currentStageScans = alreadyScannedCount;
            this.dom.nextStageBtn.disabled = false;
            this.dom.nextStageBtn.innerHTML = 'Naciśnij by Odblokować Dalej ✨';
        } else {
            this.dom.nextStageBtn.disabled = true;
            this.dom.nextStageBtn.innerHTML = 'Kontynuuj Badanie ➡️';
        }

        // Skaner zawsze może być włączony
        this.dom.scannerBtn.disabled = false;
        if (this.isScannerActive) {
            this.dom.scannerBtn.innerHTML = '<span class="icon">❌</span> Wyłącz Skaner';
            this.dom.scannerBtn.classList.remove('pulse-glow');
        } else {
            this.dom.scannerBtn.innerHTML = '<span class="icon">🔍</span> Włącz Skaner AI';
            this.dom.scannerBtn.classList.add('pulse-glow');
        }
        // Wymuszony reset skanera przy przełączaniu usunięty, utrzymuje tryb.
    }

    toggleScanner() {
        this.isScannerActive = !this.isScannerActive;
        if (this.isScannerActive) {
            this.dom.body.classList.add('scanner-active');
            this.dom.scannerBtn.innerHTML = '<span class="icon">❌</span> Wyłącz Skaner';
            this.dom.scannerBtn.classList.remove('pulse-glow');
            if (this.mouseX !== undefined) {
                this.dom.customScanner.style.left = this.mouseX + 'px';
                this.dom.customScanner.style.top = this.mouseY + 'px';
            }
        } else {
            this.dom.body.classList.remove('scanner-active');
            this.dom.scannerBtn.innerHTML = '<span class="icon">🔍</span> Włącz Skaner AI';
            this.dom.scannerBtn.classList.add('pulse-glow');
        }
    }

    handleScan(e, el) {
        if (!this.isScannerActive) return;

        const id = el.getAttribute('data-id');
        const reportText = this.scanReports[id];

        if (reportText) {
            this.showModal(reportText); // Wyświetl wielki popup informacyjny AI

            if (!el.classList.contains('scanned')) {
                el.classList.add('scanned'); // Oznacz element jako zanalizowany
                this.currentStageScans++;

                if (this.currentStageScans >= this.requiredScans) {
                    // Odblokowanie postępu
                    this.dom.nextStageBtn.disabled = false; // PUŚĆ UŻYTKOWNIKA DO NASTĘPNEGO OKNA LEVELU
                    this.dom.nextStageBtn.innerHTML = 'Naciśnij by Odblokować Dalej ✨';
                }
            }
        }
    }

    showModal(text) {
        this.dom.modalReportText.innerHTML = text;
        this.dom.modal.classList.remove('hidden');
        this.dom.body.classList.add('modal-open');
    }

    closeModal() {
        this.dom.modal.classList.add('hidden');
        this.dom.body.classList.remove('modal-open');
    }

    disableScanner() {
        if (this.isScannerActive) {
            this.isScannerActive = false;
            this.dom.body.classList.remove('scanner-active');
            this.dom.scannerBtn.innerHTML = '<span class="icon">🔍</span> Włącz Skaner AI';
            this.dom.scannerBtn.classList.add('pulse-glow');
        }
    }

    goToNextStage() {
        this.disableScanner();
        this.currentStageIndex++;
        if (this.currentStageIndex <= this.totalStages) {
            this.bindStage(this.currentStageIndex);
        } else {
            this.startQuiz(); // Etap 25 -> TEST.
        }
    }

    goToPrevStage() {
        if (this.currentStageIndex > 1) {
            this.disableScanner();
            this.currentStageIndex--;
            this.bindStage(this.currentStageIndex);
        }
    }

    startQuiz() {
        document.querySelectorAll('.stage-view').forEach(e => e.classList.add('hidden')); // Schowaj widoki
        this.dom.stageTitle.textContent = this.dom.quizSection.getAttribute('data-title');
        this.dom.gameControls.classList.add('hidden'); // Schowaj kontrolki ze skanerami

        this.dom.quizSection.classList.remove('hidden');
        this.dom.stageIndicator.textContent = this.totalStages + 1;

        this.generateQuizView();
    }

    generateQuizView() {
        let html = '';
        this.quizQuestions.forEach((q, index) => {
            html += `<div class="quiz-question" data-question="${index}">
                <h4>📝 Pytanie ${index + 1}/30: ${q.question}</h4>
                <div class="quiz-options">`;

            q.answers.forEach((ans, ansIndex) => {
                html += `
                    <label class="quiz-option">
                        <input type="radio" name="q${index}" value="${ansIndex}">
                        ${ans}
                    </label>
                `;
            });
            html += `</div></div>`;
        });

        this.dom.quizContainer.innerHTML = html;
    }

    checkQuiz() {
        let score = 0;
        const total = this.quizQuestions.length;

        this.quizQuestions.forEach((q, index) => {
            const selected = document.querySelector(`input[name="q${index}"]:checked`);
            if (selected) {
                if (parseInt(selected.value) === q.correctIndex) score++;
            }
            // Puste odpowiedzi są teraz ignorowane (traktowane jako 0 punktów) bez blokowania quizu.
        });

        const resBox = this.dom.quizResult;
        resBox.classList.remove('hidden');
        resBox.className = 'result-box'; // reset color

        const percentage = Math.round((score / total) * 100);

        if (percentage >= 80) { // WYMÓG SUKCESU >= 80%
            resBox.textContent = `Wynik: ${score}/${total} (${percentage}%). Gratulacje Inspekcie, ZDAŁEŚ!!`;
            resBox.classList.add('result-success');

            this.dom.submitQuizBtn.disabled = true;
            this.dom.submitQuizBtn.innerHTML = 'Generowanie Certyfikatu i Przejścia...';

            setTimeout(() => {
                this.showVictoryScreen();
            }, 2500);
        } else {
            let recapHtml = Object.values(this.scanReports).map(report => `<li style="margin-bottom: 12px; line-height: 1.4; color: #ffeb3b;">${report}</li>`).join('');
            resBox.innerHTML = `Wynik: ${score}/${total} (${percentage}%). Wymagamy Min. 80%.<br><br>
                <h3 style="color: #fff; margin-bottom: 10px; text-decoration: underline;">Obowiązkowa Powtórka Wiedzy:</h3>
                <ul style="text-align:left; font-size: 0.9em; max-height: 400px; overflow-y: auto; padding-right: 15px; background: rgba(0,0,0,0.4); padding: 15px; border-radius: 8px; border: 1px solid #ff4444;">
                    ${recapHtml}
                </ul>`;
            resBox.classList.add('result-error');

            // BLOKADA ODPOWIEDZI NA EGZAMINIE PO OBLANIU
            document.querySelectorAll('.quiz-option input[type="radio"]').forEach(radio => {
                radio.disabled = true;
            });
            this.dom.submitQuizBtn.classList.add('hidden'); // Schowaj przycisk zatwierdzania

            if (this.dom.retryExamBtn) {
                this.dom.retryExamBtn.classList.remove('hidden');
                this.dom.retryExamBtn.textContent = 'Powtórz Egzamin';
            }
        }
    }

    restartGameFromExam() {
        // Zamiast cofać na sam początek (stage 1), odznaczamy tylko odpowiedzi i pozwalamy spróbować ponownie
        this.dom.retryExamBtn.classList.add('hidden');
        this.dom.submitQuizBtn.classList.remove('hidden'); // Pokaż przycisk zatwierdzania ponownie
        this.dom.quizResult.classList.add('hidden');

        // Odznacz wszystkie zaznaczone odpowiedzi i sciągnij blokadę
        document.querySelectorAll('.quiz-option input[type="radio"]').forEach(radio => {
            radio.checked = false;
            radio.disabled = false; // Odblokowanie
        });

        // Przewiń do góry quizu, żeby użytkownik mógł zacząć od nowa
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    showVictoryScreen() {
        this.dom.stageTitle.textContent = " ";
        this.dom.quizSection.classList.add('hidden');
        this.dom.gameHeader.classList.add('hidden'); // Chowaj pasek progresu
        this.dom.victorySection.classList.remove('hidden'); // Pokaż finał!
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new GameController();
});
