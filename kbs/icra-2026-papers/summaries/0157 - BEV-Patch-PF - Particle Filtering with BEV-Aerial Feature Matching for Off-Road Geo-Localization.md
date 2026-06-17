---
doc_type: short
full_text: sources/0157 - BEV-Patch-PF - Particle Filtering with BEV-Aerial Feature Matching for Off-Road Geo-Localization.md
---

# 0157. BEV-Patch-PF: Particle Filtering with BEV-Aerial Feature Matching for Off-Road Geo-Localization

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** BEV-Patch-PF: Particle Filtering with BEV-Aerial Feature Matching for Off-Road Geo-Localization
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2512.15111v2
- PDF: https://arxiv.org/pdf/2512.15111v2

## Abstract-backed summary

We propose BEV-Patch-PF, a GPS-free sequential geo-localization system that integrates a particle
filter with learned bird's-eye-view (BEV) and aerial feature maps. From onboard RGB and depth
images, we construct a BEV feature map. For each 3-DoF particle pose hypothesis, we crop the
corresponding patch from an aerial feature map computed from a local aerial image queried around the
approximate location. BEV-Patch-PF computes a per-particle log-likelihood by matching the BEV
feature to the aerial patch feature. On two real-world off-road datasets, our method achieves 9.7x
lower absolute trajectory error (ATE) on seen routes and 6.6x lower ATE on unseen routes than a
retrieval-based baseline, while maintaining accuracy under dense canopy and shadow. The system runs
in real time at 10 Hz on an NVIDIA Tesla T4, enabling practical robot deployment.

## Key concepts

- [[concepts/aerial-robot|Aerial Robot]]
- [[concepts/aerial-vehicles|Aerial Vehicles]]
- [[concepts/aerial-vehicles-uavs|Aerial Vehicles Uavs]]
- [[concepts/that-integrates|That Integrates]]

## Source note

- [[sources/0157 - BEV-Patch-PF - Particle Filtering with BEV-Aerial Feature Matching for Off-Road Geo-Localization]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Dongmyeong Lee, Jesse Quattrociocchi, Christian Ellis, Rwik Rana, Amanda Adkins, Adam Uccello, Garrett Warnell, Joydeep Biswas

