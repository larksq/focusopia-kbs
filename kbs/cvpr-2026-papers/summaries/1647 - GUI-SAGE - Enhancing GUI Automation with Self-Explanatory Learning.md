---
doc_type: short
full_text: sources/1647 - GUI-SAGE - Enhancing GUI Automation with Self-Explanatory Learning.md
---

# 1647. GUI-SAGE: Enhancing GUI Automation with Self-Explanatory Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** GUI-SAGE: Enhancing GUI Automation with Self-Explanatory Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tang_GUI-SAGE_Enhancing_GUI_Automation_with_Self-Explanatory_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tang_GUI-SAGE_Enhancing_GUI_Automation_with_Self-Explanatory_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

Reinforcement learning with verifiable rewards (RLVR) has shown promise for GUI automation, enabling
agents to learn from binary task completion signals. However, when task difficulty exceeds model
capacity, on-policy exploration fails to discover correct actions, creating zero-advantage traps
that eliminate learning signals. While incorporating off-policy expert demonstrations seems
intuitive, it causes persistent high-entropy states due to distribution mismatch, disrupting
effective learning. We propose GUI-SAGE, a self-explanation framework that generates in-distribution
reasoning trajectories for GUI automation. By conditioning on ground-truth actions, our method
produces in-distribution guidance that avoids the confusion caused by out-of-distribution expert
demonstrations. We further introduce Entropy-Modulated Credit Assignment, which recalibrates
learning weights by jointly considering prediction confidence and reward signals, enabling amplified
updates for confident correct actions and attenuated updates for uncertain explorations. Extensive
experiments on AndroidControl and GUI-Odyssey demonstrate that GUI-SAGE-3B achieves competitive
performance with 81.1% success rate, substantially outperforming existing methods. Our analysis
validates that self-explanations maintain stable learning dynamics while expert demonstrations cause
entropy collapse, and that entropy modulation provides the largest improvements on in-distribution
samples.

## Key concepts

- [[concepts/computer-using-agents|Computer-Using Agents]]
- [[concepts/offline-multi-agent-reinforcement-learning|Offline Multi-Agent Reinforcement Learning]]

## Source note

- [[sources/1647 - GUI-SAGE - Enhancing GUI Automation with Self-Explanatory Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tang, Fei, Gu, Zhangxuan, Lu, Zhengxi, Zhang, Shangzhan, Zeng, Zhengwen, Shen, Shuheng, Meng, Changhua, Yan, Yuchen, Zhang, Wenqi, Shen, Yongliang, Lu, Weiming, Zhuang, Yueting

