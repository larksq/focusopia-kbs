---
doc_type: short
full_text: sources/3421 - SafeGRPO - Self-Rewarded Multimodal Safety Alignment via Rule-Governed Policy Optimization.md
---

# 3421. SafeGRPO: Self-Rewarded Multimodal Safety Alignment via Rule-Governed Policy Optimization

**Source type:** CVPR 2026 accepted paper
**Paper title:** SafeGRPO: Self-Rewarded Multimodal Safety Alignment via Rule-Governed Policy Optimization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Rong_SafeGRPO_Self-Rewarded_Multimodal_Safety_Alignment_via_Rule-Governed_Policy_Optimization_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Rong_SafeGRPO_Self-Rewarded_Multimodal_Safety_Alignment_via_Rule-Governed_Policy_Optimization_CVPR_2026_paper.pdf

## Abstract-backed summary

Multimodal large language models (MLLMs) have demonstrated impressive reasoning and
instruction-following capabilities, yet their expanded modality space introduces new compositional
safety risks that emerge from complex text-image interactions.Such cross-modal couplings can produce
unsafe semantics even when individual inputs are benign, exposing the fragile safety awareness of
current MLLMs.While recent works enhance safety by guiding models to reason about potential risks,
unregulated reasoning traces may compromise alignment; although Group Relative Policy Optimization
(GRPO) offers self-rewarded refinement without human supervision, it lacks verifiable signals for
reasoning safety.To address this, we propose **SafeGRPO** a self-rewarded multimodal safety
alignment framework that integrates rule-governed reward construction into GRPO, enabling
interpretable and verifiable optimization of reasoning safety. Built upon the constructed
**SafeTag-VL-3K** dataset with explicit visual, textual, and combined safety tags, SafeGRPO performs
**step-guided safety thinking** to enforce structured reasoning and behavior alignment,
substantially improving multimodal safety awareness, compositional robustness, and reasoning
stability across diverse benchmarks without sacrificing general capabilities.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-safety|Multimodal Safety]]
- [[concepts/safety-alignment|Safety Alignment]]

## Source note

- [[sources/3421 - SafeGRPO - Self-Rewarded Multimodal Safety Alignment via Rule-Governed Policy Optimization]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Rong, Xuankun, Huang, Wenke, Wang, Tingfeng, Zhou, Daiguo, Du, Bo, Ye, Mang

