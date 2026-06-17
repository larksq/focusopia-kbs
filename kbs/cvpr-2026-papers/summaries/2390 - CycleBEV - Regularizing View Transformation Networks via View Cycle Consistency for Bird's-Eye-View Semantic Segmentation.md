---
doc_type: short
full_text: sources/2390 - CycleBEV - Regularizing View Transformation Networks via View Cycle Consistency for Bird's-Eye-View Semantic Segmentation.md
---

# 2390. CycleBEV: Regularizing View Transformation Networks via View Cycle Consistency for Bird's-Eye-View Semantic Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** CycleBEV: Regularizing View Transformation Networks via View Cycle Consistency for Bird's-Eye-View Semantic Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hong_CycleBEV_Regularizing_View_Transformation_Networks_via_View_Cycle_Consistency_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hong_CycleBEV_Regularizing_View_Transformation_Networks_via_View_Cycle_Consistency_for_CVPR_2026_paper.pdf

## Abstract-backed summary

Transforming image features from perspective view (PV) space to bird's-eye-view (BEV) space remains
challenging in autonomous driving due to depth ambiguity and occlusion. Although several view
transformation (VT) paradigms have been proposed, the challenge still remains. In this paper, we
propose a new regularization framework, dubbed CycleBEV, that enhances existing VT models for BEV
semantic segmentation. Inspired by cycle consistency, widely used in image distribution modeling, we
devise an inverse view transformation (IVT) network that maps BEV segmentation maps back to PV
segmentation maps and use it to regularize VT networks during training through cycle consistency
losses, enabling them to capture richer semantic and geometric information from input PV images. To
further exploit the capacity of the IVT network, we introduce two novel ideas that extend cycle
consistency into geometric and representation spaces. We evaluate CycleBEV on four representative VT
models covering three major paradigms using the large-scale nuScenes dataset. Experimental results
show consistent improvements---with gains of up to 0.74, 4.86, and 3.74 mIoU for drivable area,
vehicle, and pedestrian classes, respectively---without increasing inference complexity, since the
IVT network is used only during training.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/bird-s-eye-view-perception|Bird's-Eye View Perception]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/2390 - CycleBEV - Regularizing View Transformation Networks via View Cycle Consistency for Bird's-Eye-View Semantic Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Hong, Jeongbin, Choi, Dooseop, An, Taeg-Hyun, An, Kyounghwan, Min, Kyoung-Wook

