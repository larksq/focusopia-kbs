---
doc_type: source
venue: CVPR 2026
paper_index: 2897
---

# 2897. Harmonious Parameter Adaptation in Continual Visual Instruction Tuning for Safety-Aligned MLLMs

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Harmonious_Parameter_Adaptation_in_Continual_Visual_Instruction_Tuning_for_Safety-Aligned_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Harmonious_Parameter_Adaptation_in_Continual_Visual_Instruction_Tuning_for_Safety-Aligned_CVPR_2026_paper.pdf
- Authors: Wang, Ziqi, Che, Chang, Wang, Qi, Ma, Hui, Shi, Zenglin, Snoek, Cees G. M., Wang, Meng
- Local PDF: not downloaded

## Linked summary

- [[summaries/2897 - Harmonious Parameter Adaptation in Continual Visual Instruction Tuning for Safety-Aligned MLLMs]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/safety-alignment|Safety Alignment]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]

## Abstract

While continual visual instruction tuning (CVIT) has shown promise in adapting multimodal large
language models (MLLMs), existing studies predominantly focus on models without safety alignment.
This critical oversight ignores the fact that real-world MLLMs inherently require such mechanisms to
mitigate potential risks. In this work, we shift our focus to CVIT for safety-aligned MLLMs and
observe that during continual adaptation, the model not only suffers from task forgetting but also
exhibits degradation in its safety. Achieving a harmonious balance between safety and task
performance remains a crucial challenge. To address this, we propose Harmonious Parameter Adaptation
(HPA), a post-training framework composed of focusing-based parameter partition, harmoniously
balanced parameter selection, and orthogonal parameter adjustment. Specifically, HPA partitions
parameters into two types based on their focus on safety or task performance, and selects the
focused ones to preserve from a balanced perspective. In addition, HPA imposes orthogonality
constraints on parameter updates to further alleviate catastrophic forgetting. Extensive experiments
on the CVIT benchmark and safety evaluation datasets demonstrate that HPA better maintains high
safety and mitigates forgetting than existing baselines. Code is available at
https://github.com/Minato-Zackie/HPA.

