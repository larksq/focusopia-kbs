---
doc_type: short
full_text: sources/3900 - Beyond Rule-Based Agents - Active Markov Games for Realistic Multi-Agent Interaction in Autonomous Driving.md
---

# 3900. Beyond Rule-Based Agents: Active Markov Games for Realistic Multi-Agent Interaction in Autonomous Driving

**Source type:** CVPR 2026 accepted paper
**Paper title:** Beyond Rule-Based Agents: Active Markov Games for Realistic Multi-Agent Interaction in Autonomous Driving
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Gui_Beyond_Rule-Based_Agents_Active_Markov_Games_for_Realistic_Multi-Agent_Interaction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Gui_Beyond_Rule-Based_Agents_Active_Markov_Games_for_Realistic_Multi-Agent_Interaction_CVPR_2026_paper.pdf

## Abstract-backed summary

Current research in autonomous driving heavily relies on large-scale driving datasets for model
fitting or trial-and-error learning strategies in simulation environments. However, these approaches
suffer from limited behavioral diversity and fail to cover complex edge-case interactions. To
address these limitations, we model the driving environment as an Active Markov Game (AMG) and
introduce a multi-agent co-evolutionary training framework for more realistic interactive learning.
The AMG formulation extends traditional Markov games by explicitly making state transitions and
rewards dependent on the evolving strategies of the agents, thus capturing the interactive dynamics
and strategic coupling between the ego vehicle and surrounding agents. Building on this, our
multi-agent co-evolutionary training mechanism jointly optimizes the ego vehicle's policy and a
diverse pool of opponent strategies, allowing all agents to adapt to each other's behaviors during
training. This game-theoretic approach produces a robust ego agent capable of handling diverse,
non-stationary driving strategies, overcoming the "non-responsive opponent" limitation found in
prior methods. In CARLA simulations of unsignalized intersections and long-tail scenarios, our
method performs exceptionally well, achieving near-perfect success rates (98%), and significantly
outperforming state-of-the-art baselines such as PPO, DDPG, and IPPO in terms of generalization,
safety margins, and control smoothness. These results demonstrate that our approach substantially
enhances the robustness, safety, and strategic adaptability of autonomous driving in complex
multi-agent environments.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/offline-multi-agent-reinforcement-learning|Offline Multi-Agent Reinforcement Learning]]

## Source note

- [[sources/3900 - Beyond Rule-Based Agents - Active Markov Games for Realistic Multi-Agent Interaction in Autonomous Driving]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Gui, Yuan, Luo, Hongchen, Wang, Jiao, Qu, Liqi

