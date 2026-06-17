---
doc_type: short
full_text: sources/0149 - EcoAlign - An Economically Rational Framework for Efficient LVLM Alignment.md
---

# 0149. EcoAlign: An Economically Rational Framework for Efficient LVLM Alignment

**Source type:** CVPR 2026 accepted paper
**Paper title:** EcoAlign: An Economically Rational Framework for Efficient LVLM Alignment
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cheng_EcoAlign_An_Economically_Rational_Framework_for_Efficient_LVLM_Alignment_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cheng_EcoAlign_An_Economically_Rational_Framework_for_Efficient_LVLM_Alignment_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/preference-learning|Preference Learning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0149 - EcoAlign - An Economically Rational Framework for Efficient LVLM Alignment]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cheng, Ruoxi, Ma, Hao-Xuan, Ma, Teng, Zhang, Hongyi

