---
doc_type: short
full_text: sources/2022 - Training One Model to Master Cross-Level Agentic Actions via Reinforcement Learning.md
---

# 2022. Training One Model to Master Cross-Level Agentic Actions via Reinforcement Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Training One Model to Master Cross-Level Agentic Actions via Reinforcement Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/He_Training_One_Model_to_Master_Cross-Level_Agentic_Actions_via_Reinforcement_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/He_Training_One_Model_to_Master_Cross-Level_Agentic_Actions_via_Reinforcement_CVPR_2026_paper.pdf

## Abstract-backed summary

The paradigm of agentic AI is shifting from engineered complex workflows to post-training native
models. However, existing agents are typically confined to static, predefined action spaces--such as
exclusively using APIs, GUI events, or robotic commands. This rigidity limits their adaptability in
dynamic environments where the optimal granularity of interaction varies contextually. To bridge
this gap, we propose CrossHA, a unified agentic model that masters heterogeneous action spaces and
autonomously selects the most effective interface for each step of a trajectory. We introduce a
comprehensive training pipeline that integrates cold-start supervised fine-tuning with a Multi-Turn
Group Relative Policy Optimization (GRPO) algorithm. This approach enables the agent to learn
adaptive action switching--balancing high-level efficiency with low-level precision--without
human-specified rules. Extensive experiments on over 800 tasks in the open-world Minecraft
environment demonstrate that CrossHA achieves state-of-the-art performance. By dynamically
leveraging the strengths of diverse action spaces, our model significantly outperforms fixed-action
baselines, exhibiting superior generalization and efficiency in long-horizon reasoning. All code and
models are available at https://github.com/CraftJarvis/OpenHA.

## Key concepts

- [[concepts/preference-optimization|Preference Optimization]]

## Source note

- [[sources/2022 - Training One Model to Master Cross-Level Agentic Actions via Reinforcement Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: He, Kaichen, Wang, Zihao, Li, Muyao, Liu, Anji, Liang, Yitao

