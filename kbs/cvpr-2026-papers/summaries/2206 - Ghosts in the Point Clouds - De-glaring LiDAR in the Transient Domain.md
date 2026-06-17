---
doc_type: short
full_text: sources/2206 - Ghosts in the Point Clouds - De-glaring LiDAR in the Transient Domain.md
---

# 2206. Ghosts in the Point Clouds: De-glaring LiDAR in the Transient Domain

**Source type:** CVPR 2026 accepted paper
**Paper title:** Ghosts in the Point Clouds: De-glaring LiDAR in the Transient Domain
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Gump_Ghosts_in_the_Point_Clouds_De-glaring_LiDAR_in_the_Transient_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Gump_Ghosts_in_the_Point_Clouds_De-glaring_LiDAR_in_the_Transient_CVPR_2026_paper.pdf

## Abstract-backed summary

Modern LiDARs are rapidly transitioning from bulky, mechanically scanned systems to ultra-compact,
low-cost, solid-state arrays. This miniaturization--while enabling scalability, affordability, and
camera-like data structures--introduces a new and severe failure mode: internal-multipath glare.
When light from a bright or retroreflective surface reflects and scatters within the LiDAR, light
that should reach a single pixel spreads across the pixel array. The resulting artifacts create
phantom objects, obscure real ones, and produce safety-critical "ghosts in the point clouds." This
paper introduces a physically grounded sensing model and algorithmic techniques for addressing this
effect. We show that internal glare can be represented as a linear, scene-independent operator--the
Transient Glare Spread Function (TGSF)--acting on the transient measurements. Building on this
model, we develop a training-free approach that operates on low-level LiDAR detections (or echoes)
prior to point-cloud formation, leveraging knowledge of the glare spread function to reason about
the likelihood of each detection arising from glare. The resulting approach is compatible with
existing LiDAR signal-processing pipelines, and deployable on unmodified commercial sensors. Using
experiments with real single-photon LiDAR hardware, we demonstrate substantial suppression of severe
glare artifacts while preserving true scene structure.

## Key concepts

- [[concepts/3d-large-multimodal-models|3D Large Multimodal Models]]
- [[concepts/3d-object-detection|3D Object Detection]]
- [[concepts/3d-visual-grounding|3D Visual Grounding]]
- [[concepts/point-cloud-understanding|Point Cloud Understanding]]

## Source note

- [[sources/2206 - Ghosts in the Point Clouds - De-glaring LiDAR in the Transient Domain]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Gump, Avery, Henley, Connor, Cheong, Sungjin, Prabhakara, Akarsh, Gupta, Mohit

