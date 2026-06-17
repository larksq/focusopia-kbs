---
doc_type: short
full_text: sources/0556 - CoVFT - Context-aware Visual Fine-tuning for Multimodal Large Language Models.md
---

# 0556. CoVFT: Context-aware Visual Fine-tuning for Multimodal Large Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** CoVFT: Context-aware Visual Fine-tuning for Multimodal Large Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhou_CoVFT_Context-aware_Visual_Fine-tuning_for_Multimodal_Large_Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhou_CoVFT_Context-aware_Visual_Fine-tuning_for_Multimodal_Large_Language_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Multimodal large language models (MLLMs) achieve remarkable progress in cross-modal perception and
reasoning, yet a fundamental question remains unresolved: should the vision encoder be fine-tuned or
frozen? Despite the success of models such as LLaVA and Qwen-VL, inconsistent design choices and
heterogeneous training setups hinder a unified understanding of visual fine-tuning (VFT) in MLLMs.
Through a configuration-aligned benchmark, we find that existing VFT methods fail to consistently
outperform the frozen baseline across multimodal tasks. Our analysis suggests that this instability
arises from visual preference conflicts, where the context-agnostic nature of vision encoders
induces divergent parameter updates under diverse multimodal context. To address this issue, we
propose the Context-aware Visual Fine-tuning (CoVFT) framework, which explicitly incorporates
multimodal context into visual adaptation. By integrating a Context Vector Extraction (CVE) and a
Contextual Mixture-of-Experts (CoMoE) module, CoVFT decomposes conflicting optimization signals and
enables stable, context-sensitive visual updates. Extensive experiments on 12 multimodal benchmarks
demonstrate that CoVFT achieves state-of-the-art performance with superior stability. Notably,
fine-tuning a 7B MLLM with CoVFT surpasses the average performance of its 13B counterpart, revealing
substantial untapped potential in visual encoder optimization within MLLMs. Code is available at
https://github.com/weeknan/CoVFT.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0556 - CoVFT - Context-aware Visual Fine-tuning for Multimodal Large Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhou, Nan, Wang, Huiqun, Zheng, Yaoyan, Huang, Di

