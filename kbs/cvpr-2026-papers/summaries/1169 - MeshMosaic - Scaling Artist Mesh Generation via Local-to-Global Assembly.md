---
doc_type: short
full_text: sources/1169 - MeshMosaic - Scaling Artist Mesh Generation via Local-to-Global Assembly.md
---

# 1169. MeshMosaic: Scaling Artist Mesh Generation via Local-to-Global Assembly

**Source type:** CVPR 2026 accepted paper
**Paper title:** MeshMosaic: Scaling Artist Mesh Generation via Local-to-Global Assembly
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_MeshMosaic_Scaling_Artist_Mesh_Generation_via_Local-to-Global_Assembly_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_MeshMosaic_Scaling_Artist_Mesh_Generation_via_Local-to-Global_Assembly_CVPR_2026_paper.pdf

## Abstract-backed summary

Scaling artist-designed meshes to high triangle numbers remains challenging for autoregressive
generative models. Existing transformer-based methods suffer from long-sequence bottlenecks and
limited quantization resolution, primarily due to the large number of tokens required and
constrained quantization granularity. These issues prevent faithful reproduction of fine geometric
details and structured density patterns. We introduce MeshMosaic, a novel local-to-global framework
for artist mesh generation that scales to over 100K triangles--substantially surpassing prior
methods, which typically handle only around 8K faces. MeshMosaic first segments shapes into patches,
generating each patch autoregressively and leveraging shared boundary conditions to promote
coherence, symmetry, and seamless connectivity between neighboring regions. This strategy enhances
scalability to high-resolution meshes by quantizing patches individually, resulting in more
symmetrical and organized mesh density and structure. Extensive experiments across multiple public
datasets demonstrate that MeshMosaic significantly outperforms state-of-the-art methods in both
geometric fidelity and user preference, supporting superior detail representation and practical mesh
generation for real-world applications.

## Key concepts

- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1169 - MeshMosaic - Scaling Artist Mesh Generation via Local-to-Global Assembly]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xu, Rui, Xue, Tianyang, Dong, Qiujie, Wan, Le, Zhu, Zhe, Li, Peng, Dou, Zhiyang, Lin, Cheng, Xin, Shiqing, Liu, Yuan, Wang, Wenping, Komura, Taku

