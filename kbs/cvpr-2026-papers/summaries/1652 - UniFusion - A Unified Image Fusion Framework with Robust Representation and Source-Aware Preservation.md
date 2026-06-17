---
doc_type: short
full_text: sources/1652 - UniFusion - A Unified Image Fusion Framework with Robust Representation and Source-Aware Preservation.md
---

# 1652. UniFusion: A Unified Image Fusion Framework with Robust Representation and Source-Aware Preservation

**Source type:** CVPR 2026 accepted paper
**Paper title:** UniFusion: A Unified Image Fusion Framework with Robust Representation and Source-Aware Preservation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_UniFusion_A_Unified_Image_Fusion_Framework_with_Robust_Representation_and_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_UniFusion_A_Unified_Image_Fusion_Framework_with_Robust_Representation_and_CVPR_2026_paper.pdf

## Abstract-backed summary

Image fusion aims to integrate complementary information from multiple source images to produce a
more informative and visually consistent representation, benefiting both human perception and
downstream vision tasks. Despite recent progress, most existing fusion methods are designed for
specific tasks (i.e., multi-modal, multi-exposure, or multi-focus fusion) and struggle to
effectively preserve source information during the fusion process. This limitation primarily arises
from task-specific architectures and the degradation of source information caused by deep-layer
propagation. To overcome these issues, we propose UniFusion, a unified image fusion framework
designed to achieve cross-task generalization. First, leveraging DINOv3 for modality-consistent
feature extraction, UniFusion establishes a shared semantic space for diverse inputs. Second, to
preserve the understanding of each source image, we introduce a reconstruction-alignment loss to
maintain consistency between fused outputs and inputs. Finally, we employ a bilevel optimization
strategy to decouple and jointly optimize reconstruction and fusion objectives, effectively
balancing their coupling relationship and ensuring smooth convergence. Extensive experiments across
multiple fusion tasks demonstrate UniFusion's superior visual quality, generalization ability, and
adaptability to real-world scenarios.

## Key concepts

- [[concepts/image-fusion|Image Fusion]]

## Source note

- [[sources/1652 - UniFusion - A Unified Image Fusion Framework with Robust Representation and Source-Aware Preservation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Xingyuan, Du, Songcheng, Zou, Yang, Xu, Haoyuan, Jiang, Zhiying, Liu, Jinyuan

