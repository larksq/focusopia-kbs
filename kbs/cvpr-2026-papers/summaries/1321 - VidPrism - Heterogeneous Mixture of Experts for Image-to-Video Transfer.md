---
doc_type: short
full_text: sources/1321 - VidPrism - Heterogeneous Mixture of Experts for Image-to-Video Transfer.md
---

# 1321. VidPrism: Heterogeneous Mixture of Experts for Image-to-Video Transfer

**Source type:** CVPR 2026 accepted paper
**Paper title:** VidPrism: Heterogeneous Mixture of Experts for Image-to-Video Transfer
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lin_VidPrism_Heterogeneous_Mixture_of_Experts_for_Image-to-Video_Transfer_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lin_VidPrism_Heterogeneous_Mixture_of_Experts_for_Image-to-Video_Transfer_CVPR_2026_paper.pdf

## Abstract-backed summary

With the rapid development of pre-training technologies, adapting large-scale Vision-Language Models
(VLMs) for video understanding i.e. image-to-video transfer learning has become a dominant paradigm.
To achieve superior performance, it raises as an effective strategy among recent advances to employ
Mixture-of-Experts (MoE) to enhance VLMs' temporal modeling capabilities. However, conventional MoE
designs suffer from expert homogenization, where all experts act as identical generalists,
inefficiently learning spatio-temporal features from undifferentiated video streams.To overcome this
problem, we propose VidPrism, a novel heterogeneous temporal Mixture-of-Experts framework. VidPrism
pioneers a division of labor by deploying functionally specialized experts, each assuming a role
ranging from spatial understanding to temporal modeling.To feed these specialists appropriately, we
introduce a content-aware, multi-rate sampling module that dynamically generates streams ranging
from semantically rich to motion-focused representations, providing specialized inputs for
experts.Furthermore, a dynamic, bidirectional fusion mechanism enables synergistic information
exchange between these pathways, leading to a comprehensive video representation. Extensive
experiments on various video recognition benchmarks demonstrate that VidPrism achieves
state-of-the-art performance and effectively fosters expert specialization.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/video-understanding|Video Understanding]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1321 - VidPrism - Heterogeneous Mixture of Experts for Image-to-Video Transfer]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lin, Rui, Wang, Chuanming, Ma, Huadong

