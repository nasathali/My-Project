import { useState } from "react";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  // 10 Places in and around Akkaraipattu
  const [places, setPlaces] = useState([
    {
      id: 1,
      name: "Akkaraipattu Beach",
      category: "Beach",
      icon: "🏖️",
      distance: "2.0 km",
      openingHours: "Open 24 Hours",
      travelTips:
        "Best visited in the late afternoon for sunset views and fresh sea breeze.",
      mapUrl: "https://maps.google.com/?q=Akkaraipattu+Beach",
      description:
        "A popular coastal spot near town offering soft sand, ocean breezes, and local snack stalls.",
    },
    {
      id: 2,
      name: "akkaraipattu new mosque ",
      category: "Religious",
      icon: "🕌",
      distance: "500m",
      openingHours: "04:30 AM - 08:00 PM",
      travelTips: "Maintain silence and wear modest clothing when visiting.",
      mapUrl: "https://maps.google.com/?q=Akkaraipattu+Central+Mosque",
      description:
        "A major landmark and prominent central place of worship located in the heart of town.",
    },
    {
      id: 3,
      name: "Akkaraipattu Main Bus Stand",
      category: "Transport",
      icon: "🚌",
      distance: "0.2 km",
      openingHours: "Open 24 Hours",
      travelTips:
        "Check bus schedules early for long-distance travel to Colombo or Batticaloa.",
      mapUrl: "https://maps.google.com/?q=Akkaraipattu+Bus+Stand",
      description:
        "The primary public transit hub connecting Akkaraipattu to major Sri Lankan cities.",
    },
    {
      id: 4,
      name: "Akkaraipattu Market",
      category: "Cultural",
      icon: "🛍️",
      distance: "0.4 km",
      openingHours: "06:00 AM - 08:30 PM",
      travelTips:
        "Great place to buy fresh local produce, fish, spices, and traditional items.",
      mapUrl: "https://maps.google.com/?q=Akkaraipattu+Market",
      description:
        "A vibrant local marketplace packed with fresh regional goods, fruits, and traditional vendors.",
    },
    {
      id: 5,
      name: "Akkaraipattu Food City",
      category: "Commercial",
      icon: "🛒",
      distance: "0.6 km",
      openingHours: "08:00 AM - 10:00 PM",
      travelTips:
        "Ideal stop for purchasing groceries, household items, packaged snacks, and supplies.",
      mapUrl: "https://maps.google.com/?q=Cargills+Food+City+Akkaraipattu",
      description:
        "A convenient modern supermarket outlet located on the main road of Akkaraipattu.",
    },
    {
      id: 6,
      name: "Akkaraipattu Water Park",
      category: "Nature",
      icon: "🌊",
      distance: "1.8 km",
      openingHours: "08:00 AM - 06:00 PM",
      travelTips:
        "A fun recreational location suitable for family outings and evening relaxation.",
      mapUrl: "https://maps.google.com/?q=Akkaraipattu+Water+Park",
      description:
        "A local recreational spot features water areas and play facilities for visitors.",
    },
    {
      id: 7,
      name: "Akkaraipattu Technical College",
      category: "Educational",
      icon: "🎓",
      distance: "1.2 km",
      openingHours: "08:00 AM - 04:15 PM",
      travelTips:
        "Visitors should check with security at the entrance prior to entering.",
      mapUrl: "https://maps.google.com/?q=Technical+College+Akkaraipattu",
      description:
        "A prominent technical education institute training students in IT, media, and engineering skills.",
    },
    {
      id: 8,
      name: "Akkaraipattu VTA Centre",
      category: "Educational",
      icon: "🏫",
      distance: "1.0 km",
      openingHours: "08:00 AM - 04:30 PM",
      travelTips:
        "Offers various vocational courses and skills training programs.",
      mapUrl: "https://maps.google.com/?q=VTA+Akkaraipattu",
      description:
        "Vocational Training Authority center supporting career development and skill training.",
    },
    {
      id: 9,
      name: "Akkaraipattu Divisional Secretariat",
      category: "Civic",
      icon: "🏛️",
      distance: "0.8 km",
      openingHours: "08:30 AM - 04:15 PM (Weekdays)",
      travelTips:
        "Official administrative hub for regional services and public affairs.",
      mapUrl: "https://maps.google.com/?q=Divisional+Secretariat+Akkaraipattu",
      description:
        "The primary government administrative body managing local regional administration.",
    },
    {
      id: 10,
      name: "Akkaraipattu Police Station",
      category: "Civic",
      icon: "🚔",
      distance: "0.3 km",
      openingHours: "Open 24 Hours",
      travelTips:
        "Available round-the-clock for emergencies and public assistance.",
      mapUrl: "https://maps.google.com/?q=Police+Station+Akkaraipattu",
      description:
        "Main law enforcement center maintaining security and law order in the town.",
    },
  ]);

  // One-Day Travel Planner State
  const [dayPlan, setDayPlan] = useState([]);

  // Details Modal State
  const [selectedPlace, setSelectedPlace] = useState(null);

  // Admin Mode & Form State
  const [showAdmin, setShowAdmin] = useState(false);
  const [formData, setFormData] = useState({
    id: null,
    name: "",
    category: "Beach",
    icon: "📍",
    distance: "",
    openingHours: "",
    travelTips: "",
    mapUrl: "",
    description: "",
  });

  // Search & Category Filter
  const filteredPlaces = places.filter((place) => {
    const query = search.toLowerCase().trim();
    const searchMatch =
      place.name.toLowerCase().includes(query) ||
      place.description.toLowerCase().includes(query) ||
      place.category.toLowerCase().includes(query) ||
      place.travelTips.toLowerCase().includes(query);

    const categoryMatch = category === "All" || place.category === category;

    return searchMatch && categoryMatch;
  });

  // Smooth Scroll
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  // Add / Remove from Day Plan
  const togglePlan = (place) => {
    if (dayPlan.find((item) => item.id === place.id)) {
      setDayPlan(dayPlan.filter((item) => item.id !== place.id));
    } else {
      setDayPlan([...dayPlan, place]);
    }
  };

  // Admin Actions
  const handleAdminSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.distance) {
      alert("Please fill in the required fields (Name and Distance)");
      return;
    }

    if (formData.id) {
      setPlaces(
        places.map((p) => (p.id === formData.id ? { ...formData } : p)),
      );
      alert("Place updated successfully!");
    } else {
      const newEntry = { ...formData, id: Date.now() };
      setPlaces([...places, newEntry]);
      alert("New place added successfully!");
    }

    setFormData({
      id: null,
      name: "",
      category: "Beach",
      icon: "📍",
      distance: "",
      openingHours: "",
      travelTips: "",
      mapUrl: "",
      description: "",
    });
  };

  const handleEdit = (place) => {
    setFormData(place);
    scrollToSection("admin");
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this place?")) {
      setPlaces(places.filter((p) => p.id !== id));
      setDayPlan(dayPlan.filter((p) => p.id !== id));
    }
  };

  return (
    <div className="App">
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo">🌴 Akkaraipattu DayTrail</div>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#places">Places</a>
          <a href="#plan">My Day Plan ({dayPlan.length})</a>
          <a href="#about">About</a>
          <button
            className="admin-toggle-btn"
            onClick={() => setShowAdmin(!showAdmin)}
          >
            {showAdmin ? "User View" : "Admin Dashboard"}
          </button>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section id="home" className="hero">
        <div className="hero-content">
          <p className="welcome-text">DISCOVER AKKARAIPATTU</p>
          <h1>
            Explore Akkaraipattu
            <br />
            <span>Plan Your Perfect Day</span>
          </h1>
          <p className="hero-description">
            Discover key spots, beaches, town landmarks, educational places, and
            cultural hubs around Akkaraipattu.
          </p>
          <button
            className="hero-button"
            onClick={() => scrollToSection("places")}
          >
            Explore Places
          </button>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80"
            alt="Akkaraipattu Coast"
          />
        </div>
      </section>

      {/* PLACES SECTION */}
      <section id="places" className="places">
        <h2>Explore Places of Interest</h2>
        <p className="section-description">
          Find attractions located around Akkaraipattu and build your personal
          itinerary.
        </p>

        {/* SEARCH BOX */}
        <div className="search-box">
          <input
            type="text"
            placeholder="Search by location name, category, or tips..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button className="clear-search-btn" onClick={() => setSearch("")}>
              ✕
            </button>
          )}
        </div>

        {/* CATEGORY FILTERS */}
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
              className={category === cat ? "active-category" : ""}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* CARDS GRID */}
        <div className="cards">
          {filteredPlaces.length > 0 ? (
            filteredPlaces.map((place) => {
              const inPlan = dayPlan.some((item) => item.id === place.id);
              return (
                <div className="card" key={place.id}>
                  <div className="icon">{place.icon}</div>
                  <h3>{place.name}</h3>
                  <span className="category-label">{place.category}</span>
                  <p className="distance-badge">📍 {place.distance} away</p>
                  <p>{place.description}</p>

                  <div className="card-actions">
                    <button
                      className="details-button"
                      onClick={() => setSelectedPlace(place)}
                    >
                      View Details
                    </button>

                    <button
                      className={inPlan ? "plan-btn in-plan" : "plan-btn"}
                      onClick={() => togglePlan(place)}
                    >
                      {inPlan ? "✓ In My Plan" : "+ Add to Plan"}
                    </button>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="no-results">
              <h3>No places found</h3>
              <p>
                Try searching another term or choosing a different category.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ONE-DAY VISIT PLANNER */}
      <section id="plan" className="planner-section">
        <h2>🗓️ Your One-Day Visit Plan</h2>
        <p>
          Select places from above to assemble your travel schedule (
          {dayPlan.length} places selected).
        </p>

        {dayPlan.length === 0 ? (
          <div className="empty-plan">
            <p>
              Your itinerary is empty. Click <strong>"+ Add to Plan"</strong> on
              any place to add it here!
            </p>
          </div>
        ) : (
          <div className="plan-list">
            {dayPlan.map((item, index) => (
              <div className="plan-card" key={item.id}>
                <span className="step-number">Stop {index + 1}</span>
                <div className="plan-info">
                  <h4>
                    {item.icon} {item.name}
                  </h4>
                  <p>
                    <strong>Distance:</strong> {item.distance} |{" "}
                    <strong>Hours:</strong> {item.openingHours}
                  </p>
                </div>
                <button
                  className="remove-plan-btn"
                  onClick={() => togglePlan(item)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* DETAILED PLACE MODAL */}
      {selectedPlace && (
        <div className="modal-overlay" onClick={() => setSelectedPlace(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              className="close-modal"
              onClick={() => setSelectedPlace(null)}
            >
              ✕
            </button>
            <h2>
              {selectedPlace.icon} {selectedPlace.name}
            </h2>
            <span className="category-label">{selectedPlace.category}</span>
            <hr />
            <p>
              <strong>📍 Distance:</strong> {selectedPlace.distance}
            </p>
            <p>
              <strong>⏰ Opening Hours:</strong> {selectedPlace.openingHours}
            </p>
            <p>
              <strong>📝 Description:</strong> {selectedPlace.description}
            </p>
            <p>
              <strong>💡 Travel Tip:</strong> {selectedPlace.travelTips}
            </p>

            <a
              href={selectedPlace.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="map-link-btn"
            >
              🗺️ Open Location in Google Maps
            </a>
          </div>
        </div>
      )}

      {/* ADMIN PANEL */}
      {showAdmin && (
        <section id="admin" className="admin-section">
          <h2>🔐 Administrator Dashboard</h2>
          <p>
            Add, edit, or delete tourist and town places around Akkaraipattu.
          </p>

          <form className="admin-form" onSubmit={handleAdminSubmit}>
            <h3>{formData.id ? "Edit Place" : "Add New Place"}</h3>

            <div className="form-group">
              <label>Place Name*</label>
              <input
                type="text"
                placeholder="e.g. Akkaraipattu Clock Tower"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Category</label>
                <select
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                >
                  <option value="Beach">Beach</option>
                  <option value="Religious">Religious</option>
                  <option value="Transport">Transport</option>
                  <option value="Cultural">Cultural</option>
                  <option value="Commercial">Commercial</option>
                  <option value="Nature">Nature</option>
                  <option value="Educational">Educational</option>
                  <option value="Civic">Civic</option>
                </select>
              </div>

              <div className="form-group">
                <label>Icon Emoji</label>
                <input
                  type="text"
                  value={formData.icon}
                  onChange={(e) =>
                    setFormData({ ...formData, icon: e.target.value })
                  }
                />
              </div>

              <div className="form-group">
                <label>Distance*</label>
                <input
                  type="text"
                  placeholder="e.g. 0.5 km"
                  value={formData.distance}
                  onChange={(e) =>
                    setFormData({ ...formData, distance: e.target.value })
                  }
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Opening Hours</label>
              <input
                type="text"
                placeholder="e.g. 08:00 AM - 06:00 PM"
                value={formData.openingHours}
                onChange={(e) =>
                  setFormData({ ...formData, openingHours: e.target.value })
                }
              />
            </div>

            <div className="form-group">
              <label>Travel Tips</label>
              <input
                type="text"
                placeholder="Useful tips..."
                value={formData.travelTips}
                onChange={(e) =>
                  setFormData({ ...formData, travelTips: e.target.value })
                }
              />
            </div>

            <div className="form-group">
              <label>Google Maps Link</label>
              <input
                type="text"
                placeholder="https://maps.google.com/..."
                value={formData.mapUrl}
                onChange={(e) =>
                  setFormData({ ...formData, mapUrl: e.target.value })
                }
              />
            </div>

            <div className="form-group">
              <label>Description</label>
              <textarea
                rows="3"
                placeholder="Detailed description..."
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
              ></textarea>
            </div>

            <div className="form-actions">
              <button type="submit" className="save-btn">
                {formData.id ? "Update Place" : "Save Place"}
              </button>
              {formData.id && (
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() =>
                    setFormData({
                      id: null,
                      name: "",
                      category: "Beach",
                      icon: "📍",
                      distance: "",
                      openingHours: "",
                      travelTips: "",
                      mapUrl: "",
                      description: "",
                    })
                  }
                >
                  Cancel Edit
                </button>
              )}
            </div>
          </form>

          {/* ADMIN TABLE */}
          <h3>Manage Registered Places</h3>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Icon</th>
                <th>Name</th>
                <th>Category</th>
                <th>Distance</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {places.map((place) => (
                <tr key={place.id}>
                  <td>{place.icon}</td>
                  <td>{place.name}</td>
                  <td>{place.category}</td>
                  <td>{place.distance}</td>
                  <td>
                    <button
                      className="edit-btn"
                      onClick={() => handleEdit(place)}
                    >
                      Edit
                    </button>
                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(place.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {/* ABOUT */}
      <section id="about" className="about">
        <h2>About Akkaraipattu DayTrail</h2>
        <p>
          Akkaraipattu DayTrail is a local web application designed to help
          tourists and locals discover points of interest within Akkaraipattu
          and easily arrange a one-day trip.
        </p>
      </section>

      {/* FOOTER */}
      <footer>
        <h3>🌴 Akkaraipattu DayTrail</h3>
        <p>Discover • Explore • Plan</p>
        <p>© 2026 Akkaraipattu DayTrail - ITE2953 Group Project</p>
      </footer>
    </div>
  );
}

export default App;
