---
doc_type: short
full_text: sources/3425 - Radiance Meshes for Volumetric Reconstruction.md
---

# 3425. Radiance Meshes for Volumetric Reconstruction

**Source type:** CVPR 2026 accepted paper
**Paper title:** Radiance Meshes for Volumetric Reconstruction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Mai_Radiance_Meshes_for_Volumetric_Reconstruction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Mai_Radiance_Meshes_for_Volumetric_Reconstruction_CVPR_2026_paper.pdf

## Abstract-backed summary

We introduce Radiance Meshes for representing radiance fields with constant density tetrahedral
cells produced with a Delaunay tetrahedralization.Unlike a Voronoi diagram, a Delaunay
tetrahedralization yields simple triangles that are natively supported by existing hardware. As
such, our model is able to perform exact and fast volume rendering using both rasterization and
ray-tracing. We introduce a new rasterization method that achieve faster rendering speeds than all
prior radiance field representations (assuming an equivalent number of primitives and resolution)
across a variety of platforms.Optimizing the positions of Delaunay vertices introduces topological
discontinuities (edge flips). To solve this, we use a Zip-NeRF-style backbone which allows us to
express a smoothly varying field even when the topology changes.Our rendering method exactly
evaluates the volume rendering equation and enables high quality, real-time view synthesis on
standard consumer hardware. Our tetrahedral meshes also lend themselves to a variety of exciting
applications including fisheye lens distortion, physics-based simulation, editing, and mesh
extraction.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Source note

- [[sources/3425 - Radiance Meshes for Volumetric Reconstruction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Mai, Alexander, Hedstrom, Trevor, Kopanas, George, Kontkanen, Janne, Kuester, Falko, Barron, Jonathan T.

