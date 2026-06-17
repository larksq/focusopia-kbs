---
doc_type: short
full_text: sources/1320 - Extending One-Step Image Generation from Class Labels to Text via Discriminative Text Representation.md
---

# 1320. Extending One-Step Image Generation from Class Labels to Text via Discriminative Text Representation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Extending One-Step Image Generation from Class Labels to Text via Discriminative Text Representation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhao_Extending_One-Step_Image_Generation_from_Class_Labels_to_Text_via_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhao_Extending_One-Step_Image_Generation_from_Class_Labels_to_Text_via_CVPR_2026_paper.pdf

## Abstract-backed summary

Few-step generation has been a long-standing goal, with recent one-step generation methods
exemplified by MeanFlow achieving remarkable results. Existing research on MeanFlow primarily
focuses on class-to-image generation. However, an intuitive yet unexplored direction is to extend
the condition from fixed class labels to flexible text inputs, enabling richer content creation.
Compared to the limited class labels, text conditions pose greater challenges to the model's
understanding capability, necessitating the effective integration of powerful text encoders into the
MeanFlow framework. Surprisingly, although incorporating text conditions appears straightforward, we
find that integrating powerful LLM-based text encoders using conventional training strategies
results in unsatisfactory performance. To uncover the underlying cause, we conduct detailed analyses
and reveal that, due to the extremely limited number of refinement steps in the MeanFlow generation,
such as only one step, the text feature representations are required to possess sufficiently high
discriminability. This also explains why discrete and easily distinguishable class features perform
well within the MeanFlow framework. Guided by these insights, we leverage a powerful LLM-based text
encoder validated to possess the required semantic properties and adapt the MeanFlow generation
process to this framework, resulting in efficient text-conditioned synthesis for the first time.
Furthermore, we validate our approach on the widely used diffusion model, demonstrating significant
generation performance improvements. We hope this work provides a general and practical reference
for future research on text-conditioned MeanFlow generation. The code is available at \supp
https://github.com/AMAP-ML/EMF.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1320 - Extending One-Step Image Generation from Class Labels to Text via Discriminative Text Representation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhao, Chenxi, Zhu, Chen, Feng, Xiaokun, Hao, Aiming, Zhu, Jiashu, Lei, Jiachen, Wu, Jiahong, Chu, Xiangxiang, Yang, Jufeng

