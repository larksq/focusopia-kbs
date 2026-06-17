---
doc_type: short
full_text: sources/0265 - WRIVINDER - Towards Spatial Intelligence for Geo-locating Ground Images onto Satellite Imagery.md
---

# 0265. WRIVINDER: Towards Spatial Intelligence for Geo-locating Ground Images onto Satellite Imagery

**Source type:** CVPR 2026 accepted paper
**Paper title:** WRIVINDER: Towards Spatial Intelligence for Geo-locating Ground Images onto Satellite Imagery
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Gudavalli_WRIVINDER_Towards_Spatial_Intelligence_for_Geo-locating_Ground_Images_onto_Satellite_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Gudavalli_WRIVINDER_Towards_Spatial_Intelligence_for_Geo-locating_Ground_Images_onto_Satellite_CVPR_2026_paper.pdf

## Abstract-backed summary

Aligning ground-level imagery with geo-registered satellite maps is crucial for mapping, navigation,
and situational awareness, yet remains challenging under large viewpoint gaps or when GPS is
unreliable. We introduce Wrivinder, a zero-shot, geometry-driven framework that aggregates multiple
ground photographs to reconstruct a consistent 3D scene and align it with overhead satellite
imagery. Wrivinder combines SfM reconstruction, 3D Gaussian Splatting, semantic grounding, and
monocular depth-based metric cues to produce a stable zenith-view rendering that can be directly
matched to satellite context for metrically accurate camera geo-localization. To support systematic
evaluation of this task--which lacks suitable benchmarks--we also release MC-Sat, a curated dataset
linking multi-view ground imagery with geo-registered satellite tiles across diverse outdoor
environments. Together, Wrivinder and MC-Sat provide a first comprehensive baseline and testbed for
studying geometry-centered cross-view alignment without paired supervision. In zero-shot
experiments, Wrivinder achieves sub-30m geolocation accuracy across both dense and large-area
scenes, highlighting the promise of geometry-based aggregation for robust ground-to-satellite
localization. The MC-Sat dataset and Wrivinder codebase will be publicly released.

## Key concepts

- [[concepts/cross-view-geo-localization|Cross-View Geo-Localization]]
- [[concepts/geo-localization|Geo-Localization]]
- [[concepts/spatial-intelligence|Spatial Intelligence]]
- [[concepts/spatial-reasoning|Spatial Reasoning]]

## Source note

- [[sources/0265 - WRIVINDER - Towards Spatial Intelligence for Geo-locating Ground Images onto Satellite Imagery]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Gudavalli, Chandrakanth, Mohammed, Tajuddin Manhar, Yadav, Abhay, Bhaskar, Ananth Vishnu, Prajapati, Hardik, Peng, Cheng, Chellappa, Rama, Chandrasekaran, Shivkumar, Manjunath, B.S.

