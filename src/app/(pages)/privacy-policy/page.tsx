import Link from "next/link";
import { info } from "../../data/info";

const { businessName, ownerName, piva, phone, whatsappPhone, email, address } = info;


export default function PrivacyPolicy() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <h1 className="mb-6 text-3xl font-bold text-[#801917]">
        Informativa sulla Privacy
      </h1>

      <p className="mb-4 text-[#232325]">
        La presente informativa è resa ai sensi degli artt. 13-14 del Regolamento
        (UE) 2016/679 (&ldquo;GDPR&rdquo;) e della normativa nazionale applicabile.
        Descrive come vengono trattati i dati personali degli utenti che
        navigano il sito e/o contattano l’attività tramite i recapiti indicati.
      </p>

      <p className="mb-4 text-[#232325]">
        Titolare del trattamento: <strong>IL LOCALETTO S.N.C</strong> (di{" "}
        <strong>{ownerName}</strong>) &middot; <strong>P.IVA</strong>{" "}
        <span className="font-mono">{piva}</span>. Recapiti:{" "}
        <strong>email</strong> <span className="font-mono">{email}</span>{" "}
        &middot; <strong>telefono</strong>{" "}
        <span className="font-mono">{phone}</span>{" "}
        &middot; <strong>Cellulare</strong> <span className="font-mono">{whatsappPhone}</span>{" "}
        &middot; <strong>sede</strong>{" "}
        <span className="font-mono">{address}</span>.
      </p>

      <p className="mb-4 text-[#232325]">
        L&apos;informativa ha validità per il solo sito internet e non per altri
        siti web eventualmente consultati dall&apos;utente tramite link di accesso.
      </p>

      <h2 className="mt-10 mb-3 text-xl font-semibold text-[#232325]">
        Luogo di Trattamento dei Dati
      </h2>
      <div className="mb-4 space-y-3 text-[#232325]">
        <p>
          I trattamenti connessi ai servizi web di questo sito hanno luogo
          presso il provider. Essi sono curati esclusivamente dal personale
          tecnico dell&apos;Ufficio incaricato al trattamento e da eventuali terzi
          incaricati di occasionali operazioni di manutenzione.
        </p>
        <p>
          Nessun dato derivante dal servizio web viene comunicato o diffuso.
        </p>
        <p>
          I dati personali forniti dagli utenti che inoltrano richieste inviando
          materiale informativo sono utilizzati al solo fine di eseguire il
          servizio o la prestazione richiesta e sono comunicati a terzi solo se
          necessario al raggiungimento dello scopo.
        </p>
      </div>

      <h2 className="mt-10 mb-3 text-xl font-semibold text-[#232325]">
        Tipi di Dati Trattati
      </h2>

      <h3 className="mt-6 mb-2 text-lg font-semibold text-[#232325]">
        Dati di navigazione
      </h3>
      <div className="mb-4 space-y-3 text-[#232325]">
        <p>
          I sistemi informatici e le procedure software preposte al funzionamento
          di questo sito web acquisiscono, nel corso del loro normale esercizio,
          alcuni dati personali la cui trasmissione è implicita nell&apos;uso dei
          protocolli di comunicazione Internet.
        </p>
        <p>
          Si tratta di informazioni che non sono raccolte per essere associate a
          interessati identificati, ma che per loro stessa natura potrebbero,
          attraverso elaborazioni ed associazioni con dati detenuti da terzi,
          permettere di identificare gli utenti.
        </p>
        <p>In questa categoria di dati rientrano:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            gli indirizzi IP o i nomi a dominio dei computer utilizzati dagli
            utenti che si connettono al sito;
          </li>
          <li>
            gli indirizzi in notazione URI (Uniform Resource Identifier) delle
            risorse richieste;
          </li>
          <li>l’orario della richiesta;</li>
          <li>il metodo utilizzato nel sottoporre la richiesta al server;</li>
          <li>la dimensione del file ottenuto in risposta;</li>
          <li>
            il codice numerico indicante lo stato della risposta data dal server
            (buon fine, errore, ecc.);
          </li>
          <li>
            ed altri parametri relativi al sistema operativo e all’ambiente
            informatico dell’utente.
          </li>
        </ul>
        <p>
          Questi dati sono utilizzati al solo fine di ricavare informazioni
          statistiche anonime sull’uso del sito e per controllarne il corretto
          funzionamento, venendo cancellati immediatamente dopo l’elaborazione.
          I dati potrebbero essere utilizzati per l’accertamento di responsabilità
          in caso di ipotetici reati informatici ai danni del sito.
        </p>
      </div>

      <h3 className="mt-6 mb-2 text-lg font-semibold text-[#232325]">
        Dati forniti volontariamente dall’utente
      </h3>
      <p className="mb-4 text-[#232325]">
        L’invio facoltativo, esplicito e volontario di posta elettronica agli
        indirizzi indicati su questo sito comporta la successiva acquisizione
        dell’indirizzo del mittente, necessario per rispondere alle richieste,
        nonché degli eventuali altri dati personali inseriti nella missiva.
        Specifiche informative di sintesi verranno progressivamente riportate o
        visualizzate nelle pagine del sito predisposte per particolari servizi a
        richiesta.
      </p>

      <h2 className="mt-10 mb-3 text-xl font-semibold text-[#232325]">
        Cookies
      </h2>
      <div className="mb-4 space-y-3 text-[#232325]">
        <p>Nessun dato personale degli utenti viene in proposito acquisito dal sito.</p>
        <p>
          Non viene fatto uso di cookies per la trasmissione di informazioni di
          carattere personale, né vengono utilizzati c.d. cookies persistenti di
          alcun tipo, ovvero sistemi per il tracciamento degli utenti.
        </p>
        <p>
          L’uso di c.d. cookies di sessione (che non vengono memorizzati in modo
          persistente sul computer dell’utente e svaniscono con la chiusura del
          browser) è strettamente limitato alla trasmissione di identificativi di
          sessione (costituiti da numeri casuali generati dal server) necessari
          per consentire l’esplorazione sicura ed efficiente del sito.
        </p>
        <p>
          I c.d. cookies di sessione utilizzati in questo sito evitano il ricorso
          ad altre tecniche informatiche potenzialmente pregiudizievoli per la
          riservatezza della navigazione degli utenti e non consentono
          l’acquisizione di dati personali identificativi dell’utente.
        </p>
      </div>

      <h2 className="mt-10 mb-3 text-xl font-semibold text-[#232325]">
        Facoltatività del Conferimento dei Dati
      </h2>
      <p className="mb-4 text-[#232325]">
        A parte quanto specificato per i dati di navigazione, l’utente è libero
        di fornire i dati personali riportati negli eventuali moduli di richiesta
        o comunque indicati in contatti con la IL LOCALETTO S.N.C per richiedere
        materiale informativo o altre comunicazioni. Il loro mancato conferimento
        può comportare l’impossibilità ad ottenere quanto richiesto.
      </p>

      <h2 className="mt-10 mb-3 text-xl font-semibold text-[#232325]">
        Modalità del Trattamento
      </h2>
      <p className="mb-4 text-[#232325]">
        I dati personali sono trattati con strumenti automatizzati per il tempo
        strettamente necessario a conseguire gli scopi per cui sono stati
        raccolti. Specifiche misure di sicurezza sono osservate per prevenire la
        perdita dei dati, usi illeciti o non corretti ed accessi non autorizzati.
      </p>

      <h2 className="mt-10 mb-3 text-xl font-semibold text-[#232325]">
        Diritti degli Interessati
      </h2>
      <div className="mb-4 space-y-3 text-[#232325]">
        <p>
          I soggetti cui si riferiscono i dati personali hanno il diritto in
          qualunque momento di ottenere la conferma dell’esistenza o meno dei
          medesimi dati e di conoscerne il contenuto e l’origine, verificarne
          l’esattezza o chiederne l’integrazione o l’aggiornamento, oppure la
          rettificazione (art. 7 del d.lgs. n. 196/2003).
        </p>
        <p>
          Ai sensi del medesimo articolo si ha il diritto di chiedere la
          cancellazione, la trasformazione in forma anonima o il blocco dei dati
          trattati in violazione di legge, nonché di opporsi in ogni caso, per
          motivi legittimi, al loro trattamento.
        </p>
      </div>

      <p className="mb-4 text-[#232325]">
        Il sito utilizza immagini generate con IA a fini promozionali.
      </p>

      <h2 className="mt-10 mb-3 text-xl font-semibold text-[#232325]">
        Contatti
      </h2>
      <p className="mb-4 text-[#232325]">
        Le richieste vanno rivolte a <strong>{businessName}</strong> con tutti
        i dati di contatto (telefono ed email).
      </p>

      <p className="mt-10 text-sm text-[#727575]">
        Ultimo aggiornamento: 01/01/2027
      </p>

      <div className="mt-12">
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded border-2 border-[#801917] bg-[#801917] px-6 py-3 text-base font-bold text-[#EFE9D1] shadow transition-colors hover:border-[#BE9859] hover:bg-[#BE9859]"
        >
          Torna alla home
        </Link>
      </div>
    </div>
  );
}