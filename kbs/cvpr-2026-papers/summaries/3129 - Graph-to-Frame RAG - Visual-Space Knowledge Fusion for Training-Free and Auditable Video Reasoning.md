---
doc_type: short
full_text: sources/3129 - Graph-to-Frame RAG - Visual-Space Knowledge Fusion for Training-Free and Auditable Video Reasoning.md
---

# 3129. Graph-to-Frame RAG: Visual-Space Knowledge Fusion for Training-Free and Auditable Video Reasoning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Graph-to-Frame RAG: Visual-Space Knowledge Fusion for Training-Free and Auditable Video Reasoning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_Graph-to-Frame_RAG_Visual-Space_Knowledge_Fusion_for_Training-Free_and_Auditable_Video_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_Graph-to-Frame_RAG_Visual-Space_Knowledge_Fusion_for_Training-Free_and_Auditable_Video_CVPR_2026_paper.pdf

## Abstract-backed summary

When video reasoning requires external knowledge, many systems with large multimodal models (LMMs)
adopt retrieval augmentation to supply the missing context. Appending textual or multi-clip
evidence, however, forces heterogeneous signals into a single attention space. We observe diluted
attention and higher cognitive load even on non-long videos. The bottleneck is not only what to
retrieve but how to represent and fuse external knowledge with the video backbone.We present
**Graph-to-Frame RAG (G2F-RAG)**, a training free and auditable paradigm that delivers knowledge in
the visual space. On the offline stage, an agent builds a problem-agnostic video knowledge graph
that integrates entities, events, spatial relations, and linked world knowledge. On the online
stage, a hierarchical multi-agent controller decides whether external knowledge is needed, retrieves
a minimal sufficient subgraph, and renders it as a single reasoning frame appended to the video.
LMMs then perform joint reasoning in a unified visual domain. This design reduces cognitive load and
leaves an explicit, inspectable evidence trail.G2F-RAG is plug-and-play across backbones and scales.
It yields consistent gains on diverse public benchmarks, with larger improvements in
knowledge-intensive settings. Ablations further confirm that knowledge representation and delivery
matter. G2F-RAG reframes retrieval as visual space knowledge fusion for robust and interpretable
video reasoning.

## Key concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-reasoning|Video Reasoning]]
- [[concepts/video-understanding|Video Understanding]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3129 - Graph-to-Frame RAG - Visual-Space Knowledge Fusion for Training-Free and Auditable Video Reasoning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Songyuan, Yu, Weijiang, Liu, Ziyu, Tang, Guijian, Yang, Wenjing, Tan, Huibin, Xiao, Nong

