# SafeHer - AI Impact & Ethics Statement

SafeHer utilizes an **On-Device Proactive Safety Engine** that calculates safety scores and recommendations entirely on the client's device. This document outlines our AI philosophy, data privacy, and future machine learning roadmap.

---

## 1. Proactive vs. Reactive AI
Most safety applications react *after* an emergency has occurred by triggering alerts. SafeHer's AI is **preventative**:
- It evaluates route safety *before* the user starts a journey.
- It analyzes environmental parameters (time of day, road lighting, street type, foot traffic, and community incident logs) to suggest safer alternative routes.
- It calculates an active **Safety Score (0-100)** to help users make informed decisions.

---

## 2. Privacy-First Edge Computing
In personal safety, location data is highly sensitive. Standard cloud-based tracking exposes users to hacking, corporate profiling, or government surveillance.
- **Zero Cloud Footprint**: SafeHer's safety engine runs entirely inside the user's browser via local JavaScript rules.
- **No Data Harvesting**: Your coordinates, route history, and incident reports are stored in local `localStorage`/`IndexedDB` caches. They are never transmitted to external servers.
- **100% Offline Capability**: Since the AI engine is rule-based and local, it works in basements, underground subways, and remote areas with zero network connectivity.

---

## 3. Transparency & Explainability
Unlike black-box neural networks, SafeHer's AI is **fully transparent**. The "Ride Guardian" view explains exactly *why* a route has a certain score:
- *Example*: A score of `42/100` is displayed alongside clear parameters: *"Poor road lighting (25%), low crowd density, and 3 recent harassment reports in this area."*
This transparency builds trust and empowers the user to verify the AI's logic.

---

## 4. Future Machine Learning Roadmap (v2.0)
Our rule-based engine is designed to be **ML-Ready**. In future versions, we will transition to on-device federated learning:
1. **Anomaly Detection Models**: Training local TinyML models to learn the user's typical walking speed, gait, and route habits to auto-detect falls, pocket-snatches, or sudden runs.
2. **Federated Crowdsourcing**: Aggregating anonymized safety scores using federated learning to update regional safety maps without ever exposing individual user coordinates.
3. **Voice Keyword SOS**: Training local hotword detection models (Web Speech API) to trigger SOS via voice keywords (e.g., *"Help, Help!"*) completely offline.
