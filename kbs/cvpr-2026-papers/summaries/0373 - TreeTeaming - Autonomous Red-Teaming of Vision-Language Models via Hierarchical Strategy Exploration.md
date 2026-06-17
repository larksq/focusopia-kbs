---
doc_type: short
full_text: sources/0373 - TreeTeaming - Autonomous Red-Teaming of Vision-Language Models via Hierarchical Strategy Exploration.md
---

# 0373. TreeTeaming: Autonomous Red-Teaming of Vision-Language Models via Hierarchical Strategy Exploration

**Source type:** CVPR 2026 accepted paper
**Paper title:** TreeTeaming: Autonomous Red-Teaming of Vision-Language Models via Hierarchical Strategy Exploration
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_TreeTeaming_Autonomous_Red-Teaming_of_Vision-Language_Models_via_Hierarchical_Strategy_Exploration_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_TreeTeaming_Autonomous_Red-Teaming_of_Vision-Language_Models_via_Hierarchical_Strategy_Exploration_CVPR_2026_paper.pdf

## Abstract-backed summary

The rapid advancement of Vision-Language Models (VLMs) has brought their safety vulnerabilities into
sharp focus. However, existing red teaming methods are fundamentally constrained by an inherent
linear exploration paradigm, confining them to optimizing within a predefined strategy set and
preventing the discovery of novel, diverse exploits. To transcend this limitation, we introduce
TreeTeaming, an automated red teaming framework that reframes strategy exploration from static
testing to a dynamic, evolutionary discovery process. At its core lies a strategic Orchestrator,
powered by a Large Language Model (LLM), which autonomously decides whether to evolve promising
attack paths or explore diverse strategic branches, thereby dynamically constructing and expanding a
strategy tree. A multimodal actuator is then tasked with executing these complex strategies. In the
experiments across 12 prominent VLMs, TreeTeaming achieves state-of-the-art attack success rates on
11 models, outperforming existing methods and reaching up to 87.60% on GPT-4o. The framework also
demonstrates superior strategic diversity over the union of previously public jailbreak strategies.
Furthermore, the generated attacks exhibit an average toxicity reduction of 23.09%, showcasing their
stealth and subtlety. Our work introduces a new paradigm for automated vulnerability discovery,
underscoring the necessity of proactive exploration beyond static heuristics to secure frontier AI
models. The code and data are available at: https://github.com/ChunXiaostudy/TreeTeaming. Warning:
This paper contains examples of harmful texts and images, and reader discretion is recommended.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0373 - TreeTeaming - Autonomous Red-Teaming of Vision-Language Models via Hierarchical Strategy Exploration]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Chunxiao, Li, Lijun, Shao, Jing

