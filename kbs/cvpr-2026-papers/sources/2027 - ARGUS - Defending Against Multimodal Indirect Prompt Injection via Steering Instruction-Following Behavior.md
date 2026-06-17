---
doc_type: source
venue: CVPR 2026
paper_index: 2027
---

# 2027. ARGUS: Defending Against Multimodal Indirect Prompt Injection via Steering Instruction-Following Behavior

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lu_ARGUS_Defending_Against_Multimodal_Indirect_Prompt_Injection_via_Steering_Instruction-Following_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lu_ARGUS_Defending_Against_Multimodal_Indirect_Prompt_Injection_via_Steering_Instruction-Following_CVPR_2026_paper.pdf
- Authors: Lu, Weikai, Zeng, Ziqian, Zhang, Kehua, Li, Haoran, Zhuang, Huiping, Wang, Ruidong, Chen, Cen, Peng, Hao
- Local PDF: not downloaded

## Linked summary

- [[summaries/2027 - ARGUS - Defending Against Multimodal Indirect Prompt Injection via Steering Instruction-Following Behavior]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Abstract

Multimodal Large Language Models (MLLMs) are increasingly vulnerable to multimodal Indirect Prompt
Injection (IPI) attacks, which embed malicious instructions in images, videos, or audio to hijack
model behavior. Existing defenses, designed primarily for text-only LLMs, are unsuitable for
countering these multimodal threats, as they are easily bypassed, modality-dependent, or generalize
poorly. Inspired by activation steering research, we hypothesize that a robust, general defense
independent of modality can be achieved by steering the model's behavior in the representation
space. Through extensive experiments, we discover that the instruction-following behavior of MLLMs
is encoded in a subspace. Steering along directions within this subspace can enforce adherence to
user instructions, forming the basis of a defense. However, we also found that a naive defense
direction could be coupled with a utility-degrading direction, and excessive intervention strength
harms model performance. To address this, we propose ARGUS, which searches for an optimal defense
direction within the safety subspace that decouples from the utility degradation direction, further
combining adaptive strength steering to achieve a better safety-utility trade-off. ARGUS also
introduces a lightweight injection detection stage to activate the defense on-demand, and a
post-filtering stage to verify defense success. Experimental results show that ARGUS can achieve
robust defense against multimodal IPI while maximally preserving the MLLM's utility. Our code will
be available at https://github.com/ZeroNLP/ARGUS.

