---
doc_type: short
full_text: sources/0127 - Explore with Long-term Memory - A Benchmark and Multimodal LLM-based Reinforcement Learning Framework for Embodied Exploration.md
---

# 0127. Explore with Long-term Memory: A Benchmark and Multimodal LLM-based Reinforcement Learning Framework for Embodied Exploration

**Source type:** CVPR 2026 accepted paper
**Paper title:** Explore with Long-term Memory: A Benchmark and Multimodal LLM-based Reinforcement Learning Framework for Embodied Exploration
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Explore_with_Long-term_Memory_A_Benchmark_and_Multimodal_LLM-based_Reinforcement_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Explore_with_Long-term_Memory_A_Benchmark_and_Multimodal_LLM-based_Reinforcement_CVPR_2026_paper.pdf

## Abstract-backed summary

An ideal embodied agent should possess lifelong learning capabilities to handle long-horizon and
complex tasks, enabling continuous operation in general environments. This not only requires the
agent to accurately accomplish given tasks but also to leverage long-term episodic memory to
optimize decision-making. However, existing mainstream one-shot embodied tasks primarily focus on
task completion results, neglecting the crucial process of exploration and memory utilization. To
address this, we propose Long-term Memory Embodied Exploration (LMEE), which aims to unify the
agent's exploratory cognition and decision-making behaviors to promote lifelong learning. We further
construct a corresponding dataset and benchmark, LMEE-Bench, incorporating multi-goal navigation and
memory-based question answering to comprehensively evaluate both the process and outcome of embodied
exploration. To enhance the agent's memory recall and proactive exploration capabilities, we propose
MemoryExplorer, a novel method that fine-tunes a multimodal large language model through
reinforcement learning to encourage active memory querying. By incorporating a multi-task reward
function that includes action prediction, frontier selection, and question answering, our model
achieves proactive exploration. Extensive experiments against state-of-the-art embodied exploration
models demonstrate that our approach achieves significant advantages in long-horizon embodied tasks.
Our dataset and code will be released at https://wangsen99.github.io/papers/lmee/

## Key concepts

- [[concepts/continual-learning|Continual Learning]]
- [[concepts/embodied-navigation|Embodied Navigation]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]

## Source note

- [[sources/0127 - Explore with Long-term Memory - A Benchmark and Multimodal LLM-based Reinforcement Learning Framework for Embodied Exploration]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Sen, Liu, Bangwei, Gao, Zhenkun, Ma, Lizhuang, Wang, Xuhong, Xie, Yuan, Tan, Xin

