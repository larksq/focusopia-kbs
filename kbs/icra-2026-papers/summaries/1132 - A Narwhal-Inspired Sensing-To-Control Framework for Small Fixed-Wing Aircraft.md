---
doc_type: short
full_text: sources/1132 - A Narwhal-Inspired Sensing-To-Control Framework for Small Fixed-Wing Aircraft.md
---

# 1132. A Narwhal-Inspired Sensing-To-Control Framework for Small Fixed-Wing Aircraft

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** A Narwhal-Inspired Sensing-To-Control Framework for Small Fixed-Wing Aircraft
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.07160v2
- PDF: https://arxiv.org/pdf/2510.07160v2

## Abstract-backed summary

Fixed-wing unmanned aerial vehicles (UAVs) offer endurance and efficiency but lack low-speed agility
due to highly coupled dynamics. We present an end-to-end sensing-to-control pipeline that combines
bio-inspired hardware, physics-informed dynamics learning, and convex control allocation. Measuring
airflow on a small airframe is difficult because near-body aerodynamics, propeller slipstream,
control-surface actuation, and ambient gusts distort pressure signals. Inspired by the narwhal's
protruding tusk, we mount in-house multi-hole probes far upstream and complement them with sparse,
carefully placed wing pressure sensors for local flow measurement. A data-driven calibration maps
probe pressures to airspeed and flow angles. We then learn a control-affine dynamics model using the
estimated airspeed/angles and sparse sensors. A soft left/right symmetry regularizer improves
identifiability under partial observability and limits confounding between wing pressures and
flaperon inputs. Desired wrenches (forces and moments) are realized by a regularized least-squares
allocator that yields smooth, trimmed actuation. Wind-tunnel studies across a wide operating range
show that adding wing pressures reduces force-estimation error by 25-30%, the proposed model
degrades less under distribution shift (about 12% versus 44% for an unstructured baseline), and
force tracking improves with smoother inputs, including a 27% reduction in normal-force RMSE versus
a plain affine model and 34% versus an unstructured baseline.

## Key concepts

- [[concepts/aerial-vehicles|Aerial Vehicles]]
- [[concepts/aerial-vehicles-uavs|Aerial Vehicles Uavs]]
- [[concepts/bio-inspired|Bio Inspired]]
- [[concepts/physics-informed|Physics Informed]]

## Source note

- [[sources/1132 - A Narwhal-Inspired Sensing-To-Control Framework for Small Fixed-Wing Aircraft]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Fengze Xie, Xiaozhou Fan, Jacob Schuster, Yisong Yue, Morteza Gharib

