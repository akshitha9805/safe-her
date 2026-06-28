# SafeHer - System Architecture & Diagrams

This document outlines the technical architecture, state flow, component hierarchies, and user journeys for the SafeHer personal safety platform.

---

## 1. System Architecture Diagram

SafeHer is built as a client-side, offline-first Progressive Web App (PWA). All computation, storage, and media captures are executed locally.

```mermaid
graph TD
    subgraph Browser_Environment [Browser Client-Side Sandbox]
        subgraph UI_Layer [UI & Page Layer]
            App[App.jsx Router] --> Home[Home Page]
            App --> MapPage[Map Page]
            App --> Contacts[Contacts Page]
            App --> Reports[Reports Page]
            App --> Profile[Profile Page]
        end

        subgraph State_Management [State & Context Layer]
            Ctx[AppContext.jsx]
            Ctx -->|State Sync| Home
            Ctx -->|State Sync| MapPage
            Ctx -->|State Sync| Contacts
            Ctx -->|State Sync| Reports
            Ctx -->|State Sync| Profile
        end

        subgraph Local_Services [Local Services Layer]
            SE[safetyEngine.js] <-->|Evaluate Risk & Routes| Ctx
            Store[storage.js] <-->|CRUD Operations| Ctx
        end

        subgraph Device_APIs [Native Browser Device APIs]
            GPS[Geolocation API] -->|Coordinates| Ctx
            Audio[Web Audio / MediaRecorder] -->|Audio Blobs| Ctx
            RTC[WebRTC Camera] -->|Video Snapshots| Ctx
            Clip[Clipboard API] -->|Copy Alert SMS| Ctx
        end

        subgraph Client_Storage [Offline Storage]
            LS[(localStorage)] <-->|Save Contacts, Reports & GPS Cache| Store
            IDB[(IndexedDB / Local State)] <-->|Save Audio/Video evidence| Store
        end
    end

    subgraph External_Integrations [External Native Triggers]
        SMS[Native SMS App] <--- |sms: Deep Link| Home
        WA[WhatsApp App] <--- |wa.me Deep Link| Home
        Dial[Phone Dialer] <--- |tel: Deep Link| Home
    end
```

---

## 2. Component Hierarchy Diagram

The component tree illustrates how state-driven layouts coordinate reusable elements:

```mermaid
graph TD
    App[App.jsx] --> AppProvider[AppContext.jsx / AppProvider]
    AppProvider --> Layout[Mobile Container Shell]
    
    Layout --> Header[Offline Status Banner]
    Layout --> MainContent[Page Renderer]
    Layout --> BottomNav[BottomNav.jsx]
    
    MainContent --> HomeView[Home.jsx]
    HomeView --> SOSBtn[SOSButton.jsx]
    HomeView --> Location[LocationChip.jsx]
    HomeView --> AIWidget[SafetyInsight.jsx]
    HomeView --> Rec[MediaRecorder.jsx]
    HomeView --> CRing[CountdownRing.jsx]
    
    MainContent --> MapView[MapPage.jsx]
    MapView --> SMap[SafeMap.jsx]
    MapView --> RouteRec[RouteRecommender.jsx]
    
    MainContent --> ContactsView[Contacts.jsx]
    ContactsView --> CCard[ContactCard.jsx]
    ContactsView --> EState1[EmptyState.jsx]
    
    MainContent --> ReportsView[Reports.jsx]
    ReportsView --> EState2[EmptyState.jsx]
    
    Layout --> Overlay[ConfirmDialog.jsx]
```

---

## 3. State Flow Diagram (SOS Alert Lifecycle)

The state machine for the emergency SOS alert countdown and trigger flow:

```mermaid
stateDiagram-v2
    [*] --> Idle : App Boots / Load cached coordinates
    
    Idle --> Countdown : User taps SOS Button
    
    state Countdown {
        [*] --> TimerRun : Initialize countdown = 3s
        TimerRun --> TimerRun : Decrement countdown every 1s
    }
    
    Countdown --> Idle : User taps Cancel before 0s
    
    Countdown --> ActiveSOS : Countdown reaches 0s
    
    state ActiveSOS {
        [*] --> NotifyContacts : Generate SMS & WhatsApp deep links
        NotifyContacts --> RecordEvidence : Auto-start Web Audio / WebRTC camera
        RecordEvidence --> AwaitDeactivation : Prompt "I'm Safe Now"
    }
    
    ActiveSOS --> Idle : User enters verification / taps "I'm Safe Now"
    Idle --> [*]
```

---

## 4. User Journey Flow (Ride Guardian & Check-In)

The flow followed when a user triggers the Ride Guardian transit monitoring system:

```mermaid
graph TD
    A[Start Transit Journey] --> B[Enter Destination & Route in Map Tab]
    B --> C[Safety Engine evaluates route parameters]
    C -->|High Safety Score| D[Start Ride Guardian]
    C -->|Low Safety Score| E[AI warns user and suggests Alternative Route]
    E --> D
    
    D --> F[Start journey ETA timer]
    D --> G[Monitor Geolocation coordinates]
    
    G -->|Deviation or Stop Detected| H[AI reduces Safety Score & flashes Warning]
    G -->|Normal Transit| I[Ride Progresses]
    
    F -->|Timer Expires & No Check-in| J[Trigger Safety Check-in prompt]
    J -->|User taps 'I am Safe'| K[Stop Ride Guardian & save check-in status]
    J -->|User ignores for 30s| L[Auto-trigger SOS Mode & notify contacts]
    
    I -->|Reached Destination| K
```
