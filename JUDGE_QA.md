# SafeHer - Hackathon Judge & Investor Q&A Prep

This document prepares the pitching team for common questions from technical judges, product designers, and venture capitalists.

---

## 🛠️ Technical Q&A (For Tech Judges)

### **Q1: You claim the app is offline-first. How does it send SMS/WhatsApp alerts if the user has no internet or mobile data?**
- **Answer**: 
  > *"SafeHer uses native browser deep links (`sms:` and `https://wa.me/`). If the user is offline but has cellular signal, the SMS deep link opens their native messaging app with the pre-filled coordinates, allowing them to send the message in one click. If they have mobile data, the WhatsApp link does the same. By avoiding a cloud backend, we ensure the app works instantly without API delays, paid gateways, or database lookups."*

### **Q2: If the GPS signal is lost (e.g., in a basement or tunnel), how do you avoid sending inaccurate coordinates?**
- **Answer**: 
  > *"We implement **Last-Known Location Caching** in our Geolocation service. The app continuously tracks and caches the latest high-accuracy coordinates in localStorage. If the GPS signal fails, the SOS payload automatically packages the last known coordinates, clearly labeled with the time they were recorded (e.g., 'Last tracked: 3 minutes ago'). This prevents the app from sending blank coordinates or crashing."*

### **Q3: Audio and video recordings are heavy. How do you store them locally without crashing the browser's storage limits?**
- **Answer**: 
  > *"We capture audio using the `MediaRecorder` API and convert the blobs into base64 data URLs. They are stored in browser memory/localStorage for immediate SOS attachment. Because we target short, high-value evidence clips (e.g., 10 seconds), the storage footprint is under 500KB per clip, well within the browser's 5MB localStorage limit. In version 2.0, we will transition to `IndexedDB` which allows up to hundreds of megabytes of local storage."*

---

## 💼 Business & Product Q&A (For Investors/Incubators)

### **Q4: Why wouldn't Google Maps or WhatsApp just build this?**
- **Answer**: 
  > *"Google Maps is built for **navigation and utility**, not safety. WhatsApp is built for **communication**. WhatsApp shares location, but it cannot monitor route deviations, detect unexpected stops, or record audio/video evidence. SafeHer acts as a **proactive safety layer** that sits alongside transport apps (Uber, Ola, Rapido). Our focus is on B2B safety dashboards for universities and corporates, which is a market Google and Meta do not address."*

### **Q5: What is your B2B go-to-market strategy?**
- **Answer**: 
  > *"We are targeting **Universities and College Hostels** as our entry point. Campuses have a legal and moral responsibility for student safety. We provide them with a B2B dashboard that monitors student hostel check-ins. If a student does not check in by their curfew, the dashboard alerts campus security with their last known location. This provides colleges with active safety compliance, and drives B2C adoption among students."*

### **Q6: B2C safety apps historically have low retention. How will you keep users engaged?**
- **Answer**: 
  > *"Traditional safety apps are only opened during emergencies, leading to low retention. SafeHer is a daily utility. Through **Ride Guardian**, users open the app every time they take an auto, cab, or walk home to check their route's safety score. This shifts the user behavior from reactive emergency usage to proactive daily transit planning."*
