---
doc_type: short
full_text: sources/0525 - PIRATR - Parametric Object Inference for Robotic Applications with Transformers in 3D Point Clouds.md
---

# 0525. PIRATR: Parametric Object Inference for Robotic Applications with Transformers in 3D Point Clouds

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** PIRATR: Parametric Object Inference for Robotic Applications with Transformers in 3D Point Clouds
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.05557v1
- PDF: https://arxiv.org/pdf/2602.05557v1

## Abstract-backed summary

We present PIRATR, an end-to-end 3D object detection framework for robotic use cases in point
clouds. Extending PI3DETR, our method streamlines parametric 3D object detection by jointly
estimating multi-class 6-DoF poses and class-specific parametric attributes directly from
occlusion-affected point cloud data. This formulation enables not only geometric localization but
also the estimation of task-relevant properties for parametric objects, such as a gripper's opening,
where the 3D model is adjusted according to simple, predefined rules. The architecture employs
modular, class-specific heads, making it straightforward to extend to novel object types without
re-designing the pipeline. We validate PIRATR on an automated forklift platform, focusing on three
structurally and functionally diverse categories: crane grippers, loading platforms, and pallets.
Trained entirely in a synthetic environment, PIRATR generalizes effectively to real outdoor LiDAR
scans, achieving a detection mAP of 0.919 without additional fine-tuning. PIRATR establishes a new
paradigm of pose-aware, parameterized perception. This bridges the gap between low-level geometric
reasoning and actionable world models, paving the way for scalable, simulation-trained perception
systems that can be deployed in dynamic robotic environments. Code available at
https://github.com/swingaxe/piratr.

## Key concepts

- [[concepts/point-cloud|Point Cloud]]
- [[concepts/point-clouds|Point Clouds]]
- [[concepts/robotic-applications|Robotic Applications]]
- [[concepts/robotic-systems|Robotic Systems]]

## Source note

- [[sources/0525 - PIRATR - Parametric Object Inference for Robotic Applications with Transformers in 3D Point Clouds]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Michael Schwingshackl, Fabio F. Oberweger, Mario Niedermeyer, Huemer Johannes, Markus Murschitz

