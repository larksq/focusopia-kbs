---
doc_type: source
venue: CVPR 2026
paper_index: 162
---

# 0162. Hierarchical Long Video Understanding with Audiovisual Entity Cohesion and Agentic Search

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yin_Hierarchical_Long_Video_Understanding_with_Audiovisual_Entity_Cohesion_and_Agentic_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yin_Hierarchical_Long_Video_Understanding_with_Audiovisual_Entity_Cohesion_and_Agentic_CVPR_2026_paper.pdf
- Authors: Yin, Xinlei, Peng, Xiulian, Li, Xiao, Xiong, Zhiwei, Lu, Yan
- Local PDF: not downloaded

## Linked summary

- [[summaries/0162 - Hierarchical Long Video Understanding with Audiovisual Entity Cohesion and Agentic Search]]

## Concepts

- [[concepts/agentic-search|Agentic Search]]
- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/video-understanding|Video Understanding]]
- [[concepts/video-language-understanding|Video-Language Understanding]]

## Abstract

Long video understanding presents significant challenges for vision-language models due to extremely
long context windows. Existing solutions relying on naive chunking strategies with
retrieval-augmented generation, typically suffer from information fragmentation and a loss of global
coherence. We present HAVEN, a unified framework for long-video understanding that enables coherent
and comprehensive reasoning by integrating audiovisual entity cohesion and hierarchical video
indexing with agentic search. First, we preserve semantic consistency by integrating entity-level
representations across visual and auditory streams, while organizing content into a structured
hierarchy spanning global summary, scene, segment, and entity levels. Then we employ an agentic
search mechanism to enable dynamic retrieval and reasoning across these layers, facilitating
coherent narrative reconstruction and fine-grained entity tracking. Extensive experiments
demonstrate that our method achieves good temporal coherence, entity consistency, and retrieval
efficiency, establishing a new state-of-the-art with an overall accuracy of 84.1% on LVBench.
Notably, it achieves outstanding performance in the challenging reasoning category, reaching 80.1%.
These results highlight the effectiveness of structured, multimodal reasoning for comprehensive and
context-consistent understanding of long-form videos.

