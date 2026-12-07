# Speech Notes

Mobiilirakendus, millega saab märkmeid teha kõne abil. Kasutaja räägib, rakendus teeb kõnest eestikeelse teksti ja salvestab selle märkmena. Märkmeid saab jagada kaustadesse, otsida, tõlkida inglise keelde, varundada serverisse, eksportida telefoni failina ja "kleepida" liitreaalsuses (AR) päris ruumi pindadele.

Rühmatöö aines **IFI6224 Mobiilirakenduste arendamine** (Tallinna Ülikool, sügis 2026).

**Tehnoloogiad:** Ionic 9 (Web Components, ilma Reactita), TypeScript, Vite, Capacitor 8

**Platvorm:** Android. Rakendus on arendatud ja testitud Androidis; iOS-i projekt on Capacitoriga loodud, kuid seda pole arendatud ega testitud (vt [Teadaolevad piirangud](#teadaolevad-piirangud)).

## Sisukord
- [Funktsioonid](#funktsioonid)
- [Tegijad](#tegijad)
- [Kasutatud SDK-d, teegid ja API-d](#kasutatud-sdk-d-teegid-ja-api-d)
- [Projekti struktuur](#projekti-struktuur)
- [Nõuded arenduskeskkonnale](#nõuded-arenduskeskkonnale)
- [Paigaldamine ja käivitamine](#paigaldamine-ja-käivitamine)
- [APK kompileerimine ja installimine](#apk-kompileerimine-ja-installimine)
- [Teadaolevad piirangud](#teadaolevad-piirangud)
- [Täpsem dokumentatsioon](#täpsem-dokumentatsioon)
- [Tehnoloogia dokumentatsioon](#tehnoloogia-dokumentatsioon)

## Funktsioonid

| Funktsioon | Kirjeldus |
|---|---|
| Kõnest märge | Nupp "Räägi märkus" alustab kõnetuvastust (eesti keel, `et-EE`), tekst ilmub redaktorisse |
| Märkmed | Lisamine, muutmine, kustutamine, detailvaade (kuupäev, kaust, sõnade arv) |
| Kaustad | Kaustade loomine, ümbernimetamine ja kustutamine; kausta valik redaktoris kiipidega; filtreerimine kausta järgi |
| Otsing | Märkmete ja kaustade otsing teksti järgi |
| Seaded | Kasutaja nimi, vaikimisi kaust, tekstisuurus, mustandi automaatne tühjendamine |
| Eksport / import | Märkmed salvestatakse telefoni kausta `Documents/SpeechNotes` (JSON ja TXT) ning JSON-i saab tagasi importida |
| Tõlkimine (GET) | Märkme tõlge eesti keelest inglise keelde MyMemory API kaudu |
| Varundus (POST) | Märkme saatmine testserverisse JSONPlaceholder |
| Liitreaalsus | Markeriga AR (A-Frame + AR.js) ja markerita AR (WebXR + Three.js), kus märkmed kleebitakse ruumi pindadele |

## Tegijad

| Liige | Panus |
|---|---|
| **Sophia Nikolajevski** | Projekti seadistus (Ionic, Capacitor, Vite), kõnetuvastus ja salvestusnupp, märkmete kaardid ja kujundus, märkme detailvaade, AR sticky notes (WebXR + marker) ja selle optimeerimine, GitHub Pages, tõlkimine (GET), README, AR ja võrgulahenduste dokumentatsioon, jooksvad veaparandused, testimine |
| **Merili Tiik** | Märkmete kaustad (loomine, muutmine, kustutamine, filtreerimine, kausta valik redaktoris), seadete vaade (kasutaja nimi, vaikimisi kaust, tekstisuurus), märkmete eksport ja import telefoni failisüsteemi, programmeerimiskeele ja võrgulahenduste dokumentatsioon, testimine |
| **Sten Reins** | Märkmete ja kaustade otsing, esialgne AR-vaade (marker/markerless demo), varundus (POST), navigeerimise dokumentatsioon (`docs/navigation.md`), testimine |
| **Ralf Soiela** | Andmete hoidmise dokumentatsioon (`docs/data_storage.md`), README tehnoloogia dokumentatsioon (TypeScript, Ionic, Capacitor), väljakutsed ja allikad, testimine pärisseadmel |

Iga liikme panus on näha ka Giti ajaloost: `git shortlog -sn`.

## Kasutatud SDK-d, teegid ja API-d

### Raamistikud ja tööriistad

| Nimi | Versioon | Milleks |
|---|---|---|
| [Ionic](https://ionicframework.com/docs) (`@ionic/core`) | 9.0 | Kasutajaliidese komponendid (Web Components) |
| [Ionicons](https://ionic.io/ionicons) | 8.1 | Ikoonid |
| [Capacitor](https://capacitorjs.com/docs) (`@capacitor/core`, `cli`, `android`, `ios`) | 8.6 | Veebirakenduse viimine Androidile ja iOS-ile, ligipääs seadme funktsioonidele |
| [TypeScript](https://www.typescriptlang.org/docs/) | 6.0 | Programmeerimiskeel |
| [Vite](https://vite.dev/) | 8.3 | Arendusserver ja build |
| [vite-plugin-static-copy](https://github.com/sapphi-red/vite-plugin-static-copy) | 4.1 | Kopeerib Ionicu failid ja AR-lehed build'i kausta |

### Capacitori pluginad

| Plugin | Versioon | Milleks |
|---|---|---|
| [@capacitor-community/speech-recognition](https://github.com/capacitor-community/speech-recognition) | 7.0 | Kõnetuvastus telefonis |
| [@capacitor/preferences](https://capacitorjs.com/docs/apis/preferences) | 8.0 | Märkmete, kaustade ja seadete püsiv salvestamine |
| [@capacitor/filesystem](https://capacitorjs.com/docs/apis/filesystem) | 8.1 | Märkmete eksport ja import telefoni failisüsteemis |

### AR-teegid (laetakse CDN-ist AR-lehtedel)

| Teek | Versioon | Milleks |
|---|---|---|
| [Three.js](https://threejs.org/docs/) | 0.170 | 3D-märkmete joonistamine markerita AR-is |
| [A-Frame](https://aframe.io/docs/) | 1.6 | 3D-stseen markeriga AR-is |
| [AR.js](https://github.com/AR-js-org/AR.js) | 3.4 | Hiro-markeri tuvastamine kaamerapildist |

### API-d

| API | Tüüp | Milleks |
|---|---|---|
| [MyMemory Translation API](https://mymemory.translated.net/doc/spec.php) | REST, HTTPS GET | Märkme tõlkimine (tasuta, võtmeta) |
| [JSONPlaceholder](https://jsonplaceholder.typicode.com/) | REST, HTTPS POST | Varunduse testserver (vastab nagu päris server, kuid ei salvesta) |
| [WebXR Device API](https://developer.mozilla.org/en-US/docs/Web/API/WebXR_Device_API) | Brauseri API | Markerita AR (`immersive-ar`, `hit-test`) ARCore'i toega Androidi Chrome'is |
| [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API) | Brauseri API | Kõnetuvastus brauseris testimisel |

### Android SDK

- `minSdkVersion` 24 (Android 7.0), `compileSdkVersion` ja `targetSdkVersion` 36
- Õigused: `INTERNET`, `RECORD_AUDIO` (kõnetuvastus), `CAMERA` (markeriga AR)

## Projekti struktuur

```
.
├── README.md                      # see fail
├── docs/                          # täpsem dokumentatsioon teemade kaupa
├── .github/workflows/ar-pages.yml # avaldab AR-lehed GitHub Pages'i
└── speech-notes/                  # rakendus
    ├── index.html                 # kõikide vaadete HTML (Ionicu komponendid)
    ├── src/main.ts                # kogu rakenduse loogika
    ├── src/theme.css              # kujundus (must-valge teema)
    ├── src/ar/webxr-ar.html       # markerita AR (WebXR + Three.js)
    ├── src/ar/aframe-ar.html      # markeriga AR (A-Frame + AR.js)
    ├── vite.config.ts             # Vite seadistus
    ├── capacitor.config.ts        # Capacitori seadistus (appId, appName)
    ├── android/                   # Androidi natiivprojekt (Android Studio)
    └── ios/                       # iOS-i natiivprojekt (Capacitori loodud põhi, pole arendatud)
```

## Nõuded arenduskeskkonnale

- [Node.js](https://nodejs.org/) 22 või uuem (koos npm-iga)
- [Android Studio](https://developer.android.com/studio) koos Android SDK-ga (API 36) ja Java JDK 21-ga (tuleb Android Studioga kaasa)
- Git
- iOS-i jaoks (pole testitud): macOS ja Xcode

## Paigaldamine ja käivitamine

### 1. Kloonimine ja sõltuvuste installimine

```bash
git clone https://github.com/coolysn/Mobiilirakenduste_arendamine.git
cd Mobiilirakenduste_arendamine/speech-notes
npm install
```

`npm install` loeb `package.json` ja `package-lock.json` failid ning installib kõik paketid (Ionic, Capacitor, pluginad jne).

### 2. Brauseris käivitamine (arendamiseks)

```bash
npm run dev
```

Ava `http://localhost:5173`. Brauseris kasutatakse kõnetuvastuseks Web Speech API-t (Chrome/Edge). Failide eksport toimub allalaadimisena ja import töötab ainult telefonis.

### 3. Build ja Capacitori sünkroonimine

Enne natiivplatvormil käivitamist tuleb projekt build'ida ja Capacitoriga sünkroonida:

```bash
npm run build
npx cap sync android
```

Seda tuleb korrata iga kord, kui `src/` kaustas midagi muutub ja tahad muudatust telefonis või emulaatoris näha.

### 4. Käivitamine Android emulaatoris

```bash
npx cap open android
```

See avab projekti Android Studios. Vali ülevalt emulaator (AVD) ja vajuta **Run**.

Kui emulaatorit pole veel loodud: Android Studio → **Device Manager** → **Create Device** → vali seadmemudel ja Androidi versioon.

### 5. Käivitamine Android pärisseadmes

1. Telefonis: **Settings → About phone** → vajuta 7 korda **Build number**, et aktiveerida arendaja valikud.
2. **Settings → Developer options** → luba **USB debugging**.
3. Ühenda telefon arvutiga USB-kaabliga.
4. `npx cap open android` → vali Android Studios oma telefon → **Run**.

Alternatiiv ilma Android Studiot avamata: `npx cap run android`.

### 6. Käivitamine iOS pärisseadmes (ainult macOS, pole testitud)

> iOS-i versiooni me ei arendanud ega testinud. Allolevad sammud on Capacitori üldised juhised. Enne iOS-is kasutamist tuleks `ios/App/App/Info.plist` faili lisada mikrofoni ja kõnetuvastuse õiguste kirjeldused (`NSMicrophoneUsageDescription`, `NSSpeechRecognitionUsageDescription`), muidu kõnetuvastus ei käivitu.

1. `npm run build` ja `npx cap sync ios`, seejärel `npx cap open ios`.
2. Ühenda iPhone Maciga.
3. Xcode'is vali projekt → **Signing & Capabilities** → vali oma Apple Developer konto (Team).
4. Vali seadmete loendist oma telefon ja vajuta **Run**.

Esimesel korral tuleb telefonis arendaja sertifikaati usaldada: **Settings → General → VPN & Device Management**.

## APK kompileerimine ja installimine

### APK loomine

**Android Studios:**
1. `npm run build` ja `npx cap sync android`
2. `npx cap open android`
3. Menüü **Build → Build App Bundle(s) / APK(s) → Build APK(s)**
4. Valmis fail: `speech-notes/android/app/build/outputs/apk/debug/app-debug.apk`

**Käsurealt (Windows):**
```bash
npm run build
npx cap sync android
cd android
gradlew.bat assembleDebug
```
macOS-is ja Linuxis kasuta `./gradlew assembleDebug`.

### APK installimine telefoni

- **USB kaudu:** `adb install app/build/outputs/apk/debug/app-debug.apk`
- **Ilma kaablita:** kopeeri `app-debug.apk` telefoni (nt e-posti või pilve kaudu), ava see telefonis ja luba paigaldamine tundmatust allikast.

## Teadaolevad piirangud

- **Kõnetuvastus** vajab Androidis tavaliselt internetiühendust (heli töödeldakse Google'i kõneteenuses). Eesti keele täpsus sõltub seadmest ja Google'i kõneteenusest.
- **Emulaatoris** ei tööta kõnetuvastus korralikult puuduva või piiratud mikrofonisisendi tõttu, seega tuleks seda testida pärisseadmes.
- **Markerita AR (WebXR)** töötab ainult ARCore'i toega Androidi telefoni Chrome'is. Rakenduse sees (Capacitori WebView) ja iPhone'is WebXR AR-i tuge pole, seega näidatakse seal eelvaadet ja nupp "Ava päris AR Chrome'is" avab lehe [GitHub Pages'is](https://coolysn.github.io/Mobiilirakenduste_arendamine/webxr-ar.html).
- **Varundus** kasutab testserverit, mis andmeid päriselt ei salvesta.
- **Tõlkimine:** MyMemory lubab päringus umbes 500 baiti ja anonüümselt umbes 5000 tähemärki päevas.
- **iOS:** rakendus on arendatud ja testitud ainult Androidis. Kaust `ios/` on Capacitori algseadistusel loodud põhi, mida me ei arendanud, sest iOS-i rakenduse ehitamiseks on vaja macOS-i ja Xcode'i. iPhone'i Safaris töötab markeriga AR, kuid markerita AR (WebXR) mitte.

## Täpsem dokumentatsioon

| Fail | Teema |
|---|---|
| [docs/programming-language.md](docs/programming-language.md) | Programmeerimiskeel TypeScript |
| [docs/navigation.md](docs/navigation.md) | Äpisisene navigeerimine |
| [docs/data_storage.md](docs/data_storage.md) | Andmete hoidmine, seaded, eksport ja import |
| [docs/ar.md](docs/ar.md) | Liitreaalsus (marker ja WebXR sticky notes) |
| [docs/vorgulahendused.md](docs/vorgulahendused.md) | Võrgulahendused (GET tõlge, POST varundus) |

---

# Tehnoloogia dokumentatsioon

## 1. TypeScripti ülevaade

Projektis kasutatakse peamise programmeerimiskeelena TypeScripti. TypeScript põhineb JavaScriptil ja lisab sellele staatilise tüübisüsteemi. TypeScripti kood teisendatakse JavaScriptiks, mistõttu saab seda kasutada veebitehnoloogiatel põhinevate rakenduste arendamisel.

TypeScript aitab suuremates projektides vähendada tüüpvigu ning muudab koodi arusaadavamaks ja paremini hooldatavaks. Muutujatele, funktsioonide parameetritele ja tagastusväärtustele saab määrata tüübid. Samuti saab TypeScriptis kasutada interface'e objektide struktuuri kirjeldamiseks.

## 2. TypeScripti võrdlus tuttavate programmeerimiskeeltega

TypeScript sarnaneb kõige rohkem JavaScriptiga, kuna TypeScript on JavaScripti laiendus. Mõlemas keeles kasutatakse näiteks muutujaid, funktsioone, tingimuslauseid, tsükleid, klasse ja objekte.

Võrreldes Pythoniga on oluline erinevus tüüpide käsitlemisel. Python on dünaamiliselt tüübitud keel, samas kui TypeScript võimaldab kasutada staatilist tüübisüsteemi. TypeScriptis saab näiteks määrata, et muutuja peab sisaldama ainult teksti või ainult numbrit. See võimaldab osa vigadest avastada juba arendamise ajal, enne rakenduse käivitamist.

Selle projekti puhul sobib TypeScript Pythonist paremini, sest Ionic põhineb veebitehnoloogiatel ning TypeScript on loodud JavaScripti ökosüsteemi jaoks.

## 3. Projekti seisukohalt olulised keerukamad omadused

### 3.1. Staatiline tüübisüsteem

TypeScripti üks olulisemaid omadusi on staatiline tüübisüsteem. Muutujatele, funktsioonide parameetritele ja tagastusväärtustele saab määrata tüübid.

See on mobiilirakenduse puhul kasulik, sest rakenduses liigub erinevate komponentide vahel palju andmeid. Kui andmetüüp on vale, võib TypeScript sellest juba arendamise ajal märku anda. See aitab vähendada olukordi, kus rakendus hakkab alles käivitamisel vigaselt töötama.

### 3.2. Asünkroonne programmeerimine

Teine projekti seisukohalt oluline omadus on asünkroonne programmeerimine. TypeScript toetab JavaScripti Promise'e ning async ja await märksõnu.

Mobiilirakenduses tuleb sageli oodata mõne tegevuse lõpetamist, näiteks andmete laadimist, API päringu vastust või seadme funktsiooniga suhtlemist. async/await võimaldab sellist koodi kirjutada lihtsamalt ja loetavamalt.

Asünkroonne programmeerimine on oluline ka Capacitori puhul, sest mitmed seadmefunktsioonid ja pluginad võivad töötada asünkroonselt. Rakendus saab samal ajal kasutajaliidest edasi kuvada ega pea kogu rakendust ühe tegevuse lõppemiseni peatama.

## 4. Seos mobiilirakenduste arendusega

Ionicu kasutamise peamine eesmärk selles projektis on võimaldada mobiilirakenduse loomist tuttavate veebitehnoloogiate abil. Kasutajaliidese jaoks kasutatakse HTML-i, CSS-i ja TypeScripti ning Ionic pakub nende kõrvale mobiilirakendustele sobivaid valmis komponente.

Ionicuga loodud rakendus töötab veebitehnoloogiate abil, kuid Capacitor võimaldab selle viia Androidi ja iOS-i platvormidele. Capacitor annab rakendusele ligipääsu mobiilseadme natiivsetele võimalustele.

Käesolevas projektis kasutatakse Capacitori kaudu kõnetuvastust, märkmete püsivat salvestamist ja failide salvestamist telefoni mällu.

## 5. Kasutatavad olulised teegid ja raamistikud

### Ionic 9

Ionic on mobiilirakenduste arendamise raamistik, mis pakub suure hulga valmis kasutajaliidese komponente. Näiteks saab kasutada komponente nagu ion-button, ion-input, ion-card ja ion-list.

Ionicu oluline eripära on see, et selle komponendid põhinevad Web Components'i tehnoloogial. Seetõttu saab Ionicut kasutada ilma Reactita. Käesolevas projektis kasutataksegi Ionicut non-React lahendusena.

### Capacitor 8

Capacitor on Ionicu rakenduste jaoks mõeldud platvormikiht, mille abil saab veebirakenduse ühendada Androidi ja iOS-i natiivsete funktsioonidega.

Capacitori oluline omadus on pluginapõhine ülesehitus. Vajadusel saab projektile lisada plugina, mis annab rakendusele ligipääsu konkreetsele seadmefunktsioonile.

### Web Components

Web Components on veebiplatvormi standarditel põhinev tehnoloogia, mis võimaldab luua korduvkasutatavaid HTML-i komponente. Ionic kasutab oma komponentide loomisel Web Components'i tehnoloogiat.

Selle projekti puhul on oluline, et Ionicu kasutamiseks ei ole vaja Reacti. Komponendid töötavad otse veebitehnoloogiate abil ning seetõttu saab kasutada TypeScripti koos Ionicu komponentidega.

### @capacitor-community/speech-recognition

Seda pluginat kasutatakse rakenduses kõnetuvastuse võimaldamiseks.

### @capacitor/preferences

Seda Capacitori pluginat kasutatakse märkmete, kaustade ja seadete püsivaks salvestamiseks.

### @capacitor/filesystem

Seda Capacitori pluginat kasutatakse märkmete eksportimiseks telefoni kausta `Documents/SpeechNotes` ja sealt tagasi importimiseks.

## 6. Kasutatud allikad

1. TypeScript Documentation. TypeScript: JavaScript With Syntax for Types. https://www.typescriptlang.org/docs/
2. Ionic Documentation. Ionic Framework Documentation. https://ionicframework.com/docs
3. Capacitor Documentation. Capacitor Documentation. https://capacitorjs.com/docs
4. MDN Web Docs. Web Components. https://developer.mozilla.org/en-US/docs/Web/API/Web_components
5. MDN Web Docs. JavaScript Promises. https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise
6. MDN Web Docs. WebXR Device API. https://developer.mozilla.org/en-US/docs/Web/API/WebXR_Device_API
7. MyMemory API. https://mymemory.translated.net/doc/spec.php
8. JSONPlaceholder. https://jsonplaceholder.typicode.com/
