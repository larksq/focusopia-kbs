---
doc_type: short
full_text: sources/1039 - RAAS - LLM Agentic System Architecture Search with GRPO.md
---

# 1039. RAAS: LLM Agentic System Architecture Search with GRPO

**Source type:** CVPR 2026 accepted paper
**Paper title:** RAAS: LLM Agentic System Architecture Search with GRPO
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_RAAS_LLM_Agentic_System_Architecture_Search_with_GRPO_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_RAAS_LLM_Agentic_System_Architecture_Search_with_GRPO_CVPR_2026_paper.pdf

## Abstract-backed summary

Large Language Model (LLM) agentic systems solve complex tasks through coordinated workflows, but
designing them remains labor-intensive. The Agentic Supernet paradigm automates this by optimizing a
probabilistic architecture space, yet suffers from critical evaluation instabilities: absolute
performance scores entangle architectural merit with query difficulty, while single-execution
protocols capture execution randomness rather than true capability. These instabilities lead to
unreliable search dynamics where simple queries inflate weak designs and challenging queries
suppress strong ones.We introduce RAAS (Robust Architecture Adaptive Search), which establishes more
stable and fair evaluation through two synergistic mechanisms. Contextual Architecture Orchestration
(CAO) disentangles quality from task difficulty by evaluating cohorts of candidate architectures on
identical queries, deriving context-aware merit signals through peer-group comparison. Multi-Trial
Assessment Synthesis (MTAS) reduces execution variance by aggregating performance across multiple
independent trials, producing statistically robust capability estimates.Together, these mechanisms
provide more reliable signals for architecture discovery. Experiments on six benchmarks spanning
mathematical reasoning, code generation, and one multi-step tool-use benchmark show that RAAS
consistently improves over strong baselines, improving HumanEval pass@1 from 92.23% to 96.31% and
MATH accuracy from 52.08% to 60.87%, while maintaining practical efficiency. These results suggest
that robust evaluation is a useful ingredient for agentic architecture search in the studied
settings.

## Key concepts

- [[concepts/preference-learning|Preference Learning]]
- [[concepts/preference-optimization|Preference Optimization]]

## Source note

- [[sources/1039 - RAAS - LLM Agentic System Architecture Search with GRPO]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Jiayi, Wan, Guancheng, Zhang, Man, Ye, Mang

