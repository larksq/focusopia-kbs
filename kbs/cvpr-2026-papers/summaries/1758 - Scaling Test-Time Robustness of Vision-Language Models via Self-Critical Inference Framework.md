---
doc_type: short
full_text: sources/1758 - Scaling Test-Time Robustness of Vision-Language Models via Self-Critical Inference Framework.md
---

# 1758. Scaling Test-Time Robustness of Vision-Language Models via Self-Critical Inference Framework

**Source type:** CVPR 2026 accepted paper
**Paper title:** Scaling Test-Time Robustness of Vision-Language Models via Self-Critical Inference Framework
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tang_Scaling_Test-Time_Robustness_of_Vision-Language_Models_via_Self-Critical_Inference_Framework_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tang_Scaling_Test-Time_Robustness_of_Vision-Language_Models_via_Self-Critical_Inference_Framework_CVPR_2026_paper.pdf

## Abstract-backed summary

The emergence of Large Language Models (LLMs) has driven rapid progress in multi-modal learning,
particularly in the development of Large Vision-Language Models (LVLMs). However, existing LVLM
training paradigms place excessive reliance on the LLM component, giving rise to two critical
robustness challenges: language bias and language sensitivity. To address both issues
simultaneously, we propose a novel Self-Critical Inference (SCI) framework that extends Visual
Contrastive Decoding by conducting multi-round counterfactual reasoning through both textual and
visual perturbations. This process further introduces a new strategy for improving robustness by
scaling the number of counterfactual rounds. Moreover, we also observe that failure cases of LVLMs
differ significantly across models, indicating that fixed robustness benchmarks may not be able to
capture the true reliability of LVLMs. To this end, we propose the Dynamic Robustness Benchmark
(DRBench), a model-specific evaluation framework targeting both language bias and sensitivity
issues. Extensive experiments show that SCI consistently outperforms baseline methods on DRBench,
and that increasing the number of inference rounds further boosts robustness beyond existing
single-step counterfactual reasoning methods.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1758 - Scaling Test-Time Robustness of Vision-Language Models via Self-Critical Inference Framework]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tang, Kaihua, Qi, Jiaxin, Ou, Jinli, Zheng, Yuhua, Huang, Jianqiang

