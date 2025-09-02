let numero4 = parseInt(prompt("Ingresa un número entero positivo:"));

for (let i = 1; i <= 100; i++) {
  if (i % numero4 === 0) {
    console.log(i);
  }
}
