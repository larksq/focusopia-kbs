---
doc_type: short
full_text: sources/0484 - GeoFree-CoSeg - Unsupervised Point Cloud-Image Cross-Modal Co-Segmentation Without Geometric Alignment.md
---

# 0484. GeoFree-CoSeg: Unsupervised Point Cloud-Image Cross-Modal Co-Segmentation Without Geometric Alignment

**Source type:** CVPR 2026 accepted paper
**Paper title:** GeoFree-CoSeg: Unsupervised Point Cloud-Image Cross-Modal Co-Segmentation Without Geometric Alignment
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Duan_GeoFree-CoSeg_Unsupervised_Point_Cloud-Image_Cross-Modal_Co-Segmentation_Without_Geometric_Alignment_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Duan_GeoFree-CoSeg_Unsupervised_Point_Cloud-Image_Cross-Modal_Co-Segmentation_Without_Geometric_Alignment_CVPR_2026_paper.pdf

## Abstract-backed summary

Co-segmentation aims to identify and segment common objects across a set of point clouds or images.
Existing methods focus on single-modal co-segmentation. However, the limited semantics of a single
modality restrict the discovery of common objects, leading to costly and labor-intensive
segmentation masks. In contrast, cross-modal co-segmentation leverages both modalities, offering two
key advantages: (i) additional semantic cues compensate for the absence of segmentation masks; and
(ii) complementary modalities provide richer common semantics beyond the limitations of
single-modality approaches. Motivated by these challenges, we introduce a novel task: unsupervised
point cloud-image cross-modal co-segmentation. We tackle this problem using a coarse-to-fine
approach. First, the 3D and 2D branches extract coarse common semantics from each modality,
respectively. Then, a cross-modal common semantic graph purifies these features into fine-grained
common semantics. Finally, 3D and 2D common semantic features are mutually enhanced, without
requiring geometric alignment. Experiments on two standard point cloud benchmarks and two
corresponding image co-segmentation datasets demonstrate our superior performance compared to
existing unsupervised state-of-the-art methods.

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/point-cloud-understanding|Point Cloud Understanding]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/0484 - GeoFree-CoSeg - Unsupervised Point Cloud-Image Cross-Modal Co-Segmentation Without Geometric Alignment]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Duan, Xin, Liu, Xiabi, Pan, Liyuan

