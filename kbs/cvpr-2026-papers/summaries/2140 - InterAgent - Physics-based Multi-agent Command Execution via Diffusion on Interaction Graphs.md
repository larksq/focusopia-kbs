---
doc_type: short
full_text: sources/2140 - InterAgent - Physics-based Multi-agent Command Execution via Diffusion on Interaction Graphs.md
---

# 2140. InterAgent: Physics-based Multi-agent Command Execution via Diffusion on Interaction Graphs

**Source type:** CVPR 2026 accepted paper
**Paper title:** InterAgent: Physics-based Multi-agent Command Execution via Diffusion on Interaction Graphs
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_InterAgent_Physics-based_Multi-agent_Command_Execution_via_Diffusion_on_Interaction_Graphs_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_InterAgent_Physics-based_Multi-agent_Command_Execution_via_Diffusion_on_Interaction_Graphs_CVPR_2026_paper.pdf

## Abstract-backed summary

Humanoid agents are expected to emulate the complex coordination inherent in human social behaviors.
However, existing methods are largely confined to single-agent scenarios, overlooking the physically
plausible interplay essential for multi-agent interactions. To bridge this gap, we propose
InterAgent, the first end-to-end framework for text-driven physics-based multi-agent humanoid
control. At its core, we introduce an autoregressive diffusion transformer equipped with
multi-stream blocks, which decouples proprioception, exteroception, and action to mitigate
cross-modal interference while enabling synergistic coordination. We further propose a novel
interaction graph exteroception representation that explicitly captures fine-grained joint-to-joint
spatial dependencies to facilitate network learning. Additionally, within it we devise a sparse
edge-based attention mechanism that dynamically prunes redundant connections and emphasizes critical
inter-agent spatial relations, thereby enhancing the robustness of interaction modeling. Extensive
experiments demonstrate that InterAgent consistently outperforms multiple strong baselines,
achieving state-of-the-art performance. It enables producing coherent, physically plausible, and
semantically faithful multi-agent behaviors from only text prompts. Project page: \tt \small \href
https://binlee26.github.io/InterAgent-Page https://binlee26.github.io/InterAgent-Page .

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/offline-multi-agent-reinforcement-learning|Offline Multi-Agent Reinforcement Learning]]

## Source note

- [[sources/2140 - InterAgent - Physics-based Multi-agent Command Execution via Diffusion on Interaction Graphs]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Bin, Zhang, Ruichi, Liang, Han, Zhang, Jingyan, Zhang, Juze, Chen, Xin, Xu, Lan, Yu, Jingyi, Wang, Jingya

