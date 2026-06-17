---
doc_type: short
full_text: sources/2583 - Scaling Agentic Reinforcement Learning for Tool-Integrated Reasoning in VLMs.md
---

# 2583. Scaling Agentic Reinforcement Learning for Tool-Integrated Reasoning in VLMs

**Source type:** CVPR 2026 accepted paper
**Paper title:** Scaling Agentic Reinforcement Learning for Tool-Integrated Reasoning in VLMs
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lu_Scaling_Agentic_Reinforcement_Learning_for_Tool-Integrated_Reasoning_in_VLMs_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lu_Scaling_Agentic_Reinforcement_Learning_for_Tool-Integrated_Reasoning_in_VLMs_CVPR_2026_paper.pdf

## Abstract-backed summary

While recent vision-language models (VLMs) demonstrate strong image understanding, their ability to
"think with images," i.e., to reason through multi-step visual interactions, remains limited. We
introduce VISTA-Gym, a scalable training environment for incentivizing tool-integrated visual
reasoning capabilities in VLMs. VISTA-Gym unifies diverse real-world multimodal reasoning tasks (7
tasks from 13 datasets in total) with a standardized interface for visual tools (e.g., grounding,
parsing), executable interaction loops, verifiable feedback signals, and efficient trajectory
logging, enabling visual agentic reinforcement learning at scale. While recent VLMs exhibit strong
text-only reasoning, both proprietary and open-source models still struggle with tool selection,
invocation, and coordination. With VISTA-Gym, we train VISTA-R1 to interleave tool-use with agentic
reasoning via multi-turn trajectory sampling and end-to-end reinforcement learning. Extensive
experiments across 11 public reasoning-intensive VQA benchmarks show that VISTA-R1-8B outperforms
state-of-the-art baselines with similar sizes by 9.51%-18.72%, demonstrating VISTA-Gym as an
effective training ground to unlock the tool-integrated reasoning capabilities for VLMs.

## Key concepts

- [[concepts/multi-agent-reasoning|Multi-Agent Reasoning]]
- [[concepts/multimodal-reasoning|Multimodal Reasoning]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-reasoning|Visual Reasoning]]

## Source note

- [[sources/2583 - Scaling Agentic Reinforcement Learning for Tool-Integrated Reasoning in VLMs]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lu, Meng, Xu, Ran, Fang, Yi, Zhang, Wenxuan, Yu, Yue, Srivastava, Gaurav, Zhuang, Yuchen, Elhoseiny, Mohamed, Fleming, Charles, Yang, Carl, Tu, Zhengzhong, Xie, Yang, Xiao, Guanghua, Jin, Di, Shi, Wenqi, Wang, Xuan

