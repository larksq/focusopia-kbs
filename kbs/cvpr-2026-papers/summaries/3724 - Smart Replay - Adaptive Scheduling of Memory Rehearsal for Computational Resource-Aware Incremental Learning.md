---
doc_type: short
full_text: sources/3724 - Smart Replay - Adaptive Scheduling of Memory Rehearsal for Computational Resource-Aware Incremental Learning.md
---

# 3724. Smart Replay: Adaptive Scheduling of Memory Rehearsal for Computational Resource-Aware Incremental Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Smart Replay: Adaptive Scheduling of Memory Rehearsal for Computational Resource-Aware Incremental Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Smart_Replay_Adaptive_Scheduling_of_Memory_Rehearsal_for_Computational_Resource-Aware_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Smart_Replay_Adaptive_Scheduling_of_Memory_Rehearsal_for_Computational_Resource-Aware_CVPR_2026_paper.pdf

## Abstract-backed summary

Incremental learning (IL) arises from the need to continuously update models under limited data and
computational resources. Most existing IL studies focus on data-scarce settings. They often develop
complex methods that rely on heavy computation, while overlooking the computational resource
constraints common in real-world scenarios. This motivates us to formalize the problem of
Computational Resource-Aware Incremental Learning, which explicitly considers the computational
budget during model training. To tackle this problem, we propose Smart Replay, an efficient memory
rehearsal algorithm that adaptively allocates resources by scheduling the replay ratio across
mini-batches. We cast replay-ratio optimization into an optimal control formulation that jointly
minimizes new-task and memory losses. We further propose a heuristic Q-function to guide ratio
adjustments, adaptively balancing short-term efficiency and long-term stability. Finally, we develop
a practical algorithm that periodically updates the replay ratio during training. Experiments on
multiple benchmarks validate that Smart Replay consistently outperforms fixed-replay baselines,
achieving higher accuracy and lower forgetting under the same computational budget.

## Key concepts

- [[concepts/continual-learning|Continual Learning]]
- [[concepts/embodied-navigation|Embodied Navigation]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Source note

- [[sources/3724 - Smart Replay - Adaptive Scheduling of Memory Rehearsal for Computational Resource-Aware Incremental Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Jianting, Yu, Dianzhi, King, Irwin

