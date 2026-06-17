---
doc_type: short
full_text: sources/3802 - OASIS - On-Demand Hierarchical Event Memory for Streaming Video Reasoning.md
---

# 3802. OASIS: On-Demand Hierarchical Event Memory for Streaming Video Reasoning

**Source type:** CVPR 2026 accepted paper
**Paper title:** OASIS: On-Demand Hierarchical Event Memory for Streaming Video Reasoning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liang_OASIS_On-Demand_Hierarchical_Event_Memory_for_Streaming_Video_Reasoning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liang_OASIS_On-Demand_Hierarchical_Event_Memory_for_Streaming_Video_Reasoning_CVPR_2026_paper.pdf

## Abstract-backed summary

Streaming video reasoning requires models to operate in a setting where history grows without bound
while meaningful evidence remains scarce. In such a landscape, relevant signal is like an oasis --
small, critical, and easily lost in a desert of redundancy. Enlarging memory only widens the desert;
aggressive compression dries up the oasis. The real difficulty lies in discovering where to look,
not how much to remember. We therefore introduce OASIS, a novel framework for streaming video
reasoning that tackles this challenge through structured, on-demand retrieval. It organizes
streaming history into hierarchical events and performs reasoning as controlled refinement --
short-context inference first, followed by semantically grounded retrieval only when uncertainty
arises. As the retrieval is driven by high-level intent rather than embedding similarity, the
retrieved memory is substantially more accurate and less noisy. Additionally, the mechanism is
plug-and-play, training-free, and readily attaches to different streaming MLLM backbones.
Experiments across multiple benchmarks and backbones show that OASIS achieves strong gains in
long-horizon accuracy and compositional reasoning with bounded token cost and low request delay.

## Key concepts

- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/streaming-video-understanding|Streaming Video Understanding]]
- [[concepts/video-reasoning|Video Reasoning]]
- [[concepts/video-understanding|Video Understanding]]

## Source note

- [[sources/3802 - OASIS - On-Demand Hierarchical Event Memory for Streaming Video Reasoning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liang, Zhijia, Li, Jiaming, Chen, Weikai, Zhang, Yanhao, Lu, Haonan, Li, Guanbin

