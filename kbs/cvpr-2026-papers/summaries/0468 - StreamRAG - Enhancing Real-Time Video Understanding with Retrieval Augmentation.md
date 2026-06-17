---
doc_type: short
full_text: sources/0468 - StreamRAG - Enhancing Real-Time Video Understanding with Retrieval Augmentation.md
---

# 0468. StreamRAG: Enhancing Real-Time Video Understanding with Retrieval Augmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** StreamRAG: Enhancing Real-Time Video Understanding with Retrieval Augmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xie_StreamRAG_Enhancing_Real-Time_Video_Understanding_with_Retrieval_Augmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xie_StreamRAG_Enhancing_Real-Time_Video_Understanding_with_Retrieval_Augmentation_CVPR_2026_paper.pdf

## Abstract-backed summary

The transition of Retrieval-Augmented Generation (RAG) from offline video analysis to online,
streaming scenarios presents a set of critical, unexplored challenges. These include the need for
on-the-fly semantic segmentation of continuous video, the inherent tension between low-latency
processing and high-quality knowledge extraction, and the demand for query-specific temporal
reasoning. We propose StreamRAG, a novel framework designed to overcome these hurdles. StreamRAG is
built upon three core technical pillars: (1) a Stream Event Segmentation (SES) module that performs
real-time boundary detection to chunk the stream into meaningful units; (2) a Token-Reusing
Accelerator that drastically cuts down captioning latency by leveraging computational overlap
between consecutive frames; and (3) a Dynamic Retrieval Gate that modulates the retrieval scope and
strategy based on the query's temporal sensitivity and contextual similarity. Empirical evaluation
confirms that StreamRAG establishes a new state-of-the-art, delivering superior accuracy with
minimal latency in streaming video comprehension.

## Key concepts

- [[concepts/multimodal-retrieval-augmented-generation|Multimodal Retrieval-Augmented Generation]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]
- [[concepts/streaming-video-understanding|Streaming Video Understanding]]
- [[concepts/video-understanding|Video Understanding]]

## Source note

- [[sources/0468 - StreamRAG - Enhancing Real-Time Video Understanding with Retrieval Augmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xie, Junlin, Zheng, Quanlong, Zhang, Ruifei, Wang, Kuo, Zhang, Yanhao, Luo, Jinguo, Lu, Haonan, Wan, Xiang, Li, Guanbin

