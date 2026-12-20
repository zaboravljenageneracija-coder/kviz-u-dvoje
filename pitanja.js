const KVIZ_PODACI = {
  web3formsKey: "ac9eab3f-989c-46f6-91f9-5d640756d305",

  kategorije: [
    {
      id: "zajednicki_interesi",
      mod: "interesi",
      naziv: "Zajednički interesi",
      opis: "Prikazuje samo ono gdje ste oboje za Da ili Možda",
      odgovori: ["Da", "Ne", "Možda"],
      pitanja: [
        "Bi li kampirao/la u šatoru pod zvijezdama?",
        "Bi li išao/la na spontani road trip bez plana?",
        "Bi li otišao/la na jednodnevni izlet u planine?",
        "Bi li probao/la noćno kupanje u moru ili jezeru?",
        "Bi li zajedno kuhao/la večeru od 3 slijeda iz novog recepta?",
        "Bi li išao/la na koncert na otvorenom ili festival?",
        "Bi li napravio/la filmski maraton cijeli vikend?",
        "Bi li otišao/la u escape room ili na društvene igre?",
        "Bi li se okušao/la u vožnji kajakom ili SUP daskom?",
        "Bi li otišao/la na glamping ili kućicu u šumi?",
        "Bi li posjetio/la zabavni park ili zip-line?",
        "Bi li išao/la na lokalni sajam ili degustaciju vina/hrane?",
        "Bi li vozio/la bicikl dužom rutom uz obalu ili rijeku?",
        "Bi li otišao/la na stand-up komediju ili u kazalište?",
        "Bi li sjeo/sjela na vlak za grad u kojem nikad niste bili?",
        "Bi li rano ujutro išao/la gledati izlazak sunca?",
        "Bi li zajedno složio/la veliki puzzle ili LEGO set?",
        "Bi li otišao/la na plesnjak, salsu ili karaoke večer?",
        "Bi li probao/la zimski wellness vikend u toplicama?",
        "Bi li snimio/la kratki video ili fotoprojekt samo za vas dvoje?"
      ]
    },
    {
      id: "koliko_me_znas",
      mod: "pogadjanje",
      naziv: "Koliko me stvarno znaš?",
      opis: "Pogađanje navika i reakcija partnera",
      pitanja: [
        {
          pitanjeOsoba1: "Kad {IME2} ima loš dan, što najčešće pomaže?",
          pitanjeOsoba2: "Kad imaš loš dan, što ti najviše pomaže?",
          odgovori: ["Tišina i prostor", "Zagrljaj i razgovor", "Nešto fino za jesti / humor"]
        },
        {
          pitanjeOsoba1: "Što {IME2} prvo napravi kad dođe s puta?",
          pitanjeOsoba2: "Što prvo napraviš kad dođeš s puta?",
          odgovori: ["Raspakira se odmah", "Baci stvari i legne", "Ide nešto pojesti / popiti"]
        },
        {
          pitanjeOsoba1: "U restoranu, {IME2} najčešće:",
          pitanjeOsoba2: "U restoranu, ti najčešće:",
          odgovori: ["Zna što želi čim sjedne", "Dugo bira i pita preporuku", "Podijeli jelo s drugima"]
        },
        {
          pitanjeOsoba1: "Koja je najveća sitnica koja {IME2} izbaci iz takta?",
          pitanjeOsoba2: "Koja je najveća sitnica koja te izbaci iz takta?",
          odgovori: ["Sporost / neodlučnost", "Nered i kašnjenje", "Loš signal / tehnika"]
        },
        {
          pitanjeOsoba1: "Kako {IME2} najradije slavi dobar uspjeh?",
          pitanjeOsoba2: "Kako najradije slaviš dobar uspjeh?",
          odgovori: ["Večerom u dvoje", "Druženjem s ekipom", "Nečim malim i mirnim"]
        },
        {
          pitanjeOsoba1: "Što {IME2} najlakše zaboravi?",
          pitanjeOsoba2: "Što najlakše zaboraviš?",
          odgovori: ["Gdje je što ostavio/la", "Odgovoriti na poruku", "Kupiti sitnicu s popisa"]
        },
        {
          pitanjeOsoba1: "U kupovini, {IME2} je više:",
          pitanjeOsoba2: "U kupovini si više:",
          odgovori: ["Brzo i konkretno", "Usporedba svega redom", "Impulzivni ulov"]
        },
        {
          pitanjeOsoba1: "Koja je idealna dužina putovanja za {IME2}?",
          pitanjeOsoba2: "Koja je idealna dužina putovanja za tebe?",
          odgovori: ["Produženi vikend", "4–7 dana", "2+ tjedna"]
        }
      ]
    },
    {
      id: "sto_bi_radije",
      mod: "dvoboj",
      naziv: "Što bi radije?",
      opis: "Brzi izbori između dvije opcije",
      pitanja: [
        {
          pitanje: "Za večeru biraš:",
          odgovori: ["Domaća kuhinja", "Omiljeni restoran / dostava"]
        },
        {
          pitanje: "Putovanje snova je:",
          odgovori: ["More, sunce i plaža", "Gradovi, kultura i šetnje"]
        },
        {
          pitanje: "Subota navečer:",
          odgovori: ["Deka, film i kokice", "Izlazak, piće i muzika"]
        },
        {
          pitanje: "Poklon koji više voliš:",
          odgovori: ["Zajedničko iskustvo", "Nešto konkretno što ostaje"]
        },
        {
          pitanje: "Jutarnji ritam:",
          odgovori: ["Rano buđenje i kava", "Polako i bez alarma"]
        },
        {
          pitanje: "Planiranje odmora:",
          odgovori: ["Detaljan plan unaprijed", "Samo karta i improvizacija"]
        },
        {
          pitanje: "Zimski ugođaj:",
          odgovori: ["Planina, snijeg i kamin", "Bijeg u toplije krajeve"]
        },
        {
          pitanje: "Komunikacija tijekom dana:",
          odgovori: ["Česte kratke poruke", "Jedan duži razgovor navečer"]
        }
      ]
    },
    {
      id: "veliki_planovi",
      mod: "skala",
      naziv: "Veliki planovi & budućnost",
      opis: "Koliko ste usklađeni oko važnih tema",
      odgovori: ["Apsolutno da", "Vjerojatno da", "Nisam siguran/na", "Teško"],
      pitanja: [
        "Želiš li da jednog dana živimo u drugom gradu ili državi?",
        "Jesmo li spremni za zajednički budžet i jasna mjesečna pravila?",
        "Bi li volio/voljela da imamo kućnog ljubimca?",
        "Jesmo li na istoj stranici oko balansa posla i slobodnog vremena?",
        "Bi li prihvatio/la poslovnu priliku koja traži česta putovanja?",
        "Želiš li da nam dom bude više minimalistički nego pun stvari?",
        "Jesmo li spremni povremeno odvojiti vikend za solo hobije?",
        "Bi li volio/voljela da jednom imamo vikendicu ili komad zemlje?"
      ]
    },
    {
      id: "vruca_stolica",
      mod: "dvoboj",
      naziv: "Vruća stolica",
      opis: "Dublji i iskreniji izbori za razgovor u dvoje",
      pitanja: [
        {
          pitanje: "Što te u našoj vezi najviše puni energijom?",
          odgovori: ["Iskreni razgovori kasno navečer", "Zajedničke akcije i smijeh"]
        },
        {
          pitanje: "Kad se ne slažemo, draže ti je:",
          odgovori: ["Riješiti odmah na licu mjesta", "Ohladiti glavu pa nastaviti"]
        },
        {
          pitanje: "Što ti je važniji znak pažnje?",
          odgovori: ["Mali znakovi u svakodnevici", "Velika iznenađenja za posebne dane"]
        },
        {
          pitanje: "Gdje se najviše osjećaš kao doma?",
          odgovori: ["U našem prostoru i rutini", "Gdje god smo zajedno"]
        },
        {
          pitanje: "Koju našu zajedničku naviku nikad ne bi mijenjao/la?",
          odgovori: ["Naš interni humor i šale", "Način na koji se podržavamo"]
        },
        {
          pitanje: "Što bi volio/voljela da češće radimo?",
          odgovori: ["Spontane male izlaske", "Potpuni offline odmor"]
        }
      ]
    }
  ]
};
