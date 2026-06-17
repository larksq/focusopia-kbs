---
doc_type: short
full_text: sources/0315 - Scalable Multi Agent Diffusion Policies for Coverage Control.md
---

# 0315. Scalable Multi Agent Diffusion Policies for Coverage Control

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Scalable Multi Agent Diffusion Policies for Coverage Control
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.17244v2
- PDF: https://arxiv.org/pdf/2509.17244v2

## Abstract-backed summary

We propose MADP, a novel diffusion-model-based approach for collaboration in decentralized robot
swarms. MADP leverages diffusion models to generate samples from complex and high-dimensional action
distributions that capture the interdependencies between agents' actions. Each robot conditions
policy sampling on a fused representation of its own observations and perceptual embeddings received
from peers. To evaluate this approach, we task a team of holonomic robots piloted by MADP to address
coverage control-a canonical multi agent navigation problem. The policy is trained via imitation
learning from a clairvoyant expert on the coverage control problem, with the diffusion process
parameterized by a spatial transformer architecture to enable decentralized inference. We evaluate
the system under varying numbers, locations, and variances of importance density functions,
capturing the robustness demands of real-world coverage tasks. Experiments demonstrate that our
model inherits valuable properties from diffusion models, generalizing across agent densities and
environments, and consistently outperforming state-of-the-art baselines.

## Key concepts

- [[concepts/control-barrier-functions|Control Barrier Functions]]
- [[concepts/diffusion-policy|Diffusion Policy]]
- [[concepts/multi-agent|Multi Agent]]
- [[concepts/multi-robot|Multi Robot]]

## Source note

- [[sources/0315 - Scalable Multi Agent Diffusion Policies for Coverage Control]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Frederic Vatnsdal, Romina Garcia Camargo, Saurav Agarwal, Alejandro Ribeiro

