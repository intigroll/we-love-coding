# We Love Coding Challenge
## Einleitung
Es wurde gefordert, eine Web-Anwendung zu programmieren, die mit Hilfe von Angular, TypeScript und der LastFM-API umgesetzt wird.
Die einzelnen Anforderungen werden in diesem Dokument noch einmal aufgeführt. Zusätzlich wird auf Probleme bei der Umsetzung der einzelnen Aufgaben eingegangen.

## Navigation
### Anforderung
Die Navigation sollte im Header der Anwendung platziert sein. Es sollen eine Suchleiste und ein Navigationselement für den Vergleich zweier Musiker/Bands vorhanden sein.
### Umsetzung
Die Suchleiste wurde im Header mithilfe eines Inputs und das Navigationselement für den Vergleich mit einem Button umgesetzt. Die Suchleiste nimmt dabei den Platz zwischen dem Titel der Web-Anwendung und dem Vergleichs-Button ein.
### Bounus
Die Suchleiste und der Vergleichs-Button werden ab einer Fenstergröße einer Breite von 599px ausgeblendet. Die Elemente sind dann über den Menü-Button oben Links vor dem Anwendungstitel erreichbar. Der Menü-Button öffnet dann eine Seitennavigation, die die Suchleiste und den Vergleichs-Button enthalten.
### Probleme
Das Code-Splitting der Navigation in eine Header- und eine Sidenav-Komponente war nicht umsetzbar. Es war mir schlicht nicht möglich, die _toggle()_-Funktion der _\<mat-sidenav\>\</mat-sidenav\>_ aufzurufen, wenn die Komponenten geteilt sind. Auch mithilfe eines Services war es nicht umsetzbar.

## Main-View
### Anforderung
Die Hauptansicht (Startseite) soll beim Aufrufen der Web-Anwendung zu erst dargestellt werden. Sie soll die Top Zehn eines Landes anzeigen. Zusätzlich soll über ein Dropdown-Menü eine zusätzliche Auswahl verschiedener Länder einschließlich der Darstellung des Länder-Codes, möglich sein. Eines der Länder soll voreingestellt und entsprechend geladen werden. Die Künstler sollen in einer Liste dargestellt werden. Ein Listen-Element soll ein Bild und zusätzliche Informationen zu dem Künstler bereitstellen.
### Umsetzung
Die Abfrage der entsprechenden Top Zehn zu einem Land erfolgt über die REST-API-Funktion _geo.getTopArtists_. Die Darstellunbg erfolgt mithilfe der _\<mat-list\>\</mat-list\>_-Komponente. Die einzelnen List-Items sind selbst erstellte _\<div\>\</div\>_-Elemente.
### Bonus
Die Darstellung List-Items wird animiert.
### Probleme
Die Last-FM-API stellt keine Pfade zu den tatsächlichen Artworks der Künstler bereit. Lediglich ein Pfad zu einem Bild-Platzhalter ist in verschieden Größen in der Response enthalten. Weiterhin enthält das JSON aus der Response den Pfad zum Platzhalter-Bild in dem _#text_-Property. Da dieses ein _private-property_, war die Verwendung in der Web-Anwendung nicht möglich. Deswegen wird statt des JSON das XML abgefragt und aus der XML-Response ein eigenes JSON geparsed.

## Detail-View
### Anforderung
Die Detail-Ansicht soll ein Portfolio des gewählten Künstler enthalten. Darzustellen sind der Name, das Banner-Image, Anzahl der Zuhörer und der Abspielungen. Es sollen weiterhin Meta-Informationen und die Top Fünf der Alben und die Top Fünf der Lieder des Künstlers dargestellt werden.
### Umsetzung
Die Abfrage der Informationen erfolgt über die REST-API-Funktion _artist.getInfo_. Die Darstellung erfolgt in einer selbsterstellten _<div></div>_-Komponente. Die Top Fünf der Alben und Tracks werden über die REST-API-Methode, _artist.getTopTracks_ und _artist.getTopAlbums_ abgefragt und mit entsprechend dargestellt.
### Probleme
Auch hier liefert die REST-API nur Bildpfade zu dem Platzhalter-Bild. Die Biografie und die Zusammenfassung der Biografie des Künstlers ist nicht möglich. Das _\<content\>\</content\>_-Element der Response ist stets leer und das _\<summary\>\</summary\>_-Element enthält lediglich einen Link zur entsprechenden LastFM-Seite. Interessanterweise enthält das Ergebnis der Abfrage über den _Advanced RestClient_ die komplette Biografie und die Zusammenfassung des Künstler. Es war mir jedoch noch nicht möglich, herauszufinden wieso das so ist. Ich vermute jedoch eine entsprechenden Einstellung seitens der Server-Konfiguration.
#### Hinweis
Die Artworks der Top Fünf Alben scheinen zu funktionieren.
### Bonus
Darstellung der Tags des Künstlers in verschiedenen Farben (oder einer Default-Farbe).

## Artist-Search
### Anforderung
Die Suchleiste soll, bei Eingaben des Nutzers, Vorschläge basierend auf seiner Eingabe zur Verfügung stellen. Ein Klick auf einen Vorschlag soll die entsprechende Detail-Ansicht öffnen.
### Umsetzung
Die Abfrage der BVorschläge erfolgt über die REST-API-Funktion _artist.getSimilar_.

## Side-By-Side-Comparison
### Anforderung
Beim Öffnen der Side-By-Side-Comparison soll der Bildschirm vertikal geteilt werden und pro Seite ein Suchfeld dargestellt werden. Die Suchfelder sollen dabei genaus funktionieren, wie das Suchfeld der Head-Navigation. Wählt der Nutzer einen Künstler aus, wird dieser in der Detail-Ansicht auf der entsprechenden Seite dargestellt. Wenn auf beiden Seiten ein Künstler in der Detal-Ansicht geöffnet wurde, kann der Nutzer die Künstler vergleichen.
### Umsetzung
Noch nicht erfolgt.
### Bonus
Noch nicht erfolgt.

## Allgemeine Anmerkung
Die nächsten Arbeitsschritte wären:
* das Hinzufügen der Side-By-Side-Comparision
* i18next-Support
* Namensgebung der Komponenten überarbeiten
* Darstellung der Web-Anwendung bei großen Bildschirmen

## Firebase-Hosting
Eine Version des Projektes habe ich, zu Testzwecken, auf Firebase gehosted. Wird die Anwendung über Smartphone aufgerufen, scheinen die Rest-API-Abfragen nicht zu funktionieren oder kein Ergebnis zu beinhalten. Das müsste man sich mal genauer ansehen.