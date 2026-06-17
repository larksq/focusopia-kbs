---
doc_type: short
full_text: sources/0223 - Acoustic Drone Package Delivery Detection.md
---

# 0223. Acoustic Drone Package Delivery Detection

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Acoustic Drone Package Delivery Detection
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.09991v1
- PDF: https://arxiv.org/pdf/2602.09991v1

## Abstract-backed summary

In recent years, the illicit use of unmanned aerial vehicles (UAVs) for deliveries in restricted
area such as prisons became a significant security challenge. While numerous studies have focused on
UAV detection or localization, little attention has been given to delivery events identification.
This study presents the first acoustic package delivery detection algorithm using a ground-based
microphone array. The proposed method estimates both the drone's propeller speed and the delivery
event using solely acoustic features. A deep neural network detects the presence of a drone and
estimates the propeller's rotation speed or blade passing frequency (BPF) from a mel spectrogram.
The algorithm analyzes the BPFs to identify probable delivery moments based on sudden changes before
and after a specific time. Results demonstrate a mean absolute error of the blade passing frequency
estimator of 16 Hz when the drone is less than 150 meters away from the microphone array. The drone
presence detection estimator has a accuracy of 97%. The delivery detection algorithm correctly
identifies 96% of events with a false positive rate of 8%. This study shows that deliveries can be
identified using acoustic signals up to a range of 100 meters.

## Key concepts

- [[concepts/aerial-vehicles|Aerial Vehicles]]
- [[concepts/aerial-vehicles-uavs|Aerial Vehicles Uavs]]
- [[concepts/has-been|Has Been]]
- [[concepts/neural-network|Neural Network]]

## Source note

- [[sources/0223 - Acoustic Drone Package Delivery Detection]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: François Marcoux, François Grondin

