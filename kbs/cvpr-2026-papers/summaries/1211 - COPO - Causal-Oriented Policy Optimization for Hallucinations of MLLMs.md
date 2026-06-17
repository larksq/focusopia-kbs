---
doc_type: short
full_text: sources/1211 - COPO - Causal-Oriented Policy Optimization for Hallucinations of MLLMs.md
---

# 1211. COPO: Causal-Oriented Policy Optimization for Hallucinations of MLLMs

**Source type:** CVPR 2026 accepted paper
**Paper title:** COPO: Causal-Oriented Policy Optimization for Hallucinations of MLLMs
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Guo_COPO_Causal-Oriented_Policy_Optimization_for_Hallucinations_of_MLLMs_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Guo_COPO_Causal-Oriented_Policy_Optimization_for_Hallucinations_of_MLLMs_CVPR_2026_paper.pdf

## Abstract-backed summary

Despite Multimodal Large Language Models (MLLMs) having shown impressive capabilities, they may
suffer from hallucinations. Empirically, we find that MLLMs attend disproportionately to
task-irrelevant background regions compared with text-only LLMs, implying spurious background-answer
correlations. We claim and analyze that (i) outcome-based rewards can be an important factor leading
to spurious correlations, and (ii) spurious correlations can be an important factor leading to
hallucinations. Based on these results, we propose Causal-Oriented Policy Optimization (COPO) to
mitigate these spurious correlations, thus addressing the issue of hallucinations. It imposes
token-level sufficiency and necessity constraints to measure each inference token's causal
contribution, thus ensuring correct and evidence-grounded output. Specifically, we first evaluate
each token's causal contribution via a newly proposed causal completeness reward. This reward is
then used to construct a causally informed advantage function within the GRPO optimization
framework, encouraging the model to focus on tokens that are causally sufficient and necessary for
accurate generation. Experimental results across various benchmarks demonstrate the advantages of
COPO.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/safety-alignment|Safety Alignment]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/1211 - COPO - Causal-Oriented Policy Optimization for Hallucinations of MLLMs]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Guo, Peizheng, Wang, Jingyao, Qiang, Wenwen, Zhou, Jiahuan, Zheng, Changwen, Hua, Gang

