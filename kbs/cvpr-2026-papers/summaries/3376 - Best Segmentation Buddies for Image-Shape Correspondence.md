---
doc_type: short
full_text: sources/3376 - Best Segmentation Buddies for Image-Shape Correspondence.md
---

# 3376. Best Segmentation Buddies for Image-Shape Correspondence

**Source type:** CVPR 2026 accepted paper
**Paper title:** Best Segmentation Buddies for Image-Shape Correspondence
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lang_Best_Segmentation_Buddies_for_Image-Shape_Correspondence_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lang_Best_Segmentation_Buddies_for_Image-Shape_Correspondence_CVPR_2026_paper.pdf

## Abstract-backed summary

Finding correspondences is a fundamental and extensively researched problem in computer vision and
graphics. In this work, we examine the underexplored task of estimating segmentation-to-segmentation
correspondence between images in the wild and untextured 3D shapes. This task is highly challenging
due to substantial differences in appearance, geometry, and viewpoint. Our approach bridges the
cross-modality gap by linking pixels in the image segment to vertices in the corresponding semantic
part of the 3D shape. To achieve this, we first distill deep visual features from a 2D vision model
onto the 3D shape surface, allowing for the computation of feature similarity between image pixels
and shape vertices. Then, we identify Best Segmentation Buddies, vertices whose most similar image
pixel lies within the image segmentation region, enabling the reliable discovery of vertices in
semantically corresponding shape parts. Finally, we leverage distilled 3D features from the 2D image
segmentation model to segment the shape directly in 3D, bootstrapping the correspondence process. We
demonstrate the generality and robustness of our approach across a wide range of image-shape pairs,
showcasing accurate and semantically meaningful correspondences. Our project page is at
https://threedle.github.io/bsb/.

## Key concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/partial-shape-matching|Partial Shape Matching]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/3376 - Best Segmentation Buddies for Image-Shape Correspondence]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lang, Itai, Lyu, Dongwei, Decatur, Dale, Hanocka, Rana

