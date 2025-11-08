function celsiusf() {
  let cel, CF, CFa;
  cel = document.getElementById("celf").value;
  CF = parseInt(cel) * 1.8 + 32;
  CFa = CF.toFixed(2);
  document.getElementById("fahr").innerHTML = CFa + "°F";

  if (cel < 15) {
    document.body.style.backgroundColor = "blue";
  }
  else if (cel < 30){
    document.body.style.backgroundColor = "orange";
  }
  else {
    document.body.style.backgroundColor = "darkred";
  }
}

function celsiusk() {
  let cel, CF, CFa;
  cel = document.getElementById("celk").value;
  CF = Number(cel) + 173.15;
  CFa = CF.toFixed(2);
  document.getElementById("kelv").innerHTML = CFa + "K";

  if (cel < 15) {
    document.body.style.backgroundColor = "blue";
  }
  else if (cel < 30) {
    document.body.style.backgroundColor = "orange";
  }
  else {
    document.body.style.backgroundColor = "darkred";
  }
}

function fahrenheitc() {
  let fahr, cel, cela;
  fahr = parseInt(document.getElementById("fahrc").value);
  cel = (fahr - 32) * (5/9);
  cela = cel.toFixed(2);
  document.getElementById("cel").innerHTML = cela + "°C";
  if (cel < 15) {
    document.body.style.backgroundColor = "blue";
  }
  else if (cel < 30) {
    document.body.style.backgroundColor = "orange";
  }
  else {
    document.body.style.backgroundColor = "darkred";
  }
}

function fahrenheitk(){
  let fahr, kelv, kelva;
  fahr = Number(document.getElementById("fahrk").value);
  kelv = (fahr - 32) * (5/9) + 273.15;
  kelva = kelv.toFixed(2);
  document.getElementById("kelv").innerHTML = kelva + "K";
  if (fahr < 59) {
    document.body.style.backgroundColor = "blue";
  }
  else if (fahr < 86){
    document.body.style.backgroundColor = "orange";
  }
  else {
    document.body.style.backgroundColor = "darkred";
  }
}

function kelvinc() {
  let kelv, cel, cela;
  kelv = Number(document.getElementById("kelvc").value);
  cel = kelv - 273.15;
  cela = cel.toFixed(2);
  document.getElementById("cel").innerHTML = cela + "°C";
  if (cel < 15) {
    document.body.style.backgroundColor = "blue";
  }
  else if (cel < 30){
    document.body.style.backgroundColor = "orange";
  }
  else {
    document.body.style.backgroundColor = "darkred";
  }
}

function kelvinf() {
  let kelv, fahr, fahra;
  kelv = Number(document.getElementById("kelvf").value);
  fahr = (kelv - 273.15) * 1.8 + 32;
  fahra = fahr.toFixed(2);
  document.getElementById("fahr").innerHTML = fahra + "°F";
  if (fahr < 58) {
    document.body.style.backgroundColor = "blue";
  }
  else if (fahr < 86) {
    document.body.style.backgroundColor = "orange";
  }
  else {
    document.body.style.backgroundColor = "darkred";
  }
}







