---
doc_type: short
full_text: sources/0070 - Fine-Grained Post-Training Quantization for Large Vision Language Models with Quantization-Aware Integrated Gradients.md
---

# 0070. Fine-Grained Post-Training Quantization for Large Vision Language Models with Quantization-Aware Integrated Gradients

**Source type:** CVPR 2026 accepted paper
**Paper title:** Fine-Grained Post-Training Quantization for Large Vision Language Models with Quantization-Aware Integrated Gradients
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xiang_Fine-Grained_Post-Training_Quantization_for_Large_Vision_Language_Models_with_Quantization-Aware_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xiang_Fine-Grained_Post-Training_Quantization_for_Large_Vision_Language_Models_with_Quantization-Aware_CVPR_2026_paper.pdf

## Abstract-backed summary

Large Vision Language Models (LVLMs) have achieved remarkable success in a wide range of downstream
tasks that require multimodal interaction, but their powerful capabilities come with substantial
computational and memory overhead, which hinders practical deployment. Among numerous acceleration
techniques, post-training quantization is a popular and effective strategy for reducing memory cost
and accelerating inference. However, existing LVLM quantization methods typically measure token
sensitivity at the modality level, which fails to capture the rich and complex cross-token
interactions and falls short in quantitatively measuring the quantization error at the token level.
As tokens interact within the model, the distinction between modalities gradually diminishes,
suggesting the need for fine-grained calibration. Inspired by axiomatic attribution in mechanistic
interpretability, we introduce a fine-grained quantization strategy based on Quantization-aware
Integrated Gradients (QIG), which leverages integrated gradients to quantitatively evaluate token
sensitivity and push the granularity from modality level to token level, reflecting both
inter-modality and intra-modality dynamics. Extensive experiments on multiple LVLMs under both W4A8
and W3A16 settings show that our method consistently improves accuracy across models and benchmarks
with negligible latency overhead. For example, under 3-bit weight-only quantization, our method
improves the average accuracy of LLaVA-onevision-7B by 1.60%, reducing the gap to its full-precision
counterpart to only 1.33%. The code is available at https://github.com/ucas-xiang/QIG.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/post-training-quantization|Post-Training Quantization]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0070 - Fine-Grained Post-Training Quantization for Large Vision Language Models with Quantization-Aware Integrated Gradients]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xiang, Ziwei, Zeng, Fanhu, Fang, Hongjian, Wang, Rui-Qi, Chen, Renxing, Zhu, Yanan, Chen, Yi, Yang, Peipei, Zhang, Xu-Yao

