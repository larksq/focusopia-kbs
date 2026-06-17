---
doc_type: short
full_text: sources/1398 - GeoSemba - Reconstructing State Space Model for Cross Paradigm Representation in Medical Image Segmentation.md
---

# 1398. GeoSemba: Reconstructing State Space Model for Cross Paradigm Representation in Medical Image Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** GeoSemba: Reconstructing State Space Model for Cross Paradigm Representation in Medical Image Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sun_GeoSemba_Reconstructing_State_Space_Model_for_Cross_Paradigm_Representation_in_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sun_GeoSemba_Reconstructing_State_Space_Model_for_Cross_Paradigm_Representation_in_CVPR_2026_paper.pdf

## Abstract-backed summary

Mamba-based models have emerged as a promising paradigm for medical image segmentation due to their
linear-complexity state-space modeling. However, their effectiveness is still limited by the
mismatch between anatomical geometry and tissue-specific semantics, as well as by spatially
entangled diagnostic cues. To address these limitations, we propose GeoSemba, a Mamba-based
segmentation framework that jointly models cross-level geometric-semantic interactions and
cross-dimensional spatial-channel dependencies within a single scan. To this end, GeoSemba comprises
two complementary components. The Semantic-guided State Refiner (SSR) derives semantically
discriminative region representatives and leverages geometry-conditioned inter-region dependencies
to enable coherent semantic propagation across structurally related regions. The Cross-dimensional
Affinity Refiner (CAR) adopts a coarse-to-fine strategy of macro-perception and micro-focus to
selectively enhance informative spatial-channel interactions while suppressing weak and noisy
correlations. Extensive experiments on benchmark datasets spanning six medical imaging modalities
show that GeoSemba consistently delivers superior segmentation accuracy while maintaining high
computational efficiency.

## Key concepts

- [[concepts/medical-image-analysis|Medical Image Analysis]]
- [[concepts/medical-image-segmentation|Medical Image Segmentation]]
- [[concepts/medical-imaging|Medical Imaging]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/1398 - GeoSemba - Reconstructing State Space Model for Cross Paradigm Representation in Medical Image Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Sun, Xutao, Li, Jiarui, Liu, Junwen, Ren, Yonggong

