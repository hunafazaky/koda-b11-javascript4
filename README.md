# Flowchart

## Segitiga Sama-Kaki

```mermaid

%%{init: {'flowchart': {'wrappingWidth': 400}}}%%
flowchart TB

Start@{ shape: circ }
Input1@{ shape: lean-r, label: ukuran}
Space@{ label: spasi = ""}
Stars@{ label: bintang = ""} 
Init1@{ label: i = ukuran }
Init2@{ label: j = 0 }
Loop1@{ shape: diam, label: i > 0 }
Loop2@{ shape: diam, label: j < i - 1 }
Plus1@{ label: i--}
Plus2@{ label: j++}
Outp@{ shape: lean-r, label: "spasi + bintang"} 
PlusSpace@{ label: spasi = spasi + " " }
PlusStars@{ label: bintang = bintang + "* " }
Stop@{ shape: dbl-circ}

Start ---> Input1 ---> Stars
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

## Persegi kosong

```mermaid

%%{init: {'flowchart': {'wrappingWidth': 400}}}%%
flowchart TB

Start@{ shape: circ }
Input@{ shape: lean-r, label: ukuran }

Init1@{ label: i = 0 }
Init2@{ label: j = 0 }
Init3@{ label: j = 0 }

Plus1@{ label: i++ }
Plus2@{ label: j++ }
Plus3@{ label: j++ }

Loop1@{ shape: diam, label: i < ukuran }
Loop2@{ shape: diam, label: j < ukuran }
Loop3@{ shape: diam, label: j < ukuran - 2 }

Cond1@{ shape: diam, label: i === 0 || i === ukuran - 1 }

Pros1@{ label: bintang = ""}
Pros2@{ label: bintang = bintang + "* "}
Pros3@{ label: spasi = ""}
Pros4@{ label: spasi = spasi + "* "}

Outp1@{ shape: lean-r, label: bintang}
Outp2@{ shape: lean-r, label: "'* ' + spasi + '*'" }

Stop@{ shape: dbl-circ }

Start ---> Input
Input ---> Init1
Init1 ---> Loop1
Loop1 -- true --> Cond1
Cond1 -- true --> Pros1
Cond1 -- false --> Pros3

Pros1 ---> Init2
Init2 ---> Loop2
Loop2 -- true --> Pros2
Pros2 ---> Plus2
Plus2 ---> Loop2
Loop2 -- false --> Outp1
Outp1 ---> Plus1

Pros3 ---> Init3
Init3 ---> Loop3
Loop3 -- true --> Pros4
Pros4 ---> Plus3
Plus3 ---> Loop3
Loop3 -- false --> Outp2
Outp2 ---> Plus1
Plus1 ---> Loop1
Loop1 -- false --> Stop 
 
```

## Persegi checkbox

```mermaid

%%{init: {'flowchart': {'wrappingWidth': 400}}}%%
flowchart TB

Start@{ shape: circ }
Input@{ shape: lean-r, label: ukuran }

Init1@{ label: i = 0 }
Init2@{ label: j = 0 }
Init3@{ label: j = 0 }

Plus1@{ label: i++ }
Plus2@{ label: j++ }
Plus3@{ label: j++ }

Loop1@{ shape: diam, label: i < ukuran }
Loop2@{ shape: diam, label: j < ukuran }
Loop3@{ shape: diam, label: j < ukuran }

Cond1@{ shape: diam, label: i === 0 || i === ukuran - 1 }
Cond2@{ shape: diam, label: j === 0 || j === ukuran - 1 }
Cond3@{ shape: diam, label: j === i || j === (ukuran - 1) - i }

IfOk1@{ label: string = string + "* "}
Elif1@{ label: string = string + "* "}
Else1@{ label: string = string + "  "}

Pros1@{ label: bintang = ""}
Pros2@{ label: bintang = bintang + "* "}
Pros3@{ label: string = ""}
Pros4@{ label: spasi = spasi + "* "}

Outp1@{ shape: lean-r, label: bintang }
Outp2@{ shape: lean-r, label: string }

Stop@{ shape: dbl-circ }

Start ---> Input
Input ---> Init1
Init1 ---> Loop1
Loop1 -- true --> Cond1
Cond1 -- true --> Pros1
Cond1 -- false --> Pros3

Pros1 ---> Init2
Init2 ---> Loop2
Loop2 -- true --> Pros2
Pros2 ---> Plus2
Plus2 ---> Loop2
Loop2 -- false --> Outp1
Outp1 ---> Plus1

Pros3 ---> Init3
Init3 ---> Loop3
Loop3 -- true --> Cond2
Cond2 -- true --> IfOk1
Cond2 -- false --> Cond3
Cond3 -- true --> Elif1
Cond3 -- false --> Else1
IfOk1 ---> Plus3
Elif1 ---> Plus3
Else1 ---> Plus3
Plus3 ---> Loop3
Loop3 -- false --> Outp2
Outp2 ---> Plus1
Plus1 ---> Loop1
Loop1 -- false --> Stop 
 
```

## Segitiga siku-siku terbalik

```mermaid

flowchart TB

Start@{ shape: circ }
Input@{ shape: lean-r, label: ukuran}

Init1@{ label: i = ukuran }
Init2@{ label: j = i }

Loop1@{ shape: diam, label: i > 0 }
Loop2@{ shape: diam, label: j > 0 }

Plus1@{ label: i-- }
Plus2@{ label: j-- }

Pros1@{ label: bintang = "" }
Pros2@{ label: bintang = bintang + "* " }

Outp1@{ shape: lean-r, label: bintang }

Stop@{ shape: dbl-circ }

Start ---> Input
Input ---> Init1
Init1 ---> Loop1
Loop1 -- true --> Pros1
Pros1 ---> Init2
Init2 ---> Loop2
Loop2 -- true --> Pros2
Pros2 ---> Plus2
Plus2 ---> Loop2
Loop2 -- false --> Outp1
Outp1 ---> Plus1
Plus1 ---> Loop1
Loop1 -- false --> Stop

```