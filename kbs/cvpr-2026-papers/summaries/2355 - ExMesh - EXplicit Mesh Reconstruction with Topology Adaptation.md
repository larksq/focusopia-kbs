---
doc_type: short
full_text: sources/2355 - ExMesh - EXplicit Mesh Reconstruction with Topology Adaptation.md
---

# 2355. ExMesh: EXplicit Mesh Reconstruction with Topology Adaptation

**Source type:** CVPR 2026 accepted paper
**Paper title:** ExMesh: EXplicit Mesh Reconstruction with Topology Adaptation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Fan_ExMesh_EXplicit_Mesh_Reconstruction_with_Topology_Adaptation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Fan_ExMesh_EXplicit_Mesh_Reconstruction_with_Topology_Adaptation_CVPR_2026_paper.pdf

## Abstract-backed summary

Reconstructing surface meshes from multi-view images has remained a core challenge in recent years.
Most existing methods, whether implicit or explicit, depend on intermediate representations and
post-processing steps like Marching Cubes or TSDF fusion, often resulting in artifacts and
fragmented geometry. Directly optimizing explicit meshes is a promising approach. However, it
presents two critical challenges. The first is how to adaptively refine mesh topology to capture
detail without introducing degenerate faces. The second is how to maintain consistent UV coordinates
for high-fidelity texturing as the mesh structure evolves. To overcome these, we propose ExMesh, a
novel framework that directly optimizes explicit meshes by integrating differentiable optimization
with discrete topology updates. Specifically, we introduce an adaptive vertex splitting and merging
strategy, along with real-time UV maintenance, to enable coarse-to-fine optimization while
preserving geometric integrity. To our knowledge, ExMesh is the first framework to seamlessly
integrate discrete topology operations into a continuous differentiable optimization pipeline.
Extensive experiments demonstrate that ExMesh achieves a balance among accuracy, computational
efficiency, and mesh conciseness.

## Key concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]
- [[concepts/structure-from-motion|Structure from Motion]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]

## Source note

- [[sources/2355 - ExMesh - EXplicit Mesh Reconstruction with Topology Adaptation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Fan, Chuanjin, Wu, Lifan, Chang, Wenjie, Chang, Hanzhi, Yang, Wenfei, Zhang, Tianzhu

