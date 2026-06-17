---
doc_type: short
full_text: sources/2275 - LLaDA-MedV - Exploring Large Language Diffusion Models for Biomedical Image Understanding.md
---

# 2275. LLaDA-MedV: Exploring Large Language Diffusion Models for Biomedical Image Understanding

**Source type:** CVPR 2026 accepted paper
**Paper title:** LLaDA-MedV: Exploring Large Language Diffusion Models for Biomedical Image Understanding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Dong_LLaDA-MedV_Exploring_Large_Language_Diffusion_Models_for_Biomedical_Image_Understanding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Dong_LLaDA-MedV_Exploring_Large_Language_Diffusion_Models_for_Biomedical_Image_Understanding_CVPR_2026_paper.pdf

## Abstract-backed summary

Autoregressive models (ARMs) have long dominated the landscape of biomedical vision-language models
(VLMs). Recently, masked diffusion models such as LLaDA have emerged as promising alternatives, yet
their application in the biomedical domain remains largely underexplored. To bridge this gap, we
introduce LLaDA-MedV, the first large language diffusion model tailored for biomedical image
understanding through vision instruction tuning. LLaDA-MedV achieves relative performance gains of
7.855% over LLaVA-Med and 1.867% over LLaDA-V in the open-ended biomedical visual conversation task,
and sets new state-of-the-art accuracy on the closed-form subset of three VQA benchmarks: 84.93% on
VQA-RAD, 92.31% on SLAKE, and 95.15% on PathVQA. Furthermore, a detailed comparison with LLaVA-Med
suggests that LLaDA-MedV is capable of generating reasonably longer responses by explicitly
controlling response length, which can lead to more informative outputs. We also conduct an in-depth
analysis of both the training and inference stages, highlighting the critical roles of
initialization weight selection, fine-tuning strategies, and the interplay between sampling steps
and response repetition. The code and model weight is released at
https://github.com/LLM-VLM-GSL/LLaDA-MedV.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2275 - LLaDA-MedV - Exploring Large Language Diffusion Models for Biomedical Image Understanding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Dong, Xuanzhao, Zhu, Wenhui, Chen, Xiwen, Wang, Zhipeng, Qiu, Peijie, Tang, Shao, Li, Xin, Wang, Yalin

