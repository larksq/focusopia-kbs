---
doc_type: short
full_text: sources/0173 - Depth-Constrained ASV Navigation with Deep RL and Limited Sensing.md
---

# 0173. Depth-Constrained ASV Navigation with Deep RL and Limited Sensing

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Depth-Constrained ASV Navigation with Deep RL and Limited Sensing
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2504.18253v3
- PDF: https://arxiv.org/pdf/2504.18253v3

## Abstract-backed summary

Autonomous Surface Vehicles (ASVs) play a crucial role in maritime operations, yet their navigation
in shallow-water environments remains challenging due to dynamic disturbances and depth constraints.
Traditional navigation strategies struggle with limited sensor information, making safe and
efficient operation difficult. In this paper, we propose a reinforcement learning (RL) framework for
ASV navigation under depth constraints, where the vehicle must reach a target while avoiding unsafe
areas with only a single depth measurement per timestep from a downward-facing Single Beam
Echosounder (SBES). To enhance environmental awareness, we integrate Gaussian Process (GP)
regression into the RL framework, enabling the agent to progressively estimate a bathymetric depth
map from sparse sonar readings. This approach improves decision-making by providing a richer
representation of the environment. Furthermore, we demonstrate effective sim-to-real transfer,
ensuring that trained policies generalize well to real-world aquatic conditions. Experimental
results validate our method's capability to improve ASV navigation performance while maintaining
safety in challenging shallow-water environments.

## Key concepts

- [[concepts/autonomous-navigation|Autonomous Navigation]]
- [[concepts/constrained-environments|Constrained Environments]]
- [[concepts/deep-reinforcement|Deep Reinforcement]]
- [[concepts/remains-limited|Remains Limited]]

## Source note

- [[sources/0173 - Depth-Constrained ASV Navigation with Deep RL and Limited Sensing]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Amirhossein Zhalehmehrabi, Daniele Meli, Francesco Dal Santo, Francesco Trotti, Alessandro Farinelli

