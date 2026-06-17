---
doc_type: source
venue: CVPR 2026
paper_index: 697
---

# 0697. Adversarial Style Optimization: Enhancing VLM Jailbreaks by GRPO-based Stylistic Triggers Optimization

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Luo_Adversarial_Style_Optimization_Enhancing_VLM_Jailbreaks_by_GRPO-based_Stylistic_Triggers_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Luo_Adversarial_Style_Optimization_Enhancing_VLM_Jailbreaks_by_GRPO-based_Stylistic_Triggers_CVPR_2026_paper.pdf
- Authors: Luo, Bingjun, Guo, Jialin, Yao, Yue, Ding, Xinpeng
- Local PDF: not downloaded

## Linked summary

- [[summaries/0697 - Adversarial Style Optimization - Enhancing VLM Jailbreaks by GRPO-based Stylistic Triggers Optimization]]

## Concepts

- [[concepts/image-editing|Image Editing]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/safety-alignment|Safety Alignment]]

## Abstract

Multimodal Large Language Models (MLLMs) have achieved impressive performance, but their safety
alignment remains vulnerable to jailbreak attacks. Existing content-based jailbreaks are often
inconsistent and show unsatisfying performance against the rapidly evolving MLLMs, failing to
exploit non-content-based vulnerabilities. Unlike previous research, we empirically find that MLLMs
exhibit a Stylistic Inconsistency between their comprehension ability and safety ability: MLLMs can
robustly understand content regardless of visual style, yet their defense mechanisms can be easily
bypassed by specific stylistic triggers. Based on this finding, we propose Adversarial Style
Optimization (ASO), a plug-and-play enhancement module to amplify existing visual jailbreaks. ASO
fine-tunes an image-editing model to superimpose an optimized stylistic modification onto a given
adversarial image, using a Group Relative Policy Optimization (GRPO) agent guided by a
Structurally-Tiered Reward Function that combines a logit-based signal for detecting explicit
refusals with a high-fidelity semantic evaluation from a powerful judge model. Extensive experiments
show that ASO significantly enhances the ASR of SOTA attacks, demonstrating that stylistic biases
are a scalable vector for red-teaming MLLMs. Our code is available at
https://github.com/bingjunluo/ASO.

