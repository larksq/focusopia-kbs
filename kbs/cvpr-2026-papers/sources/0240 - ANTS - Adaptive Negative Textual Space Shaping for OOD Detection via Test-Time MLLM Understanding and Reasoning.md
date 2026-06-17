---
doc_type: source
venue: CVPR 2026
paper_index: 240
---

# 0240. ANTS: Adaptive Negative Textual Space Shaping for OOD Detection via Test-Time MLLM Understanding and Reasoning

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhu_ANTS_Adaptive_Negative_Textual_Space_Shaping_for_OOD_Detection_via_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhu_ANTS_Adaptive_Negative_Textual_Space_Shaping_for_OOD_Detection_via_CVPR_2026_paper.pdf
- Authors: Zhu, Wenjie, Zhang, Yabin, Jin, Xin, Zeng, Wenjun, Zhang, Lei
- Local PDF: not downloaded

## Linked summary

- [[summaries/0240 - ANTS - Adaptive Negative Textual Space Shaping for OOD Detection via Test-Time MLLM Understanding and Reasoning]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/out-of-distribution-detection|Out-of-Distribution Detection]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]

## Abstract

The introduction of negative labels (NLs) has proven effective in enhancing Out-of-Distribution
(OOD) detection. However, existing methods often lack an understanding of OOD images, making it
difficult to construct an accurate negative space. Furthermore, the absence of negative labels
semantically similar to ID labels constrains their capability in near-OOD detection. To address
these issues, we propose shaping an Adaptive Negative Textual Space (ANTS) by leveraging the
understanding and reasoning capabilities of multimodal large language models (MLLMs). Specifically,
we cache images likely to be OOD samples from the historical test images and prompt the MLLM to
describe these images, generating expressive negative sentences that precisely characterize the OOD
distribution and enhance far-OOD detection. For the near-OOD setting, where OOD samples resemble the
in-distribution (ID) subset, we cache the subset of ID classes that are visually similar to
historical test images and then leverage MLLM reasoning to generate visually similar negative labels
tailored to this subset, effectively reducing false negatives and improving near-OOD detection. To
balance these two types of negative textual spaces, we design an adaptive weighted score that
enables the method to handle different OOD task settings (near-OOD and far-OOD), making it highly
adaptable in open environments. On the ImageNet benchmark, our ANTS significantly reduces the FPR95
by 3.1%, establishing a new state-of-the-art. Furthermore, our method is training-free and
zero-shot, enabling high scalability. Codes are available at https://github.com/ZhuWenjie98/ANTS.

