---
doc_type: source
venue: ICRA 2026
paper_index: 1196
---

# 1196. Using Non-Expert Data to Robustify Imitation Learning Via Offline Reinforcement Learning

## Provenance

- arXiv: http://arxiv.org/abs/2510.19495v2
- PDF: https://arxiv.org/pdf/2510.19495v2
- Authors: Kevin Huang, Rosario Scalise, Cleah Winston, Ayush Agrawal, Yunchu Zhang, Rohan Baijal, Markus Grotz, Byron Boots, Benjamin Burchfiel, Masha Itkina, Paarth Shah, Abhishek Gupta
- Local PDF: not downloaded

## Linked summary

- [[summaries/1196 - Using Non-Expert Data to Robustify Imitation Learning Via Offline Reinforcement Learning]]

## Concepts

- [[concepts/address-these|Address These]]
- [[concepts/address-these-challenges|Address These Challenges]]
- [[concepts/complex-tasks|Complex Tasks]]
- [[concepts/high-quality|High Quality]]

## Abstract

Imitation learning has proven effective for training robots to perform complex tasks from expert
human demonstrations. However, it remains limited by its reliance on high-quality, task-specific
data, restricting adaptability to the diverse range of real-world object configurations and
scenarios. In contrast, non-expert data -- such as play data, suboptimal demonstrations, partial
task completions, or rollouts from suboptimal policies -- can offer broader coverage and lower
collection costs. However, conventional imitation learning approaches fail to utilize this data
effectively. To address these challenges, we posit that with right design decisions, offline
reinforcement learning can be used as a tool to harness non-expert data to enhance the performance
of imitation learning policies. We show that while standard offline RL approaches can be ineffective
at actually leveraging non-expert data under the sparse data coverage settings typically encountered
in the real world, simple algorithmic modifications can allow for the utilization of this data,
without significant additional assumptions. Our approach shows that broadening the support of the
policy distribution can allow imitation algorithms augmented by offline RL to solve tasks robustly,
showing considerably enhanced recovery and generalization behavior. In manipulation tasks, these
innovations significantly increase the range of initial conditions where learned policies are
successful when non-expert data is incorporated. Moreover, we show that these methods are able to
leverage all collected data, including partial or suboptimal demonstrations, to bolster
task-directed policy performance. This underscores the importance of algorithmic techniques for
using non-expert data for robust policy learning in robotics. Website:
https://uwrobotlearning.github.io/RISE-offline/

