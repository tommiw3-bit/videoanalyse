# Videoanalyse & Stroboskop

Offline-Web-App für die Videoanalyse von Bewegungen im Physikunterricht (E-Phase): Video laden, Maßstab und Koordinatensystem setzen, Messpunkte erfassen (automatisch oder per Hand), Stroboskopbild, Diagramme (t-s, t-v, t-a bzw. für x und y), Modelle mit Schiebereglern und Ausgleichsrechnung, Bildergalerie für die Mappe.

**Version 4.1 – Stand 02.12.2026**

## Benutzen
- **iPad/iPhone:** Diese Seite in **Safari** öffnen, dann Teilen-Symbol → „Zum Home-Bildschirm“. Danach läuft die App auch ohne Internet.
- **PC:** Seite im Browser öffnen – oder die Datei `index.html` herunterladen und per Doppelklick öffnen.

## Datenschutz
Videos, Messwerte und Bilder verlassen das Gerät nie. Die App lädt nichts von fremden Servern, hat kein Tracking und keine Konten. Gespeichert wird nur, was man selbst speichert (und Anzeigeeinstellungen im Browser).

## Technik
Eine einzige HTML-Datei ohne externe Bibliotheken, dazu ein Service Worker (`sw.js`) für den Offline-Betrieb und ein Web-App-Manifest. Die Dateien werden aus einer gemeinsamen Quelle erzeugt; Änderungen bitte nicht direkt hier vornehmen.
