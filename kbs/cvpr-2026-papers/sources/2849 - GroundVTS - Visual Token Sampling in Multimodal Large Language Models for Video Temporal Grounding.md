---
doc_type: source
venue: CVPR 2026
paper_index: 2849
---

# 2849. GroundVTS: Visual Token Sampling in Multimodal Large Language Models for Video Temporal Grounding

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Fan_GroundVTS_Visual_Token_Sampling_in_Multimodal_Large_Language_Models_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Fan_GroundVTS_Visual_Token_Sampling_in_Multimodal_Large_Language_Models_for_CVPR_2026_paper.pdf
- Authors: Fan, Rong, Xiao, Kaiyan, Zhu, Minghao, Wang, Liuyi, Dai, Kai, Yang, Zhao
- Local PDF: not downloaded

## Linked summary

- [[summaries/2849 - GroundVTS - Visual Token Sampling in Multimodal Large Language Models for Video Temporal Grounding]]

## Concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-temporal-grounding|Video Temporal Grounding]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-grounding|Visual Grounding]]

## Abstract

Video temporal grounding (VTG) is a critical task in video understanding and a key capability for
extending video large language models (Vid-LLMs) to broader applications. However, existing Vid-LLMs
rely on uniform frame sampling to extract video information, resulting in a sparse distribution of
key frames and the loss of crucial temporal cues. To address this limitation, we propose Grounded
Visual Token Sampling (GroundVTS), a Vid-LLM architecture that focuses on the most informative
temporal segments. GroundVTS employs a fine-grained, query-guided mechanism to filter visual tokens
before feeding them into the LLM, thereby preserving essential spatio-temporal information and
maintaining temporal coherence. Futhermore, we introduce a progressive optimization strategy that
enables the LLM to effectively adapt to the non-uniform distribution of visual features, enhancing
its ability to model temporal dependencies and achieve precise video localization. We
comprehensively evaluate GroundVTS on three standard VTG benchmarks, where it outperforms existing
methods, achieving a 7.7-point improvement in mIoU for moment retrieval and 12.0-point improvement
in mAP for highlight detection. Code is available at the \href
https://github.com/Florence365/GroundVTS GroundVTS code repository .

