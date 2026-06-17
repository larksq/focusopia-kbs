---
doc_type: short
full_text: sources/0679 - LAD-VF - LLM-Automatic Differentiation Enables Fine-Tuning-Free Robot Planning from Formal Methods Feedback.md
---

# 0679. LAD-VF: LLM-Automatic Differentiation Enables Fine-Tuning-Free Robot Planning from Formal Methods Feedback

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** LAD-VF: LLM-Automatic Differentiation Enables Fine-Tuning-Free Robot Planning from Formal Methods Feedback
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.18384v2
- PDF: https://arxiv.org/pdf/2509.18384v2

## Abstract-backed summary

Large language models (LLMs) can translate natural language instructions into executable action
plans for robotics, autonomous driving, and other domains. Yet, deploying LLM-driven planning in the
physical world demands strict adherence to safety and regulatory constraints, which current models
often violate due to hallucination or weak alignment. Traditional data-driven alignment methods,
such as Direct Preference Optimization (DPO), require costly human labeling, while recent
formal-feedback approaches still depend on resource-intensive fine-tuning. In this paper, we propose
LAD-VF, a fine-tuning-free framework that leverages formal verification feedback for automated
prompt engineering. By introducing a formal-verification-informed text loss integrated with
LLM-AutoDiff, LAD-VF iteratively refines prompts rather than model parameters. This yields three key
benefits: (i) scalable adaptation without fine-tuning; (ii) compatibility with modular LLM
architectures; and (iii) interpretable refinement via auditable prompts. Experiments in robot
navigation and manipulation tasks demonstrate that LAD-VF substantially enhances specification
compliance, improving success rates from 60% to over 90%. Our method thus presents a scalable and
interpretable pathway toward trustworthy, formally-verified LLM-driven control systems.

## Key concepts

- [[concepts/fine-tuning|Fine Tuning]]
- [[concepts/methods-often|Methods Often]]
- [[concepts/natural-language-instructions|Natural Language Instructions]]
- [[concepts/robot-navigation|Robot Navigation]]

## Source note

- [[sources/0679 - LAD-VF - LLM-Automatic Differentiation Enables Fine-Tuning-Free Robot Planning from Formal Methods Feedback]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yunhao Yang, Junyuan Hong, Gabriel Jacob Perin, Zhiwen Fan, Li Yin, Zhangyang Wang, Ufuk Topcu

