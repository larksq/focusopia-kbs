---
doc_type: short
full_text: sources/0406 - Dynamic Token Reweighting for Robust Vision-Language Models.md
---

# 0406. Dynamic Token Reweighting for Robust Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Dynamic Token Reweighting for Robust Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jiang_Dynamic_Token_Reweighting_for_Robust_Vision-Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jiang_Dynamic_Token_Reweighting_for_Robust_Vision-Language_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Large vision-language models (VLMs) are highly vulnerable to multimodal jailbreak attacks that
exploit visual-textual interactions to bypass safety guardrails. In this paper, we present DTR, a
novel inference-time defense that mitigates multimodal jailbreak attacks through optimizing the
model's key-value (KV) caches. Rather than relying on curated safety-specific data or costly
image-to-text conversion, we introduce a new formulation of the safety-relevant distributional shift
induced by the visual modality. This formulation enables DTR to dynamically adjust visual token
weights, minimizing the impact of adversarial visual inputs while preserving the model's general
capabilities and inference efficiency. Extensive evaluation across diverse VLMs and attack
benchmarks demonstrates that DTR outperforms existing defenses in both attack robustness and
benign-task performance, marking the first successful application of KV cache optimization for
safety enhancement in multimodal foundation models. The code for replicating DTR is available at:
https://github.com/TanqiuJiang/DTR.

## Key concepts

- [[concepts/efficient-vision-language-models|Efficient Vision-Language Models]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0406 - Dynamic Token Reweighting for Robust Vision-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jiang, Tanqiu, Liang, Jiacheng, Zhu, Rongyi, Zhou, Jiawei, Ma, Fenglong, Wang, Ting

