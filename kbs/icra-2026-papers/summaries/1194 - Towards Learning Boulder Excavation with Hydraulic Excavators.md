---
doc_type: short
full_text: sources/1194 - Towards Learning Boulder Excavation with Hydraulic Excavators.md
---

# 1194. Towards Learning Boulder Excavation with Hydraulic Excavators

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Towards Learning Boulder Excavation with Hydraulic Excavators
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.17683v1
- PDF: https://arxiv.org/pdf/2509.17683v1

## Abstract-backed summary

Construction sites frequently require removing large rocks before excavation or grading can proceed.
Human operators typically extract these boulders using only standard digging buckets, avoiding
time-consuming tool changes to specialized grippers. This task demands manipulating irregular
objects with unknown geometries in harsh outdoor environments where dust, variable lighting, and
occlusions hinder perception. The excavator must adapt to varying soil resistance--dragging along
hard-packed surfaces or penetrating soft ground--while coordinating multiple hydraulic joints to
secure rocks using a shovel. Current autonomous excavation focuses on continuous media (soil,
gravel) or uses specialized grippers with detailed geometric planning for discrete objects. These
approaches either cannot handle large irregular rocks or require impractical tool changes that
interrupt workflow. We train a reinforcement learning policy in simulation using rigid-body dynamics
and analytical soil models. The policy processes sparse LiDAR points (just 20 per rock) from
vision-based segmentation and proprioceptive feedback to control standard excavator buckets. The
learned agent discovers different strategies based on soil resistance: dragging along the surface in
hard soil and penetrating directly in soft conditions. Field tests on a 12-ton excavator achieved
70% success across varied rocks (0.4-0.7m) and soil types, compared to 83% for human operators. This
demonstrates that standard construction equipment can learn complex manipulation despite sparse
perception and challenging outdoor conditions.

## Key concepts

- [[concepts/approaches-either|Approaches Either]]
- [[concepts/environments-where|Environments Where]]
- [[concepts/outdoor-environments|Outdoor Environments]]
- [[concepts/time-consuming|Time Consuming]]

## Source note

- [[sources/1194 - Towards Learning Boulder Excavation with Hydraulic Excavators]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Jonas Gruetter, Lorenzo Terenzi, Pascal Egli, Marco Hutter

