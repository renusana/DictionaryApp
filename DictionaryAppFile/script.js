async function fetchDefinition() {
    let word = document.getElementById("word").value.trim();

    if (!word) {
        document.getElementById("definition").innerText = "Please enter a word first.";
        return;
    }

    try {
        let response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
        let data = await response.json();

        // If word not found
        if (data.title === "No Definitions Found") {
            document.getElementById("definition").innerText = "Word not found. Try another.";
            return;
        }

        // If valid word found
        let meaning = data[0].meanings[0].definitions[0].definition;
        document.getElementById("definition").innerText = `${data[0].word}: ${meaning}`;
    }
    catch (error) {
        document.getElementById("definition").innerText = "Error fetching data. Please try again.";
    }
}

document.getElementById("getDefinition").addEventListener("click", fetchDefinition);

