# Flowchart

## Segitiga Sama-Kaki

```mermaid

flowchart TB

Start@{ shape: circ }
Space@{ label: space = " "}
Stars@{ label: stars = ""}
Init1@{ label: i = 5 }
Init2@{ label: j = 0 }
Loop1@{ shape: diam, label: i > 0 }
Loop2@{ shape: diam, label: j < i }
Plus1@{ label: i--}
Plus2@{ label: j++}
Outp@{ shape: lean-r, label: "space, stars"} 
PlusSpace@{ label: space = space + " " }
PlusStars@{ label: stars = stars + "* " }
Stop@{ shape: dbl-circ}

Start ---> Stars
Stars ---> Init1
Init1 ---> Loop1
Loop1 -- true --> Space
Loop1 -- false --> Stop
Space ---> Init2
Init2 ---> Loop2
Loop2 -- true --> PlusSpace
PlusSpace ---> Plus2
Plus2 ---> Loop2
Loop2 -- false --> PlusStars
PlusStars ---> Outp
Outp ---> Plus1 ---> Loop1


```