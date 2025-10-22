# Caller Tune Player POC - TrustGrid DCom

This repository contains the Proof of Concept (POC) for the Caller Tune playback module developed as part of the TrustGrid DCom communication system.  
The objective of this POC is to validate real-time playback and API-based music integration using the Jamendo Developer API.

---

## Overview

The Caller Tune Player demonstrates the ability to fetch, stream, and control royalty-free instrumental music directly from the Jamendo API.  
The application is designed as a lightweight front-end prototype built using standard web technologies (HTML, CSS, and JavaScript) and serves as a foundation for future integration into the TrustGrid ecosystem.

---

## Features

- Fetches 100–150 royalty-free instrumental tracks from Jamendo.
- Real-time audio streaming using Jamendo's public API.
- Playback controls including Play, Pause, and Replay.
- No licensing or region restrictions for the tracks fetched.
- Front-end only implementation with no backend dependency.


| **Parameter**     | **Value**                          | **Description**                                                                                                                   |
| ----------------- | ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| **Client ID**     | `381467f4`                         | Public identifier used for authenticating all Jamendo API requests.                                                               |
| **Client Secret** | `79c399d2bcead38e7f3e7bd10e752720` | Private key used only for server-side authentication. This credential is **not exposed or committed** in production environments. |
