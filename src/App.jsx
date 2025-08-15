import { useState, useEffect } from "react";
import Axios from "axios";
import "./App.css";

function App() {
  const [catFact, setCatFact] = useState("");
  const [catImage, setCatImage] = useState("");
  const [catFavorites, setCatFavorites] = useState([]);

  const [dogFact, setDogFact] = useState("");
  const [dogImage, setDogImage] = useState("");
  const [dogFavorites, setDogFavorites] = useState([]);

  const [savedMessage, setSavedMessage] = useState({ cat: false, dog: false });

  const fallbackDogFacts = [
    "Dogs have three eyelids.",
    "A Greyhound can run up to 45 mph.",
    "Dogs' sense of smell is 40 times better than humans.",
    "Dogs' nose prints are unique, like human fingerprints.",
    "Dogs can hear 4 times as far as humans."
  ];

  const fetchCatData = async () => {
    try {
      const factRes = await Axios.get("https://catfact.ninja/fact");
      const imgRes = await Axios.get("https://api.thecatapi.com/v1/images/search");
      setCatFact(factRes.data.fact);
      setCatImage(imgRes.data[0]?.url || "");
    } catch (err) {
      console.error("Error fetching cat data:", err);
      setCatFact("Error fetching cat fact");
    }
  };

  const fetchDogData = async () => {
    try {
      const factRes = await Axios.get("https://dog-api.kinduff.com/api/facts?number=1");
      const fact = factRes.data.facts?.[0] || fallbackDogFacts[Math.floor(Math.random() * fallbackDogFacts.length)];
      setDogFact(fact);

      const imgRes = await Axios.get("https://dog.ceo/api/breeds/image/random");
      setDogImage(imgRes.data.message || "");
    } catch (err) {
      console.error("Error fetching dog data:", err);
      const fact = fallbackDogFacts[Math.floor(Math.random() * fallbackDogFacts.length)];
      setDogFact(fact);
      setDogImage("");
    }
  };

  const addToFavorites = (type) => {
    if (type === "cat" && catFact && !catFavorites.includes(catFact)) {
      const newFavorites = [...catFavorites, catFact];
      setCatFavorites(newFavorites);
      localStorage.setItem("catFavorites", JSON.stringify(newFavorites));
      setSavedMessage((prev) => ({ ...prev, cat: true }));
      setTimeout(() => setSavedMessage((prev) => ({ ...prev, cat: false })), 1500);
    }
    if (type === "dog" && dogFact && !dogFavorites.includes(dogFact)) {
      const newFavorites = [...dogFavorites, dogFact];
      setDogFavorites(newFavorites);
      localStorage.setItem("dogFavorites", JSON.stringify(newFavorites));
      setSavedMessage((prev) => ({ ...prev, dog: true }));
      setTimeout(() => setSavedMessage((prev) => ({ ...prev, dog: false })), 1500);
    }
  };

  const removeFromFavorites = (type, fact) => {
    if (type === "cat") {
      const updated = catFavorites.filter((f) => f !== fact);
      setCatFavorites(updated);
      localStorage.setItem("catFavorites", JSON.stringify(updated));
    }
    if (type === "dog") {
      const updated = dogFavorites.filter((f) => f !== fact);
      setDogFavorites(updated);
      localStorage.setItem("dogFavorites", JSON.stringify(updated));
    }
  };

  useEffect(() => {
    const storedCatFav = JSON.parse(localStorage.getItem("catFavorites")) || [];
    const storedDogFav = JSON.parse(localStorage.getItem("dogFavorites")) || [];
    setCatFavorites(storedCatFav);
    setDogFavorites(storedDogFav);

    fetchCatData();
    fetchDogData();
  }, []);

  return (
    <div className="App">
      <h1>CAT FACTS</h1>
      <div className="card">
        {catImage && <img className="pic" src={catImage} alt="Cat" />}
        <div className="fact-box">
          <p>{catFact || "Loading cat fact..."}</p>
          <div className="buttons">
            <button onClick={fetchCatData}>New Cat Fact</button>
            <button onClick={() => addToFavorites("cat")} disabled={!catFact}>
              ❤️ Like
            </button>
          </div>
          {savedMessage.cat && <p>✅ Saved!</p>}
        </div>
      </div>

      <div className="favorites">
        <h3>Cat Favorites</h3>
        {catFavorites.length > 0 ? (
          <ul>
            {catFavorites.map((fact, i) => (
              <li key={i}>
                {fact} <button onClick={() => removeFromFavorites("cat", fact)}>❌</button>
              </li>
            ))}
          </ul>
        ) : (
          <p>No favorites yet.</p>
        )}
      </div>

      <h1>DOG FACTS</h1>
      <div className="card">
        {dogImage && <img className="pic" src={dogImage} alt="Dog" />}
        <div className="fact-box">
          <p>{dogFact || "Loading dog fact..."}</p>
          <div className="buttons">
            <button onClick={fetchDogData}>New Dog Fact</button>
            <button onClick={() => addToFavorites("dog")} disabled={!dogFact}>
              ❤️ Like
            </button>
          </div>
          {savedMessage.dog && <p>✅ Saved!</p>}
        </div>
      </div>

      <div className="favorites">
        <h3>Dog Favorites</h3>
        {dogFavorites.length > 0 ? (
          <ul>
            {dogFavorites.map((fact, i) => (
              <li key={i}>
                {fact} <button onClick={() => removeFromFavorites("dog", fact)}>❌</button>
              </li>
            ))}
          </ul>
        ) : (
          <p>No favorites yet.</p>
        )}
      </div>
    </div>
  );
}

export default App;

