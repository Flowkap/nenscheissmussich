// Imprint and privacy policy, shared by every page of the site. Include it as a classic (not deferred or async)
// script where the dialogs belong, before any script that looks them up; each page styles them itself.
document.currentScript.insertAdjacentHTML("beforebegin", `
  <dialog class="details imprint" id="impressum" aria-labelledby="impressum-title">
    <div class="imprint-head">
      <h2 id="impressum-title">Impressum</h2>
      <form method="dialog"><button class="imprint-close" aria-label="Schließen">×</button></form>
    </div>
    <div class="details-body imprint-body">
      <p>Private, nicht kommerzielle Website.</p>
      <p>Florian Kappes<br>Töpferstraße 5<br>54313 Zemmer<br>Deutschland</p>
      <p>E-Mail: <a href="mailto:contact@flowkap.dev">contact@flowkap.dev</a></p>
      <h3>Haftung für Inhalte</h3>
      <p>Die Inhalte dieser Seite wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte kann jedoch keine Gewähr übernommen werden. Für eigene Inhalte bin ich nach den allgemeinen Gesetzen verantwortlich. Eine Verpflichtung, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen, besteht nicht. Bei Bekanntwerden von Rechtsverletzungen werden entsprechende Inhalte umgehend entfernt.</p>
      <h3>Haftung für Links</h3>
      <p>Diese Seite enthält Links zu externen Webseiten Dritter, auf deren Inhalte ich keinen Einfluss habe. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber verantwortlich. Zum Zeitpunkt der Verlinkung waren keine Rechtsverstöße erkennbar. Bei Bekanntwerden von Rechtsverletzungen werden derartige Links umgehend entfernt.</p>
      <h3>Urheberrecht</h3>
      <p>Die Inhalte und Werke auf dieser Seite unterliegen dem deutschen Urheberrecht. Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechts bedürfen der vorherigen schriftlichen Zustimmung des jeweiligen Rechteinhabers. Ausgenommen ist die Coffeeware-Freigabe unter „?“.</p>
    </div>
  </dialog>
  <dialog class="details imprint" id="datenschutz" aria-labelledby="datenschutz-title">
    <div class="imprint-head">
      <h2 id="datenschutz-title">Datenschutzerklärung</h2>
      <form method="dialog"><button class="imprint-close" aria-label="Schließen">×</button></form>
    </div>
    <div class="details-body imprint-body">
      <h4>Verantwortlicher</h4>
      <p>Florian Kappes, Töpferstraße 5, 54313 Zemmer, E-Mail: <a href="mailto:contact@flowkap.dev">contact@flowkap.dev</a></p>
      <h4>Hosting</h4>
      <p>Diese Website wird über GitHub Pages der GitHub, Inc. (USA) bereitgestellt. Beim Aufruf protokolliert GitHub nach eigenen Angaben Ihre IP-Adresse zu Sicherheitszwecken. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; mein berechtigtes Interesse ist eine sichere und stabile Bereitstellung der Website. Eine Speicherdauer nennt GitHub nicht. Dabei können Daten in die USA übermittelt werden; GitHub ist nach dem EU-US Data Privacy Framework zertifiziert. Details finden Sie in der <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener">Datenschutzerklärung von GitHub</a>.</p>
      <h4>Keine Cookies, kein Tracking</h4>
      <p>Diese Website setzt keine Cookies, verwendet keine Analyse- oder Tracking-Werkzeuge und lädt keine Inhalte von Drittanbietern wie Schriftarten, Skripte oder eingebettete Videos.</p>
      <h4>Offline-Speicher und eigene Texte</h4>
      <p>Damit die Seite auch offline funktioniert, legt Ihr Browser die Dateien dieser Website (Seite, Grafiken, Skripte) in seinem lokalen Cache ab. Personenbezogene Daten werden dabei nicht gespeichert. Ein eigener Text, den Sie über „✎“ erstellen, steht nur in der Adresse hinter dem „#“ und wird nicht an den Server übertragen.</p>
      <h4>Kontakt per E-Mail</h4>
      <p>Wenn Sie mir eine E-Mail schreiben, verarbeite ich Ihre Angaben (z. B. Name, E-Mail-Adresse, Inhalt der Nachricht) zur Bearbeitung Ihrer Anfrage. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; mein berechtigtes Interesse ist die Beantwortung Ihrer Anfrage. Ihre E-Mail wird über den E-Mail-Dienst von INWX (Berlin) an mein Postfach weitergeleitet. Die Daten werden gelöscht, sobald sie nicht mehr benötigt werden und keine gesetzlichen Aufbewahrungspflichten entgegenstehen.</p>
      <h4>Links zu externen Angeboten</h4>
      <p>Diese Website enthält einfache Links zu GitHub und flowkap.dev. Beim bloßen Besuch dieser Website werden keine Daten an diese Anbieter übertragen. Erst wenn Sie einen Link anklicken, gelangen Sie auf die Seite des jeweiligen Anbieters; dort gelten dessen Datenschutzbestimmungen.</p>
      <h4>Ihre Rechte</h4>
      <p>Sie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16 DSGVO), Löschung (Art. 17 DSGVO), Einschränkung der Verarbeitung (Art. 18 DSGVO), Datenübertragbarkeit (Art. 20 DSGVO) sowie auf Widerspruch gegen Verarbeitungen auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO (Art. 21 DSGVO). Schreiben Sie mir dazu einfach eine E-Mail. Außerdem können Sie sich bei einer Datenschutz-Aufsichtsbehörde beschweren; zuständig ist der Landesbeauftragte für den Datenschutz und die Informationsfreiheit Rheinland-Pfalz (<a href="https://www.datenschutz.rlp.de" target="_blank" rel="noopener">datenschutz.rlp.de</a>).</p>
      <p>Stand: November 2026</p>
    </div>
  </dialog>
`);
