---
doc_type: short
full_text: sources/3662 - CARE What Fails - Contrastive Anchored-REflection for Verifiable Multimodal Reasoning.md
---

# 3662. CARE What Fails: Contrastive Anchored-REflection for Verifiable Multimodal Reasoning

**Source type:** CVPR 2026 accepted paper
**Paper title:** CARE What Fails: Contrastive Anchored-REflection for Verifiable Multimodal Reasoning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_CARE_What_Fails_Contrastive_Anchored-REflection_for_Verifiable_Multimodal_Reasoning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_CARE_What_Fails_Contrastive_Anchored-REflection_for_Verifiable_Multimodal_Reasoning_CVPR_2026_paper.pdf

## Abstract-backed summary

Group-relative reinforcement learning with verifiable rewards (RLVR) often wastes the most
informative data it already has--the failures. When all rollouts are wrong, gradients stall; when
one happens to be correct, the update usually ignores why the others are close-but-wrong, and credit
can be misassigned to spurious chains. We present CARE (Contrastive Anchored REflection), a
failure-centric post-training framework for multimodal reasoning that turns errors into supervision.
CARE combines: (i) an anchored-contrastive objective that forms a compact subgroup around the best
rollout and a set of semantically proximate hard negatives, performs within-subgroup z-score
normalization with negative-only scaling, and includes an all-negative rescue to prevent zero-signal
batches; and (ii) Reflection-Guided Resampling(RGR), a one-shot structured self-repair that rewrites
a representative failure and re-scores it with the same verifier, converting near-misses into usable
positives without any test-time reflection. CARE improves accuracy and training smoothness while
explicitly increasing the share of learning signal that comes from failures. On Qwen2.5-VL-7B, CARE
lifts macro-averaged accuracy by 4.6 points over GRPO across six verifiable visual-reasoning
benchmarks; with Qwen3-VL-8B it reaches competitive or state-of-the-art results on MathVista and
MMMU-Pro under an identical evaluation protocol.

## Key concepts

- [[concepts/multimodal-hallucination|Multimodal Hallucination]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-reasoning|Multimodal Reasoning]]
- [[concepts/visual-reasoning|Visual Reasoning]]

## Source note

- [[sources/3662 - CARE What Fails - Contrastive Anchored-REflection for Verifiable Multimodal Reasoning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Yongxin, Yang, Zhicheng, Cao, Meng, Han, Mingfei, Lin, Haokun, Zhu, Yingying, Chang, Xiaojun, Liang, Xiaodan

