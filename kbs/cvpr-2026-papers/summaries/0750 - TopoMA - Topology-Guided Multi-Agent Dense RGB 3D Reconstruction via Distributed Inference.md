---
doc_type: short
full_text: sources/0750 - TopoMA - Topology-Guided Multi-Agent Dense RGB 3D Reconstruction via Distributed Inference.md
---

# 0750. TopoMA: Topology-Guided Multi-Agent Dense RGB 3D Reconstruction via Distributed Inference

**Source type:** CVPR 2026 accepted paper
**Paper title:** TopoMA: Topology-Guided Multi-Agent Dense RGB 3D Reconstruction via Distributed Inference
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_TopoMA_Topology-Guided_Multi-Agent_Dense_RGB_3D_Reconstruction_via_Distributed_Inference_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_TopoMA_Topology-Guided_Multi-Agent_Dense_RGB_3D_Reconstruction_via_Distributed_Inference_CVPR_2026_paper.pdf

## Abstract-backed summary

Multi-agent 3D reconstruction, as a key technology for large-scale VR/AR, robot swarms, and digital
twins, has attracted growing attention. Recent end-to-end 3D reconstruction methods achieve strong
performance in single-agent scenarios, but they are difficult to directly extend to multi-agent
collaborative settings, where they often suffer from unstable tracking, excessive memory
consumption, and frequent loop-closure failures, thus failing to meet real-time and large-scale
deployment requirements. To address these issues, we propose TOPOMA, a real-time end-to-end 3D
reconstruction framework tailored for multi-agent collaboration. TOPOMA explicitly models the
spatial topological structure of the scene and tightly couples it with end-to-end representation
learning, thereby jointly solving core challenges such as inter-agent spatial alignment and submap
fusion. Concretely, we introduce topology skeleton modeling and optimization, decentralized loop
closure, and topology-guided residual transport, and build upon them a fully distributed inference
architecture in which each agent can independently store, reconstruct, and incrementally optimize
its map while collaborating through lightweight topological information. Extensive experiments
demonstrate that, compared with existing methods, TOPOMA achieves consistently higher trajectory
accuracy, reconstruction quality, robustness, and topological consistency, showing superior
adaptability and scalability.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/multi-agent-reasoning|Multi-Agent Reasoning]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]
- [[concepts/offline-multi-agent-reinforcement-learning|Offline Multi-Agent Reinforcement Learning]]

## Source note

- [[sources/0750 - TopoMA - Topology-Guided Multi-Agent Dense RGB 3D Reconstruction via Distributed Inference]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Xuanxuan, Shi, ShuHui, Zhang, Tianxiang, Guo, Zhetao, Zixuan, Huang, Li, You

