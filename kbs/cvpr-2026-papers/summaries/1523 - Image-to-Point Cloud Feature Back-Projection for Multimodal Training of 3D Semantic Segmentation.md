---
doc_type: short
full_text: sources/1523 - Image-to-Point Cloud Feature Back-Projection for Multimodal Training of 3D Semantic Segmentation.md
---

# 1523. Image-to-Point Cloud Feature Back-Projection for Multimodal Training of 3D Semantic Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Image-to-Point Cloud Feature Back-Projection for Multimodal Training of 3D Semantic Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Han_Image-to-Point_Cloud_Feature_Back-Projection_for_Multimodal_Training_of_3D_Semantic_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Han_Image-to-Point_Cloud_Feature_Back-Projection_for_Multimodal_Training_of_3D_Semantic_CVPR_2026_paper.pdf

## Abstract-backed summary

The effective integration and utilization of multimodal data acquired from image cameras and LiDAR
is of paramount importance for perception systems. This paper proposes **I**mage-to-**P**oint Cloud
**F**eature Back-**P**rojection (**IPFP**), a novel method for training multimodal fusion networks
that back-projects aggregated image-feature centers (from non-projection-aligned image pixels) into
the point-cloud feature set via the estimated depth map. Consequently, image features and point
cloud features reside within the same three-dimensional space, enabling the natural enrichment of
image information into the point cloud during the network forward pass. This process can be
selectively enabled when desired -- for instance, at training time -- and turned off in the absence
of multimodal data -- for example, at testing time if only LiDAR sensors are available. Experimental
results demonstrate that **IPFP** can consistently improve state-of-the-art 3D semantic segmentation
models, while retaining the ability to process LiDAR-only data at inference.

## Key concepts

- [[concepts/3d-scene-segmentation|3D Scene Segmentation]]
- [[concepts/3d-semantic-segmentation|3D Semantic Segmentation]]
- [[concepts/point-cloud-understanding|Point Cloud Understanding]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]

## Source note

- [[sources/1523 - Image-to-Point Cloud Feature Back-Projection for Multimodal Training of 3D Semantic Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Han, Jiawei, Poggi, Matteo, Huan, Li, Wang, Changshuo, Liu, Kaiqi, Li, Wei

