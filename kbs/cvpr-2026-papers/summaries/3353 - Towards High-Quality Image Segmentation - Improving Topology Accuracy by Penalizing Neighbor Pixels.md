---
doc_type: short
full_text: sources/3353 - Towards High-Quality Image Segmentation - Improving Topology Accuracy by Penalizing Neighbor Pixels.md
---

# 3353. Towards High-Quality Image Segmentation: Improving Topology Accuracy by Penalizing Neighbor Pixels

**Source type:** CVPR 2026 accepted paper
**Paper title:** Towards High-Quality Image Segmentation: Improving Topology Accuracy by Penalizing Neighbor Pixels
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Valverde_Towards_High-Quality_Image_Segmentation_Improving_Topology_Accuracy_by_Penalizing_Neighbor_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Valverde_Towards_High-Quality_Image_Segmentation_Improving_Topology_Accuracy_by_Penalizing_Neighbor_CVPR_2026_paper.pdf

## Abstract-backed summary

Standard deep learning models for image segmentation cannot guarantee topology accuracy, failing to
preserve the correct number of connected components or structures. This, in turn, affects the
quality of the segmentations and compromises the reliability of the subsequent quantification
analyses. Previous works have proposed to enhance topology accuracy with specialized frameworks,
architectures, and loss functions. However, these methods are often cumbersome to integrate into
existing training pipelines, they are computationally very expensive, or they are restricted to
structures with tubular morphology. We present SCNP, an efficient method that improves topology
accuracy by penalizing the logits with their poorest-classified neighbor, forcing the model to
improve the prediction at the pixels' neighbors before allowing it to improve the pixels themselves.
We show the effectiveness of SCNP across 13 datasets, covering different structure morphologies and
image modalities, and integrate it into three frameworks for semantic and instance segmentation.
Additionally, we show that SCNP can be integrated into several loss functions, making them improve
topology accuracy. Our code can be found at
https://jmlipman.github.io/SCNP-SameClassNeighborPenalization.

## Key concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/3353 - Towards High-Quality Image Segmentation - Improving Topology Accuracy by Penalizing Neighbor Pixels]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Valverde, Juan Miguel, Papadopoulos, Dim P., Larsen, Rasmus, Dahl, Anders Bjorholm

