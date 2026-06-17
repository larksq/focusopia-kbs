---
doc_type: short
full_text: sources/1095 - Depth Completion in Unseen Field Robotics Environments Using Extremely Sparse Depth Measurements.md
---

# 1095. Depth Completion in Unseen Field Robotics Environments Using Extremely Sparse Depth Measurements

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Depth Completion in Unseen Field Robotics Environments Using Extremely Sparse Depth Measurements
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.03209v2
- PDF: https://arxiv.org/pdf/2602.03209v2

## Abstract-backed summary

Autonomous field robots operating in unstructured environments require robust perception to ensure
safe and reliable operations. Recent advances in monocular depth estimation have demonstrated the
potential of low-cost cameras as depth sensors; however, their adoption in field robotics remains
limited due to the absence of reliable scale cues, ambiguous or low-texture conditions, and the
scarcity of large-scale datasets. To address these challenges, we propose a depth completion model
that trains on synthetic data and uses extremely sparse measurements from depth sensors to predict
dense metric depth in unseen field robotics environments. A synthetic dataset generation pipeline
tailored to field robotics enables the creation of multiple realistic datasets for training
purposes. This dataset generation approach utilizes textured 3D meshes from Structure from Motion
and photorealistic rendering with novel viewpoint synthesis to simulate diverse field robotics
scenarios. Our approach achieves an end-to-end latency of 53 ms per frame on a Nvidia Jetson AGX
Orin, enabling real-time deployment on embedded platforms. Extensive evaluation demonstrates
competitive performance across diverse real-world field robotics scenarios.

## Key concepts

- [[concepts/address-these-challenges|Address These Challenges]]
- [[concepts/environments-however|Environments However]]
- [[concepts/environments-remains|Environments Remains]]
- [[concepts/unstructured-environments|Unstructured Environments]]

## Source note

- [[sources/1095 - Depth Completion in Unseen Field Robotics Environments Using Extremely Sparse Depth Measurements]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Marco Job, Thomas Stastny, Eleni Kelasidi, Roland Siegwart, Michael Pantic

