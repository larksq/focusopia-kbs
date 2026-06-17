---
doc_type: short
full_text: sources/0223 - Human Geometry Distribution for 3D Animation Generation.md
---

# 0223. Human Geometry Distribution for 3D Animation Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Human Geometry Distribution for 3D Animation Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tang_Human_Geometry_Distribution_for_3D_Animation_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tang_Human_Geometry_Distribution_for_3D_Animation_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Generating realistic human geometry animations remains a challenging task, as it requires modeling
natural clothing dynamics with fine-grained geometric details under limited data. To address these
challenges, we propose two novel designs. First, we propose a compact distribution-based latent
representation that enables efficient and high-quality geometry generation. We improve upon previous
work by establishing a more uniform mapping between SMPL and avatar geometries. Second, we introduce
a generative animation model that fully exploits the diversity of limited motion data. We focus on
short-term transitions while maintaining long-term consistency through an identity-conditioned
design. These two designs formulate our method as a two-stage framework: the first stage learns a
latent space, while the second learns to generate animations within this latent space. We conducted
experiments on both our latent space and animation model. We demonstrate that our latent space
produces high-fidelity human geometry surpassing previous methods (90% lower Chamfer Dist.). The
animation model synthesizes diverse animations with detailed and natural dynamics (2.2 x higher user
study score), achieving the best results across all evaluation metrics.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/0223 - Human Geometry Distribution for 3D Animation Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tang, Xiangjun, Zhang, Biao, Wonka, Peter

