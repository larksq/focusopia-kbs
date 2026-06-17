---
doc_type: source
venue: CVPR 2026
paper_index: 1346
---

# 1346. V-Attack: Targeting Disentangled Value Features for Controllable Adversarial Attacks on LVLMs

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Nie_V-Attack_Targeting_Disentangled_Value_Features_for_Controllable_Adversarial_Attacks_on_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Nie_V-Attack_Targeting_Disentangled_Value_Features_for_Controllable_Adversarial_Attacks_on_CVPR_2026_paper.pdf
- Authors: Nie, Sen, Zhang, Jie, Yan, Jianxin, Shan, Shiguang, Chen, Xilin
- Local PDF: not downloaded

## Linked summary

- [[summaries/1346 - V-Attack - Targeting Disentangled Value Features for Controllable Adversarial Attacks on LVLMs]]

## Concepts

- [[concepts/adversarial-attacks|Adversarial Attacks]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Adversarial attacks have evolved from simply disrupting predictions on conventional task-specific
models to the more complex goal of manipulating image semantics in Large Vision-Language Models
(LVLMs). However, existing methods struggle with controllability and cannot precisely manipulate the
semantics of specific concepts in an image. We attribute this limitation to semantic entanglement in
the patch-token representations that adversarial attacks typically operate on: global context
aggregated by self-attention in the vision encoder dominates patch features, making them unreliable
for precise local semantic manipulation. Our systematic investigation reveals a key insight: value
features, computed within the transformer attention block, provide much more precise handles for
manipulation. We show that these value features suppress global-context channels, allowing them to
retain high-entropy, disentangled local semantic information. Building on this discovery, we propose
V-Attack, a novel method for precise local semantic attacks. V-Attack targets value features and
introduces two core components: (1) a Self-Value Enhancement module to refine the intrinsic semantic
richness of value features, and (2) a Text-Guided Value Manipulation module that uses text prompts
to locate the source concept and optimize it toward a target concept. By bypassing entangled patch
features, V-Attack achieves highly effective semantic control. Extensive experiments across diverse
LVLMs, including LLaVA, InternVL, DeepSeek-VL, and GPT-4o, show that V-Attack improves attack
success rate by an average of 36% over state-of-the-art methods, exposing critical vulnerabilities
in modern vision-language understanding.

