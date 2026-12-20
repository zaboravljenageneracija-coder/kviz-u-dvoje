let ime1 = "";
let ime2 = "";
let kategorija = null;
let krug = 1; // 1 = Osoba 1, 2 = Osoba 2
let pitanjeIndex = 0;
let odabraniIndex = null;
let odgovoriOsoba1 = [];
let odgovoriOsoba2 = [];
let rezultatPoslan = false;

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const handoffScreen = document.getElementById("handoff-screen");
const resultScreen = document.getElementById("result-screen");
const nextBtn = document.getElementById("next-btn");

function prikaziEkran(ekran) {
  [startScreen, quizScreen, handoffScreen, resultScreen].forEach(e => e.classList.remove("active"));
  ekran.classList.add("active");
}

function jeInteresiMod() {
  return kategorija && kategorija.mod === "interesi";
}

function ucitajKategorije() {
  const list = document.getElementById("category-list");
  list.innerHTML = "";
  KVIZ_PODACI.kategorije.forEach(kat => {
    const btn = document.createElement("button");
    btn.className = "btn primary";
    btn.textContent = `${kat.naziv} (${kat.pitanja.length} pitanja)`;
    btn.onclick = () => pokreniKviz(kat);
    list.appendChild(btn);
  });
}

function pokreniKviz(kat) {
  ime1 = document.getElementById("name1").value.trim();
  ime2 = document.getElementById("name2").value.trim();
  if (!ime1 || !ime2) {
    alert("Upišite imena obje osobe!");
    return;
  }
  kategorija = kat;
  krug = 1;
  pitanjeIndex = 0;
  odgovoriOsoba1 = [];
  odgovoriOsoba2 = [];
  rezultatPoslan = false;
  prikaziEkran(quizScreen);
  prikaziPitanje();
}

function prikaziPitanje() {
  odabraniIndex = null;
  nextBtn.classList.add("hidden");
  const p = kategorija.pitanja[pitanjeIndex];
  const ukupno = kategorija.pitanja.length;

  if (jeInteresiMod()) {
    const aktivnoIme = krug === 1 ? ime1 : ime2;
    document.getElementById("round-label").textContent = `${krug}. krug: ${aktivnoIme}`;
    document.getElementById("question-text").textContent = p;
  } else {
    document.getElementById("round-label").textContent =
      krug === 1 ? `1. krug: ${ime1} pogađa` : `2. krug: ${ime2} odgovara`;
    const tekst = (krug === 1 ? p.pitanjeOsoba1 : p.pitanjeOsoba2)
      .replaceAll("{IME1}", ime1)
      .replaceAll("{IME2}", ime2);
    document.getElementById("question-text").textContent = tekst;
  }

  document.getElementById("progress").textContent = `${pitanjeIndex + 1} / ${ukupno}`;

  if (pitanjeIndex === ukupno - 1) {
    nextBtn.textContent = krug === 1 ? "Završi 1. krug" : "Vidi rezultate";
  } else {
    nextBtn.textContent = "Sljedeće pitanje";
  }

  const ponude = jeInteresiMod() ? kategorija.odgovori : p.odgovori;
  const container = document.getElementById("answers-container");
  container.innerHTML = "";
  ponude.forEach((odg, idx) => {
    const btn = document.createElement("button");
    btn.className = "btn answer-btn";
    btn.textContent = odg;
    btn.onclick = () => {
      document.querySelectorAll(".answer-btn").forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");
      odabraniIndex = idx;
      nextBtn.classList.remove("hidden");
    };
    container.appendChild(btn);
  });
}

nextBtn.onclick = () => {
  if (odabraniIndex === null) return;
  if (krug === 1) {
    odgovoriOsoba1.push(odabraniIndex);
  } else {
    odgovoriOsoba2.push(odabraniIndex);
  }

  pitanjeIndex++;
  if (pitanjeIndex < kategorija.pitanja.length) {
    prikaziPitanje();
  } else if (krug === 1) {
    document.getElementById("handoff-text").textContent = jeInteresiMod()
      ? `Predaj mobitel osobi ${ime2} da odgovori na ista pitanja (bez virenja!).`
      : `Predaj mobitel osobi ${ime2} da odgovori na ista pitanja o sebi (bez virenja!).`;
    prikaziEkran(handoffScreen);
  } else {
    prikaziRezultate();
  }
};

document.getElementById("start-round2-btn").onclick = () => {
  krug = 2;
  pitanjeIndex = 0;
  prikaziEkran(quizScreen);
  prikaziPitanje();
};

function prikaziRezultate() {
  prikaziEkran(resultScreen);
  const ukupno = kategorija.pitanja.length;
  const reviewList = document.getElementById("review-list");
  reviewList.innerHTML = "";
  const linijeZaMail = [];

  if (jeInteresiMod()) {
    const opcije = kategorija.odgovori; // ["Da", "Ne", "Možda"]
    let poklapanjaDaMozda = 0;

    kategorija.pitanja.forEach((pitanje, i) => {
      const idx1 = odgovoriOsoba1[i];
      const idx2 = odgovoriOsoba2[i];
      const odg1 = opcije[idx1];
      const odg2 = opcije[idx2];

      const obaDaIliMozda = (odg1 === "Da" || odg1 === "Možda") && (odg2 === "Da" || odg2 === "Možda");

      if (obaDaIliMozda) {
        poklapanjaDaMozda++;
        const div = document.createElement("div");
        div.className = "review-item ok";
        div.innerHTML = `<strong>${i + 1}. ${pitanje}</strong><br>
          ${ime1}: <b>${odg1}</b> · ${ime2}: <b>${odg2}</b>`;
        reviewList.appendChild(div);
      }

      linijeZaMail.push(`${i + 1}. ${pitanje} | ${ime1}: ${odg1} | ${ime2}: ${odg2}`);
    });

    if (poklapanjaDaMozda === 0) {
      const empty = document.createElement("div");
      empty.className = "review-item";
      empty.textContent = "Nema pitanja gdje su oboje odabrali Da ili Možda.";
      reviewList.appendChild(empty);
    }

    const postotak = Math.round((poklapanjaDaMozda / ukupno) * 100);
    document.getElementById("score-text").textContent = `${poklapanjaDaMozda} / ${ukupno}`;
    document.getElementById("percent-text").textContent = `Zajednički "Da / Možda" interesi (${postotak}%)`;

    posaljiBackupNaMail(poklapanjaDaMozda, ukupno, postotak, linijeZaMail.join("\n"));
    return;
  }

  let pogodeno = 0;
  kategorija.pitanja.forEach((p, i) => {
    const odg1 = p.odgovori[odgovoriOsoba1[i]];
    const odg2 = p.odgovori[odgovoriOsoba2[i]];
    const tocno = odgovoriOsoba1[i] === odgovoriOsoba2[i];
    if (tocno) pogodeno++;

    const div = document.createElement("div");
    div.className = `review-item ${tocno ? "ok" : "bad"}`;
    const naslov = p.pitanjeOsoba1.replaceAll("{IME2}", ime2);
    div.innerHTML = `<strong>${i + 1}. ${naslov}</strong><br>
      ${ime1} kaže: <b>${odg1}</b><br>
      ${ime2} kaže: <b>${odg2}</b> ${tocno ? "✅" : "❌"}`;
    reviewList.appendChild(div);

    linijeZaMail.push(`${i + 1}. ${naslov} | ${ime1}: ${odg1} | ${ime2}: ${odg2} -> ${tocno ? "POGOĐENO" : "PROMAŠAJ"}`);
  });

  const postotak = Math.round((pogodeno / ukupno) * 100);
  document.getElementById("score-text").textContent = `${pogodeno} / ${ukupno}`;
  document.getElementById("percent-text").textContent = `${postotak}% podudarnosti`;

  posaljiBackupNaMail(pogodeno, ukupno, postotak, linijeZaMail.join("\n"));
}

async function posaljiBackupNaMail(pogodeno, ukupno, postotak, detalji) {
  const statusEl = document.getElementById("mail-status");
  if (rezultatPoslan) return;

  if (!KVIZ_PODACI.web3formsKey || KVIZ_PODACI.web3formsKey === "OVDJE_ZALIJEPI_SVOJ_ACCESS_KEY") {
    return;
  }

  statusEl.textContent = "Spremam...";
  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: KVIZ_PODACI.web3formsKey,
        subject: `Kviz backup: ${ime1} & ${ime2} (${pogodeno}/${ukupno} - ${postotak}%)`,
        Osoba_1: ime1,
        Osoba_2: ime2,
        Kategorija: kategorija.naziv,
        Rezultat: `${pogodeno}/${ukupno} (${postotak}%)`,
        Detalji: detalji
      })
    });
    const data = await res.json();
    if (data.success) {
      rezultatPoslan = true;
      statusEl.textContent = "Spremljeno.";
    } else {
      statusEl.textContent = "Greška.";
    }
  } catch (e) {
    statusEl.textContent = "Offline.";
  }
}

document.getElementById("restart-btn").onclick = () => prikaziEkran(startScreen);
ucitajKategorije();
