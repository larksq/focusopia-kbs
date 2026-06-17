---
doc_type: short
full_text: sources/1331 - CGL - Advancing Continual GUI Learning via Reinforcement Fine-Tuning.md
---

# 1331. CGL: Advancing Continual GUI Learning via Reinforcement Fine-Tuning

**Source type:** CVPR 2026 accepted paper
**Paper title:** CGL: Advancing Continual GUI Learning via Reinforcement Fine-Tuning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yao_CGL_Advancing_Continual_GUI_Learning_via_Reinforcement_Fine-Tuning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yao_CGL_Advancing_Continual_GUI_Learning_via_Reinforcement_Fine-Tuning_CVPR_2026_paper.pdf

## Abstract-backed summary

Graphical User Interface (GUI) Agents, benefiting from recent advances in multimodal large language
models (MLLM), have achieved significant development. However, due to the frequent updates of GUI
applications, adapting to new tasks without forgetting old tasks in GUI continual learning remains
an open problem. In this work, we reveal that while Supervised Fine-Tuning (SFT) facilitates fast
adaptation, it often triggers knowledge overwriting, whereas Reinforcement Learning (RL)
demonstrates an inherent resilience that shields prior interaction logic from erasure. Based on this
insight, we propose a Continual GUI Learning (CGL) framework that dynamically balances adaptation
efficiency and skill retention by enhancing the synergy between SFT and RL. Specifically, we
introduce an SFT proportion adjustment mechanism guided by policy entropy to dynamically control the
weight allocation between the SFT and RL training phases. To resolve explicit gradient interference,
we further develop a specialized gradient surgery strategy. By projecting exploratory SFT gradients
onto GRPO-based anchor gradients, our method explicitly clips the components of SFT gradients that
conflict with GRPO. On top of that, we establish an AndroidControl-CL benchmark, which divides GUI
applications into distinct task groups to effectively simulate and evaluate the performance of
continual GUI learning. Experimental results demonstrate the effectiveness of our proposed CGL
framework across continual learning scenarios. The benchmark, code, and model will be made publicly
available.

## Key concepts

- [[concepts/computer-using-agents|Computer-Using Agents]]
- [[concepts/continual-learning|Continual Learning]]
- [[concepts/gui-agents|GUI Agents]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]

## Source note

- [[sources/1331 - CGL - Advancing Continual GUI Learning via Reinforcement Fine-Tuning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yao, Zhenquan, Huang, Zitong, Zeng, Yihan, Han, Jianhua, Xu, Hang, Feng, Chun-Mei, Ma, Jianwei, Zuo, Wangmeng

