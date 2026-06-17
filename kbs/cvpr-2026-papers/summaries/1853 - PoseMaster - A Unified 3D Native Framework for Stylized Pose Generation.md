---
doc_type: short
full_text: sources/1853 - PoseMaster - A Unified 3D Native Framework for Stylized Pose Generation.md
---

# 1853. PoseMaster: A Unified 3D Native Framework for Stylized Pose Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** PoseMaster: A Unified 3D Native Framework for Stylized Pose Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yan_PoseMaster_A_Unified_3D_Native_Framework_for_Stylized_Pose_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yan_PoseMaster_A_Unified_3D_Native_Framework_for_Stylized_Pose_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Pose stylization, which aims to synthesize stylized content aligning with target poses, serves as a
fundamental task across 2D, 3D, and video domains. In the 3D realm, prevailing approaches typically
rely on a cascade pipeline: first manipulating the image pose via 2D foundation models and
subsequently lifting it into 3D representations. However, this paradigm limits the precision and
diversity of the 3d pose stylization. To this end, we propose a novel paradigm for 3D pose
stylization that unifies pose stylization and 3D generation within a cohesive framework. This
integration minimizes the risk of cumulative errors and enhances the model's efficiency and
effectiveness. In addition, diverging from previous works that typically utilize 2D skeleton images
as guidance, we directly utilize the 3D skeleton because it can provide a more accurate
representation of 3D spatial and topological relationships, which significantly enhances the model's
capacity to achieve richer and more precise pose stylization. Moreover, we develop a scalable data
engine to construct a large-scale dataset of "Image-Skeleton-Mesh" triplets, enabling the model to
jointly learn identity preservation and geometric alignment. Extensive experiments demonstrate that
PoseMaster significantly outperforms state-of-the-art methods in both qualitative and quantitative
metrics. Owing to the strict spatial alignment between the generated 3D meshes and the conditioning
skeletons, PoseMaster enables the direct creation of animatable assets when coupled with automated
skinning models, highlighting its compelling potential for automated character rigging.

## Key concepts

- [[concepts/3d-asset-generation|3D Asset Generation]]
- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/3d-generation|3D Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1853 - PoseMaster - A Unified 3D Native Framework for Stylized Pose Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yan, Hongyu, Luo, Kunming, Li, Weiyu, Zhang, Kaiyi, Liang, Yixun, Huang, Jingwei, Guo, Chunchao, Tan, Ping

