let stars = ""

for (let i = 5; i > 0; i--) {
  let space = " "
  for (let j = 0; j < i; j++) {
    space = space + " "
  }
  stars = stars + "* "
  console.log(space, stars)
}