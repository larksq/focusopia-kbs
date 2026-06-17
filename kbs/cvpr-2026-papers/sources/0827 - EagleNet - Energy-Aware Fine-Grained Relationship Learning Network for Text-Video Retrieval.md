---
doc_type: source
venue: CVPR 2026
paper_index: 827
---

# 0827. EagleNet: Energy-Aware Fine-Grained Relationship Learning Network for Text-Video Retrieval

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_EagleNet_Energy-Aware_Fine-Grained_Relationship_Learning_Network_for_Text-Video_Retrieval_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_EagleNet_Energy-Aware_Fine-Grained_Relationship_Learning_Network_for_Text-Video_Retrieval_CVPR_2026_paper.pdf
- Authors: Chen, Yuhan, Dai, Pengwen, Wang, Chuan, Wu, Dayan, Cao, Xiaochun
- Local PDF: not downloaded

## Linked summary

- [[summaries/0827 - EagleNet - Energy-Aware Fine-Grained Relationship Learning Network for Text-Video Retrieval]]

## Concepts

- [[concepts/cross-modal-retrieval|Cross-Modal Retrieval]]
- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/video-text-retrieval|Video-Text Retrieval]]

## Abstract

Text-video retrieval tasks have seen significant improvements due to the recent development of
large-scale vision-language pre-trained models. Traditional methods primarily focus on video
representations or cross-modal alignment, while recent works shift toward enriching text
expressiveness to better match the rich semantics in videos. However, these methods use only
interactions between text and frames/video, and ignore rich interactions among the internal frames
within a video, so the final expanded text cannot capture frame contextual information, leading to
disparities between text and video. In response, we introduce Energy-Aware Fine-Grained Relationship
Learning Network (EagleNet) to generate accurate and context-aware enriched text embeddings.
Specifically, the proposed Fine-Grained Relationship Learning mechanism (FRL) first constructs a
text-frame graph by the generated text candidates and frames, then learns relationships among texts
and frames, which are finally used to aggregate text candidates into an enriched text embedding that
incorporates frame contextual information. To further improve fine-grained relationship learning in
FRL, we design Energy-Aware Matching (EAM) to model the energy of text-frame interactions and thus
accurately capture the distribution of real text-video pairs. Moreover, for more effective
cross-modal alignment and stable training, we replace the conventional softmax-based contrastive
loss with the sigmoid loss. Extensive experiments have demonstrated the superiority of EagleNet
across MSRVTT, DiDeMo, MSVD, and VATEX.

