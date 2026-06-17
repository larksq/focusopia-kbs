---
doc_type: short
full_text: sources/3383 - Mirror Illusion Art.md
---

# 3383. Mirror Illusion Art

**Source type:** CVPR 2026 accepted paper
**Paper title:** Mirror Illusion Art
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhu_Mirror_Illusion_Art_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhu_Mirror_Illusion_Art_CVPR_2026_paper.pdf

## Abstract-backed summary

Mirror Illusion Art is a novel reflection-conditioned 3D illusion where one object yields two target
appearances (front and mirror). The task is formulated as inverse design from two target 2D images
(front and mirror) to a printable 3D object with geometry and texture. Prior topology-driven and
shadow-based approaches demand substantial manual effort, optimize shape only, and often yield
non-smooth or incomplete geometry. To address these challenges, we propose AutoMIA, an automated
Mirror Illusion Art design pipeline that jointly optimizes shape and color. To stabilize
optimization and suppress artifacts, four mechanisms are introduced: (1) projection-alignment
component (PAC) selection to reduce surface noise, (2) position-weighted adaptive (PWA) suppression
for background noise, (3) internal voxel preservation (IVP) to prevent internal fractures, and (4)
shape-color decoupled (SCD) optimization that balance shape and color optimization. AutoMIA generate
diverse smooth Mirror Illusion artworks successfully both in the digital and physical world, with
only around 76s design time and 2.6 GB memory on average using a single RTX 3090, advancing inverse
graphics and computational design.

## Key concepts

- [[concepts/inverse-rendering|Inverse Rendering]]

## Source note

- [[sources/3383 - Mirror Illusion Art]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhu, Xiaopei, Li, Zeyuan, Zhu, Jun, Hu, Xiaolin

