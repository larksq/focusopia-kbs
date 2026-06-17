---
doc_type: short
full_text: sources/1445 - VMD-FACT - A New Video Dataset and MLLM-based method for Detecting Realistic AI-Generated Video Misinformation.md
---

# 1445. VMD-FACT: A New Video Dataset and MLLM-based method for Detecting Realistic AI-Generated Video Misinformation

**Source type:** CVPR 2026 accepted paper
**Paper title:** VMD-FACT: A New Video Dataset and MLLM-based method for Detecting Realistic AI-Generated Video Misinformation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_VMD-FACT_A_New_Video_Dataset_and_MLLM-based_method_for_Detecting_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_VMD-FACT_A_New_Video_Dataset_and_MLLM-based_method_for_Detecting_CVPR_2026_paper.pdf

## Abstract-backed summary

The rapid evolution of generative AI, including such models as Sora, has intensified the threat of
video misinformation. A critical challenge in detecting these AI-generated video misinformation lies
in a fundamental disconnect between existing datasets and practical deception tactics. Current
datasets often disrupt cross-modal consistency through editing techniques, resulting in unrealistic
and easily detectable artifacts. By contrast, generative video misinformation strives for semantic
consistency across modalities to remain realism. To address this gap, we introduce RAVM: the first
Realistic AI-Generated Video Misinformation Detection Dataset. Unlike existing Video Misinformation
Detection (VMD) datasets that are limited to single-source manipulations, RAVM encompasses multiple
manipulation sources--Claim, Video, Audio, and Cross-Modal Manipulation--each incorporating diverse
manipulation techniques to generate realistic AI-generated video misinformation. To achieve this, we
introduce an agent-driven framework for generating realistic video misinformation. Furthermore, we
propose an IEEG model that represents multimodal evidence, fact-checking results, and their
dependencies as an evidence graph for interpretable detection of AI-generated video misinformation.
Extensive experiments on RAVM reveal the vulnerability of existing Multimodal Large Language Models
(MLLMs) in detecting AI-generated video misinformation, while the proposed IEEG achieves
state-of-the-art performance on RAVM. The dataset is publicly available at:
https://gitee.com/VR_NAVE/ravm

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/synthetic-media-detection|Synthetic Media Detection]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1445 - VMD-FACT - A New Video Dataset and MLLM-based method for Detecting Realistic AI-Generated Video Misinformation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Yongkang, She, Dongyu, Ji, Baiyu, Geng, Qichuan, Zhou, Zhong, Wang, Yan

