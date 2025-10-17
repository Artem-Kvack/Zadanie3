 function sprawdzHaslo() {
      const haslo = document.getElementById('haslo').value;
      const wynik = document.getElementById('wynik');

      if (!haslo) {
        wynik.textContent = "WPISZ HASŁO!";
        wynik.style.color = "red";
        return;
      }

      const dlugosc = haslo.length;
      const maMaleLitery = /[a-z]/.test(haslo);
      const maDuzeLitery = /[A-Z]/.test(haslo);
      const maCyfry = /[0-9]/.test(haslo);
      const maZnakiSpecjalne = /[^a-zA-Z0-9]/.test(haslo);

      let jakosc = "";
      let kolor = "";

      if (dlugosc >= 12 && maMaleLitery && maDuzeLitery && maCyfry && maZnakiSpecjalne) {
        jakosc = "BARDZO DOBRE";
        kolor = "green";
      } else if (dlugosc >= 10 && maMaleLitery && maDuzeLitery && maCyfry) {
        jakosc = "DOBRE";
        kolor = "#9ACD32"; // zielono-żółty
      } else if (dlugosc >= 8 && maCyfry && (maMaleLitery || maDuzeLitery)) {
        jakosc = "ŚREDNIE";
        kolor = "blue";
      } else if (dlugosc >= 6) {
        jakosc = "SŁABE";
        kolor = "yellow";
      } else {
        jakosc = "SŁABE";
        kolor = "yellow";
      }

      wynik.textContent = jakosc;
      wynik.style.color = kolor;
    }