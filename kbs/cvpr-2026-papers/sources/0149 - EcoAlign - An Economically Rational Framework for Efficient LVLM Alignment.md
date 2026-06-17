---
doc_type: source
venue: CVPR 2026
paper_index: 149
---

# 0149. EcoAlign: An Economically Rational Framework for Efficient LVLM Alignment

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cheng_EcoAlign_An_Economically_Rational_Framework_for_Efficient_LVLM_Alignment_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cheng_EcoAlign_An_Economically_Rational_Framework_for_Efficient_LVLM_Alignment_CVPR_2026_paper.pdf
- Authors: Cheng, Ruoxi, Ma, Hao-Xuan, Ma, Teng, Zhang, Hongyi
- Local PDF: not downloaded

## Linked summary

- [[summaries/0149 - EcoAlign - An Economically Rational Framework for Efficient LVLM Alignment]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/preference-learning|Preference Learning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Large Vision-Language Models (LVLMs) exhibit powerful reasoning capabilities but suffer
sophisticated jailbreak vulnerabilities. Fundamentally, aligning LVLMs is not just a safety
challenge but a problem of economic efficiency. Current alignment methods struggle with the
trade-off between safety, utility, and operational costs. Critically, a focus solely on final
outputs (process-blindness) wastes significant computational budget on unsafe deliberation. This
flaw allows harmful reasoning to be disguised with benign justifications, thereby circumventing
simple additive safety scores.To address this, we propose EcoAlign, an inference-time framework that
reframes alignment as an economically rational search by treating the LVLM as a boundedly rational
agent. EcoAlign incrementally expands a thought graph and scores actions using a forward-looking
function (analogous to net present value) that dynamically weighs expected safety, utility, and cost
against the remaining budget. To prevent deception, path safety is enforced via the weakest-link
principle. Extensive experiments across 3 closed-source and 2 open-source models on 6 datasets show
that EcoAlign matches or surpasses state-of-the-art safety and utility at a lower computational
cost, thereby offering a principled, economical pathway to robust LVLM alignment.

