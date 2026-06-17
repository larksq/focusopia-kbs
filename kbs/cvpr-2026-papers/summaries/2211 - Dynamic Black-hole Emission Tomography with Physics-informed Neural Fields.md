---
doc_type: short
full_text: sources/2211 - Dynamic Black-hole Emission Tomography with Physics-informed Neural Fields.md
---

# 2211. Dynamic Black-hole Emission Tomography with Physics-informed Neural Fields

**Source type:** CVPR 2026 accepted paper
**Paper title:** Dynamic Black-hole Emission Tomography with Physics-informed Neural Fields
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Feng_Dynamic_Black-hole_Emission_Tomography_with_Physics-informed_Neural_Fields_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Feng_Dynamic_Black-hole_Emission_Tomography_with_Physics-informed_Neural_Fields_CVPR_2026_paper.pdf

## Abstract-backed summary

With the success of static black-hole imaging, the next frontier is the dynamic and 3D imaging of
black holes. Recovering the dynamic 3D gas near a black hole would reveal previously-unseen parts of
the universe and inform new physics models. However, only sparse radio measurements from a single
viewpoint are possible, making the dynamic 3D reconstruction problem significantly ill-posed.
Previously, BH-NeRF addressed the ill-posed problem by assuming Keplerian dynamics of the gas, but
this assumption breaks down near the black hole, where the strong gravitational pull of the black
hole and increased electromagnetic activity complicate fluid dynamics. To overcome the restrictive
assumptions of BH-NeRF, we propose PI-DEF, a physics-informed approach that uses differentiable
neural rendering to fit a 4D (time + 3D) emissivity field given EHT measurements. Our approach
jointly reconstructs the 3D velocity field with the 4D emissivity field and enforces the velocity as
a soft constraint on the dynamics of the emissivity. In experiments on simulated data, we find
significantly improved reconstruction accuracy over both BH-NeRF and a physics-agnostic approach. We
demonstrate how our method may be used to estimate other physics parameters of the black hole, such
as its spin.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/physics-informed-learning|Physics-Informed Learning]]

## Source note

- [[sources/2211 - Dynamic Black-hole Emission Tomography with Physics-informed Neural Fields]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Feng, Berthy T., Chael, Andrew A., Bromley, David, Levis, Aviad, Freeman, William T., Bouman, Katherine L.

