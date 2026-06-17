---
doc_type: short
full_text: sources/0852 - Agile in the Face of Delay - Asynchronous End-To-End Learning for Real-World Aerial Navigation.md
---

# 0852. Agile in the Face of Delay: Asynchronous End-To-End Learning for Real-World Aerial Navigation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Agile in the Face of Delay: Asynchronous End-To-End Learning for Real-World Aerial Navigation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.13816v2
- PDF: https://arxiv.org/pdf/2509.13816v2

## Abstract-backed summary

Robust autonomous navigation for Autonomous Aerial Vehicles (AAVs) in complex environments is a
critical capability. However, modern end-to-end navigation faces a key challenge: the high-frequency
control loop needed for agile flight conflicts with low-frequency perception streams, which are
limited by sensor update rates and significant computational cost. This mismatch forces conventional
synchronous models into undesirably low control rates. To resolve this, we propose an asynchronous
reinforcement learning framework that decouples perception and control, enabling a high-frequency
policy to act on the latest IMU state for immediate reactivity, while incorporating perception
features asynchronously. To manage the resulting data staleness, we introduce a
theoretically-grounded Temporal Encoding Module (TEM) that explicitly conditions the policy on
perception delays, a strategy complemented by a two-stage curriculum to ensure stable and efficient
training. Validated in extensive simulations, our method was successfully deployed in zero-shot
sim-to-real transfer on an onboard NUC, where it sustains a 100~Hz control rate and demonstrates
robust, agile navigation in cluttered real-world environments. Our source code will be released for
community reference.

## Key concepts

- [[concepts/aerial-vehicles|Aerial Vehicles]]
- [[concepts/aerial-vehicles-uavs|Aerial Vehicles Uavs]]
- [[concepts/autonomous-navigation|Autonomous Navigation]]
- [[concepts/end-end|End End]]

## Source note

- [[sources/0852 - Agile in the Face of Delay - Asynchronous End-To-End Learning for Real-World Aerial Navigation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yude Li, Zhexuan Zhou, Huizhe Li, Youmin Gong, Jie Mei

