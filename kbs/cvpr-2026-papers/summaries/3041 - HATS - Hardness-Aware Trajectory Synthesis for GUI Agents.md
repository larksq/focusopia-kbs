---
doc_type: short
full_text: sources/3041 - HATS - Hardness-Aware Trajectory Synthesis for GUI Agents.md
---

# 3041. HATS: Hardness-Aware Trajectory Synthesis for GUI Agents

**Source type:** CVPR 2026 accepted paper
**Paper title:** HATS: Hardness-Aware Trajectory Synthesis for GUI Agents
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shao_HATS_Hardness-Aware_Trajectory_Synthesis_for_GUI_Agents_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shao_HATS_Hardness-Aware_Trajectory_Synthesis_for_GUI_Agents_CVPR_2026_paper.pdf

## Abstract-backed summary

Graphical user interface (GUI) agents powered by large vision-language models (VLMs) have shown
remarkable potential in automating digital tasks, highlighting the need for high-quality trajectory
data to support effective agent training. Yet existing trajectory synthesis pipelines often yield
agents that fail to generalize beyond simple interactions. We identify this limitation as stemming
from the neglect of semantic-ambiguous actions--interactions whose meanings are context-dependent,
sequentially dependent, or visually ambiguous. Such actions are crucial for real-world robustness
but are under-represented and poorly processed in current datasets, leading to semantic misalignment
between task instructions and execution. To address these issues, we propose HATS, a Hardness-Aware
Trajectory Synthesis framework designed to mitigate the impact of semantic ambiguity. We define
hardness as the degree of semantic ambiguity associated with an action and develop two complementary
modules: (1) a hardness-driven exploration that guides data collection toward ambiguous yet
informative interactions, and (2) an alignment-guided refinement that iteratively validates and
repairs instruction-execution consistency. The two modules operate in a closed-loop
manner--exploration supplies refinement with challenging trajectories, while refinement feedback
updates the hardness signal to guide future exploration. Extensive experiments show that agents
trained with HATS consistently outperform state-of-the-art baselines across benchmark GUI
environments.

## Key concepts

- [[concepts/gui-agents|GUI Agents]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3041 - HATS - Hardness-Aware Trajectory Synthesis for GUI Agents]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Shao, Rui, Gao, Ruize, Xie, Bin, Li, Yixing, Zhou, Kaiwen, Wang, Shuai, Guan, Weili, Chen, Gongwei

