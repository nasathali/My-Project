import { useEffect, useState } from "react";
import "./App.css";

const API = "http://localhost:5000/api/places";

function App() {
  const [places, setPlaces] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [plan, setPlan] = useState([]);
  const [selected, setSelected] = useState(null);
  const [admin, setAdmin] = useState(false);

  const [form, setForm] = useState({
    id: null,
    name: "",
    category: "Beach",
    icon: "📍",
    distance: "",
    openingHours: "",
    visitDuration: "",
    travelTips: "",
    mapUrl: "",
    description: "",
    image: "",
  });

  /* =========================
     IMAGE
  ========================= */

  const getPlaceImage = (place) => {
    if (place.image) {
      return place.image;
    }

    const images = {
      Beach: "/images/AKP Beach.jpg",

      Religious: "/images/new.jpg",

      Transport: "/images/bus.jpg",

      Cultural: "/images/marect.jpg",

      Commercial: "/images/food.jpg",

      Nature: "/images/WATER.jpg",

      Educational:
        "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800&q=80",

      Civic:
        "https://images.unsplash.com/photo-1589994965851-a8f479c573a9?auto=format&fit=crop&w=800&q=80",
    };

    return images[place.category] || images.Beach;
  };

  /* =========================
     GET PLACES
  ========================= */

  useEffect(() => {
    fetch(API)
      .then((res) => res.json())
      .then((data) => {
        setPlaces(
          data.map((place) => ({
            ...place,
            id: place._id,
          })),
        );
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  /* =========================
     SEARCH + FILTER
  ========================= */

  const filteredPlaces = places.filter((place) => {
    const text = search.toLowerCase();

    const searchMatch =
      place.name?.toLowerCase().includes(text) ||
      place.category?.toLowerCase().includes(text) ||
      place.description?.toLowerCase().includes(text);

    const categoryMatch = category === "All" || place.category === category;

    return searchMatch && categoryMatch;
  });

  /* =========================
     ADD TO PLAN
  ========================= */

  const addToPlan = (place) => {
    const exists = plan.some((item) => item.id === place.id);

    if (exists) {
      setPlan(plan.filter((item) => item.id !== place.id));
    } else {
      setPlan([...plan, place]);
    }
  };

  /* =========================
     FORM
  ========================= */

  const changeForm = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const clearForm = () => {
    setForm({
      id: null,
      name: "",
      category: "Beach",
      icon: "📍",
      distance: "",
      openingHours: "",
      visitDuration: "",
      travelTips: "",
      mapUrl: "",
      description: "",
      image: "",
    });
  };

  /* =========================
     SAVE PLACE
  ========================= */

  const savePlace = async (e) => {
    e.preventDefault();

    const data = {
      name: form.name,
      category: form.category,
      icon: form.icon,
      distance: form.distance,
      openingHours: form.openingHours,
      visitDuration: form.visitDuration,
      travelTips: form.travelTips,
      mapUrl: form.mapUrl,
      description: form.description,
      image: form.image,
    };

    try {
      let response;

      if (form.id) {
        response = await fetch(`${API}/${form.id}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        });
      } else {
        response = await fetch(API, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        });
      }

      const saved = await response.json();

      if (!response.ok) {
        throw new Error(saved.message || "Save failed");
      }

      const newPlace = {
        ...saved,
        id: saved._id,
      };

      if (form.id) {
        setPlaces(
          places.map((place) => (place.id === form.id ? newPlace : place)),
        );
      } else {
        setPlaces([...places, newPlace]);
      }

      clearForm();

      alert("Place saved successfully!");
    } catch (error) {
      console.log(error);
      alert("Something went wrong!");
    }
  };

  /* =========================
     EDIT
  ========================= */

  const editPlace = (place) => {
    setForm({
      id: place.id,
      name: place.name || "",
      category: place.category || "Beach",
      icon: place.icon || "📍",
      distance: place.distance || "",
      openingHours: place.openingHours || "",
      visitDuration: place.visitDuration || "",
      travelTips: place.travelTips || "",
      mapUrl: place.mapUrl || "",
      description: place.description || "",
      image: place.image || "",
    });

    setAdmin(true);

    window.scrollTo({
      top: document.body.scrollHeight,
      behavior: "smooth",
    });
  };

  /* =========================
     DELETE
  ========================= */

  const deletePlace = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this place?",
    );

    if (!confirmDelete) {
      return;
    }

    try {
      const response = await fetch(`${API}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Delete failed");
      }

      setPlaces(places.filter((place) => place.id !== id));

      setPlan(plan.filter((place) => place.id !== id));

      if (selected?.id === id) {
        setSelected(null);
      }

      alert("Place deleted!");
    } catch (error) {
      console.log(error);
      alert("Delete failed!");
    }
  };

  /* =========================
     SCROLL
  ========================= */

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <div className="App">
      {/* =========================
          NAVBAR
      ========================= */}

      <nav className="navbar">
        <div className="brand" onClick={() => scrollToSection("home")}>
          <div className="brand-icon">🌴</div>

          <div>
            <h2>Akkaraipattu</h2>
            <span>DAYTRAIL</span>
          </div>
        </div>

        <div className="nav-links">
          <button onClick={() => scrollToSection("home")}>Home</button>

          <button onClick={() => scrollToSection("places")}>Places</button>

          <button onClick={() => scrollToSection("plan")}>
            My Plan <b>{plan.length}</b>
          </button>

          <button onClick={() => scrollToSection("about")}>About</button>

          <button className="admin-nav" onClick={() => setAdmin(!admin)}>
            {admin ? "User View" : "Admin"}
          </button>
        </div>
      </nav>

      {/* =========================
          HERO
      ========================= */}

      <section id="home" className="hero">
        <div className="hero-content">
          <div className="hero-tag">DISCOVER AKKARAIPATTU</div>

          <h1>
            Your Day.
            <br />
            <span>Your Journey.</span>
          </h1>

          <p>
            Explore beautiful places, discover local attractions and create your
            perfect one-day journey around Akkaraipattu.
          </p>

          <div className="hero-buttons">
            <button
              className="primary-btn"
              onClick={() => scrollToSection("places")}
            >
              Explore Places →
            </button>

            <button
              className="secondary-btn"
              onClick={() => scrollToSection("plan")}
            >
              🗓️ My Day Plan
            </button>
          </div>

          <div className="hero-stats">
            <div>
              <strong>{places.length}+</strong>
              <span>Places</span>
            </div>

            <div>
              <strong>1</strong>
              <span>Perfect Day</span>
            </div>

            <div>
              <strong>25km</strong>
              <span>Local Area</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <img
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85"
            alt="Beach"
          />

          <div className="floating-card">
            <span>📍</span>

            <div>
              <strong>Explore Local</strong>
              <small>Akkaraipattu, Ampara</small>
            </div>
          </div>
        </div>
      </section>

      {/* =========================
          PLACES
      ========================= */}

      <section id="places" className="places-section">
        <div className="section-heading">
          <div>
            <span className="section-label">EXPLORE</span>

            <h2>
              Places Around
              <span> Akkaraipattu</span>
            </h2>

            <p>
              Discover interesting places and add them to your one-day travel
              plan.
            </p>
          </div>

          <div className="place-count">
            <strong>{filteredPlaces.length}</strong>
            <span>places found</span>
          </div>
        </div>

        {/* SEARCH */}

        <div className="search-area">
          <div className="search-box">
            <span>🔎</span>

            <input
              type="text"
              placeholder="Search places..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {search && <button onClick={() => setSearch("")}>✕</button>}
          </div>
        </div>

        {/* FILTER */}

        <div className="categories">
          {[
            "All",
            "Beach",
            "Religious",
            "Transport",
            "Cultural",
            "Commercial",
            "Nature",
            "Educational",
            "Civic",
          ].map((cat) => (
            <button
              key={cat}
              className={category === cat ? "active" : ""}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* =========================
            PLACE CARDS
        ========================= */}

        <div className="cards">
          {filteredPlaces.map((place) => {
            const added = plan.some((item) => item.id === place.id);

            return (
              <div className="place-wrapper" key={place.id}>
                <div className="place-card">
                  {/* IMAGE */}

                  <div className="image-area">
                    <img
                      src={getPlaceImage(place)}
                      alt={place.name}
                      className="place-image"
                    />

                    <span className="category-badge">{place.category}</span>

                    <span className="distance-badge">📍 {place.distance}</span>
                  </div>

                  {/* DETAILS */}

                  <div className="card-content">
                    <div className="place-title">
                      <div className="place-icon">{place.icon}</div>

                      <div>
                        <h3>{place.name}</h3>

                        <span>{place.category}</span>
                      </div>
                    </div>

                    <p className="description">{place.description}</p>

                    <div className="card-info">
                      <div>
                        <span>🕒</span>
                        <small>Opening</small>
                        <strong>{place.openingHours}</strong>
                      </div>

                      <div>
                        <span>⏱️</span>
                        <small>Visit</small>
                        <strong>
                          {place.visitDuration
                            ? `${place.visitDuration} min`
                            : "Flexible"}
                        </strong>
                      </div>
                    </div>

                    <div className="card-buttons">
                      <button
                        className="details-btn"
                        onClick={() =>
                          setSelected(selected?.id === place.id ? null : place)
                        }
                      >
                        {selected?.id === place.id
                          ? "Hide Details"
                          : "View Details →"}
                      </button>

                      <button
                        className={added ? "plan-btn added" : "plan-btn"}
                        onClick={() => addToPlan(place)}
                      >
                        {added ? "✓ Added" : "+ My Plan"}
                      </button>
                    </div>
                  </div>

                  {/* GOOGLE MAP */}

                  <div className="card-map">
                    <iframe
                      title={`Map of ${place.name}`}
                      src={`https://www.google.com/maps?q=${encodeURIComponent(
                        place.name + ", Akkaraipattu",
                      )}&output=embed`}
                      loading="lazy"
                    ></iframe>
                  </div>
                </div>

                {/* MORE DETAILS */}

                {selected?.id === place.id && (
                  <div className="details-panel">
                    <h3>📋 More Details</h3>

                    <p>
                      <strong>📍 Distance:</strong> {place.distance}
                    </p>

                    <p>
                      <strong>🕒 Opening Hours:</strong> {place.openingHours}
                    </p>

                    <p>
                      <strong>⏱️ Visit Duration:</strong>{" "}
                      {place.visitDuration
                        ? `${place.visitDuration} minutes`
                        : "Flexible"}
                    </p>

                    <p>
                      <strong>💡 Travel Tip:</strong>{" "}
                      {place.travelTips || "Plan your visit in advance."}
                    </p>

                    <a
                      href={
                        place.mapUrl ||
                        `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                          place.name + ", Akkaraipattu",
                        )}`
                      }
                      target="_blank"
                      rel="noreferrer"
                      className="map-button"
                    >
                      🗺️ Open in Google Maps
                    </a>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {filteredPlaces.length === 0 && (
          <div className="no-results">
            <div>🔎</div>

            <h3>No places found</h3>

            <p>Try another search or category.</p>
          </div>
        )}
      </section>

      {/* =========================
          PLAN
      ========================= */}

      <section id="plan" className="plan-section">
        <div className="plan-container">
          <div className="plan-heading">
            <span className="section-label">YOUR JOURNEY</span>

            <h2>My One-Day Plan</h2>

            <p>Build your perfect Akkaraipattu day trip.</p>
          </div>

          <div className="plan-summary">
            <div className="plan-number">{plan.length}</div>

            <div>
              <strong>Places Selected</strong>
              <span>Ready for your journey</span>
            </div>
          </div>

          {plan.length === 0 ? (
            <div className="empty-plan">
              <div className="empty-icon">🗓️</div>

              <h3>Your plan is empty</h3>

              <p>
                Explore places above and add your favourite locations to build
                your day.
              </p>

              <button onClick={() => scrollToSection("places")}>
                Explore Places →
              </button>
            </div>
          ) : (
            <div className="plan-list">
              {plan.map((place, index) => (
                <div className="plan-item" key={place.id}>
                  <div className="stop-number">{index + 1}</div>

                  <img src={getPlaceImage(place)} alt={place.name} />

                  <div className="plan-details">
                    <strong>{place.name}</strong>

                    <span>
                      {place.category}
                      {" • "}
                      {place.distance}
                    </span>
                  </div>

                  <button onClick={() => addToPlan(place)}>Remove</button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* =========================
          ADMIN
      ========================= */}

      {admin && (
        <section id="admin" className="admin-section">
          <div className="admin-container">
            <div className="admin-heading">
              <span className="section-label">MANAGEMENT</span>

              <h2>Admin Dashboard</h2>

              <p>Add, update and manage places in DayTrail.</p>
            </div>

            <form onSubmit={savePlace} className="admin-form">
              <h3>{form.id ? "✏️ Edit Place" : "➕ Add New Place"}</h3>

              <div className="form-grid">
                <input
                  name="name"
                  placeholder="Place Name"
                  value={form.name}
                  onChange={changeForm}
                  required
                />

                <select
                  name="category"
                  value={form.category}
                  onChange={changeForm}
                >
                  <option>Beach</option>
                  <option>Religious</option>
                  <option>Transport</option>
                  <option>Cultural</option>
                  <option>Commercial</option>
                  <option>Nature</option>
                  <option>Educational</option>
                  <option>Civic</option>
                </select>

                <input
                  name="icon"
                  placeholder="Icon"
                  value={form.icon}
                  onChange={changeForm}
                />

                <input
                  name="distance"
                  placeholder="Distance"
                  value={form.distance}
                  onChange={changeForm}
                  required
                />

                <input
                  name="openingHours"
                  placeholder="Opening Hours"
                  value={form.openingHours}
                  onChange={changeForm}
                />

                <input
                  name="visitDuration"
                  placeholder="Visit Duration (minutes)"
                  value={form.visitDuration}
                  onChange={changeForm}
                />

                <input
                  name="travelTips"
                  placeholder="Travel Tips"
                  value={form.travelTips}
                  onChange={changeForm}
                />

                <input
                  name="mapUrl"
                  placeholder="Google Maps URL"
                  value={form.mapUrl}
                  onChange={changeForm}
                />

                <input
                  name="image"
                  placeholder="Image URL"
                  value={form.image}
                  onChange={changeForm}
                />
              </div>

              <textarea
                name="description"
                placeholder="Place Description"
                value={form.description}
                onChange={changeForm}
              />

              <div className="form-buttons">
                <button type="submit">
                  {form.id ? "Update Place" : "Add Place"}
                </button>

                {form.id && (
                  <button
                    type="button"
                    className="cancel-btn"
                    onClick={clearForm}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            <div className="manage-list">
              <h3>Manage Places</h3>

              {places.map((place) => (
                <div className="manage-item" key={place.id}>
                  <div>
                    <strong>
                      {place.icon} {place.name}
                    </strong>

                    <span>
                      {place.category}
                      {" • "}
                      {place.distance}
                    </span>
                  </div>

                  <div>
                    <button
                      className="edit-btn"
                      onClick={() => editPlace(place)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => deletePlace(place.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* =========================
          ABOUT
      ========================= */}

      <section id="about" className="about-section">
        <div className="about-content">
          <span className="section-label">ABOUT DAYTRAIL</span>

          <h2>
            Discover More.
            <br />
            <span>Experience Akkaraipattu.</span>
          </h2>

          <p>
            Akkaraipattu DayTrail is a local tourism planning web application
            designed to help visitors discover interesting places around
            Akkaraipattu and create a simple one-day visit plan.
          </p>

          <div className="about-features">
            <div>
              <span>📍</span>
              <strong>Local Places</strong>
              <small>Discover places nearby</small>
            </div>

            <div>
              <span>🗓️</span>
              <strong>Day Planning</strong>
              <small>Build your visit plan</small>
            </div>

            <div>
              <span>🗺️</span>
              <strong>Easy Navigation</strong>
              <small>Find places on the map</small>
            </div>
          </div>
        </div>
      </section>

      {/* =========================
          FOOTER
      ========================= */}

      <footer>
        <div className="footer-brand">🌴 Akkaraipattu DayTrail</div>

        <p>Discover • Explore • Plan</p>

        <div className="footer-line"></div>

        <small>© 2026 ITE2953 Group Project</small>
      </footer>
    </div>
  );
}

export default App;
