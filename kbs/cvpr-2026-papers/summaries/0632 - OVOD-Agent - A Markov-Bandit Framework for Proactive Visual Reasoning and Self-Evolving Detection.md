---
doc_type: short
full_text: sources/0632 - OVOD-Agent - A Markov-Bandit Framework for Proactive Visual Reasoning and Self-Evolving Detection.md
---

# 0632. OVOD-Agent: A Markov-Bandit Framework for Proactive Visual Reasoning and Self-Evolving Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** OVOD-Agent: A Markov-Bandit Framework for Proactive Visual Reasoning and Self-Evolving Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_OVOD-Agent_A_Markov-Bandit_Framework_for_Proactive_Visual_Reasoning_and_Self-Evolving_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_OVOD-Agent_A_Markov-Bandit_Framework_for_Proactive_Visual_Reasoning_and_Self-Evolving_CVPR_2026_paper.pdf

## Abstract-backed summary

Open-Vocabulary Object Detection (OVOD) aims to enable detectors to generalize across categories by
leveraging semantic information. Although existing methods are pretrained on large vision-language
datasets, their inference is still limited to fixed category names, creating a gap between
multimodal training and unimodal inference. Previous work has shown that improving textual
representation can significantly enhance OVOD performance, indicating that the textual space is
still underexplored. To this end, we propose OVOD-Agent, which transforms passive category matching
into proactive visual reasoning and self-evolving detection. Inspired by the Chain-of-Thought (CoT)
paradigm, OVOD-Agent extends the textual optimization process into an interpretable Visual Chain of
Thought with explicit actions. OVOD's lightweight nature makes LLM-based management unsuitable;
instead, we model visual context transitions as a Weakly Markovian Decision Process (w-MDP) over
eight state spaces, which naturally represents the agent's state, memory, and interaction dynamics.
A Bandit module generates exploration signals under limited supervision, helping the agent focus on
uncertain regions and adapt its detection policy. We further integrate Markov transition matrices
with Bandit trajectories for self-supervised Reward Model (RM) optimization, forming a closed loop
from Bandit exploration to RM learning. Experiments on COCO and LVIS show that OVOD-Agent improves
existing OVOD baselines and outperforms prior methods on novel categories, demonstrating strong
generalization and scalability.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/object-detection|Object Detection]]
- [[concepts/open-vocabulary-detection|Open-Vocabulary Detection]]
- [[concepts/visual-reasoning|Visual Reasoning]]

## Source note

- [[sources/0632 - OVOD-Agent - A Markov-Bandit Framework for Proactive Visual Reasoning and Self-Evolving Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Chujie, Lu, Jianyu, Luo, Zhiyuan, Chen, Xi, He, Chu

