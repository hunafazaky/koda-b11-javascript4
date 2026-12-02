// Segitiga Sama Kaki
const ukuran = 7
{
  // const ukuran = 5
  let bintang = ""  
  for (let i = ukuran; i > 0; i--) {
    let spasi = ""
    for (let j = 0; j < i - 1; j++) {
      spasi = spasi + " "
    }
    bintang = bintang + "* "
    console.log(spasi + bintang)
  }
}
console.log();

// Persegi
{
  // const ukuran = 5
  for (let i = 0; i < ukuran; i++) {
    if (i === 0 || i === ukuran - 1) {
      let bintang = "";
      for (let j = 0; j < ukuran; j++) {
        bintang = bintang + "* "
      }
      console.log(bintang)
    } else {
      let spasi = "";
      for (let j = 0; j < ukuran - 2; j++) {
        spasi = spasi + "  "
      }
      console.log("* " + spasi + "*")
    }
  }
}
console.log();

// Check Box
{
  // const ukuran = 5
  for (let i = 0; i < ukuran; i++) {
    if (i === 0 || i === ukuran - 1) {
      let bintang = "";
      for (let j = 0; j < ukuran; j++) {
        bintang = bintang + "* "
      }
      console.log(bintang)
    } else {
      let string = ""
      for (let j = 0; j < ukuran; j++) {
        if (j === 0 || j === ukuran - 1) {
          string = string + "* "
        } else if (j === i || j === (ukuran - 1) - i) {
          string = string + "* "
        } else {
          string = string + "  "
        }
      }
      console.log(string)
    }
  }
}
console.log();

// Segitiga Siku-siku terbalik
{
  for (let i = ukuran; i > 0; i--) {
    let bintang = ""
    for (let j = i; j > 0; j--) {
      bintang = bintang + "* "      
    }
    console.log(bintang)
  }
}
console.log();
