// URL definitivo del tuo Google Apps Script (Versione 2)
const URL_GOOGLE_SCRIPT = "https://script.google.com/macros/s/AKfycbzV72KghiyMYi39BQ_m6lDSY-PoavgyWfGhIuiZrsY_hcggN02YdnSz4QGrLthoDpqfdA/exec";

function inviaDati() {
    // Recuperiamo i valori inseriti dall'utente nei campi HTML
    const inputNome = document.getElementById("nome").value;
    const inputValore = document.getElementById("valore").value;

    // Controllo di sicurezza base: evita l'invio di campi vuoti
    if (inputNome.trim() === "" || inputValore.trim() === "") {
        alert("Per favore, compila tutti i campi prima di inviare!");
        return;
    }

    // Creiamo il pacchetto dati (JSON) strutturato per il tuo Foglio Google
    const pacchettoDati = {
        timestamp: new Date().toLocaleString("it-IT"), // Genera data e ora in formato italiano
        utente: inputNome,
        valore: inputValore
    };

    // Inviamo la richiesta HTTP di tipo POST verso il tuo URL di Google
    fetch(URL_GOOGLE_SCRIPT, {
        method: "POST",
        mode: "no-cors", // Sblocca le restrizioni di sicurezza del browser (CORS)
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(pacchettoDati) // Trasforma i dati in stringa di testo
    })
    .then(() => {
        // Mostra la conferma sul telefono dell'utente
        alert("Dati inviati con successo!");
        
        // Svuota solo il campo del valore, lasciando il nome inserito 
        // così il proprietario del telefono non deve riscriverlo ogni volta
        document.getElementById("valore").value = "";
    })
    .catch(error => {
        console.error("Errore durante l'invio:", error);
        alert("Si è verificato un errore. Controlla la connessione internet.");
    });
}