---
doc_type: short
full_text: sources/0135 - GM3 - A General Physical Model for Micro-Mobility Vehicles.md
---

# 0135. GM3: A General Physical Model for Micro-Mobility Vehicles

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** GM3: A General Physical Model for Micro-Mobility Vehicles
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.07807v2
- PDF: https://arxiv.org/pdf/2510.07807v2

## Abstract-backed summary

Modeling the dynamics of micro-mobility vehicles (MMV) is becoming increasingly important for
training autonomous vehicle systems and building urban traffic simulations. However, mainstream
tools rely on variants of the Kinematic Bicycle Model (KBM) or mode-specific physics that miss tire
slip, load transfer, and rider/vehicle lean. To our knowledge, no unified, physics-based model
captures these dynamics across the full range of common MMVs and wheel layouts. We propose the
"Generalized Micro-mobility Model" (GM3), a tire-level formulation based on the tire brush
representation that supports arbitrary wheel configurations, including single/double track and
multi-wheel platforms. We introduce an interactive model-agnostic simulation framework that
decouples vehicle/layout specification from dynamics to compare the GM3 with the KBM and other
models, consisting of fixed step RK4 integration, human-in-the-loop and scripted control, real-time
trajectory traces and logging for analysis. We also empirically validate the GM3 on the Stanford
Drone Dataset's deathCircle (roundabout) scene for biker, skater, and cart classes.

## Key concepts

- [[concepts/aerial-vehicles|Aerial Vehicles]]
- [[concepts/aerial-vehicles-uavs|Aerial Vehicles Uavs]]
- [[concepts/autonomous-vehicles|Autonomous Vehicles]]

## Source note

- [[sources/0135 - GM3 - A General Physical Model for Micro-Mobility Vehicles]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Grace Cai, Nithin Parepally, Laura Zheng, Ming C. Lin

