---
doc_type: short
full_text: sources/2049 - Follow the Saliency - Supervised Saliency for Retrieval-augmented Dense Video Captioning.md
---

# 2049. Follow the Saliency: Supervised Saliency for Retrieval-augmented Dense Video Captioning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Follow the Saliency: Supervised Saliency for Retrieval-augmented Dense Video Captioning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Choi_Follow_the_Saliency_Supervised_Saliency_for_Retrieval-augmented_Dense_Video_Captioning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Choi_Follow_the_Saliency_Supervised_Saliency_for_Retrieval-augmented_Dense_Video_Captioning_CVPR_2026_paper.pdf

## Abstract-backed summary

Existing retrieval-augmented approaches for Dense Video Captioning (DVC) often fail to achieve
accurate temporal segmentation aligned with true event boundaries, as they rely on heuristic
strategies that overlook ground truth event boundaries.The proposed framework, STaRC, overcomes this
limitation by supervising frame-level saliency through a highlight detection module. Note that the
highlight detection module is trained on binary labels derived directly from DVC ground truth
annotations without the need for additional annotation.We also propose to utilize the saliency
scoresas a unified temporal signal that drives retrieval via saliency-guided segmentation and
informs caption generation through explicit Saliency Prompts injected into the decoder.By enforcing
saliency-constrained segmentation, our method produces temporally coherent segments that align
closely with actual event transitions, leading to more accurate retrieval and contextually grounded
caption generation. We conduct comprehensive evaluations on the YouCook2 and ViTT benchmarks, where
STaRC achieves state-of-the-art performance across most of the metrics.

## Key concepts

- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/multimodal-retrieval-augmented-generation|Multimodal Retrieval-Augmented Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/2049 - Follow the Saliency - Supervised Saliency for Retrieval-augmented Dense Video Captioning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Choi, Seung hee, Jeon, MinJu, Oh, Hyunwoo, Lee, Jihwan, Kim, Dong-Jin

