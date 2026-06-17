---
doc_type: short
full_text: sources/1927 - SALMUBench - A Benchmark for Sensitive Association-Level Multimodal Unlearning.md
---

# 1927. SALMUBench: A Benchmark for Sensitive Association-Level Multimodal Unlearning

**Source type:** CVPR 2026 accepted paper
**Paper title:** SALMUBench: A Benchmark for Sensitive Association-Level Multimodal Unlearning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Selvas-Sala_SALMUBench_A_Benchmark_for_Sensitive_Association-Level_Multimodal_Unlearning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Selvas-Sala_SALMUBench_A_Benchmark_for_Sensitive_Association-Level_Multimodal_Unlearning_CVPR_2026_paper.pdf

## Abstract-backed summary

As multimodal models like CLIP become integral to downstream systems, the need to remove sensitive
information is critical. However, machine unlearning for contrastively-trained encoders remains
underexplored, and existing evaluations fail to diagnose fine-grained, association-level forgetting.
We introduce SALMUBench (Sensitive Association-Level Multimodal Unlearning), a benchmark built upon
a synthetic dataset of 60K persona-attribute associations and two foundational models: a Compromised
model polluted with this data, and a Clean model without it. To isolate unlearning effects, both are
trained from scratch on the same 400M-pair \texttt retain base, with the Compromised model
additionally trained on the \texttt sensitive set. We propose a novel evaluation protocol with
structured holdout sets (\texttt holdout_identity , \texttt holdout_association ) to precisely
measure unlearning efficacy and collateral damage. Our benchmark reveals that while
utility-efficient deletion is feasible, current methods exhibit distinct failure modes: they either
fail to forget effectively or over-generalize by erasing more than intended. SALMUBench sets a new
standard for comprehensive unlearning evaluation, and we publicly release our dataset, models,
evaluation scripts, and leaderboards to foster future research.

## Key concepts

- [[concepts/machine-unlearning|Machine Unlearning]]
- [[concepts/multi-object-tracking|Multi-Object Tracking]]
- [[concepts/privacy-preserving-machine-learning|Privacy-Preserving Machine Learning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1927 - SALMUBench - A Benchmark for Sensitive Association-Level Multimodal Unlearning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Selvas-Sala, Cai, Kang, Lei, Gomez, Lluis

