---
doc_type: source
venue: CVPR 2026
paper_index: 716
---

# 0716. MimicTalker: A Multimodal Interactive and Memory-Enhanced Framework for Real-Time Dyadic 3D Head Generation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_MimicTalker_A_Multimodal_Interactive_and_Memory-Enhanced_Framework_for_Real-Time_Dyadic_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_MimicTalker_A_Multimodal_Interactive_and_Memory-Enhanced_Framework_for_Real-Time_Dyadic_CVPR_2026_paper.pdf
- Authors: Wang, Yinuo, Fan, Yanbo, Wang, Xuan, Zhou, Boyao, Guo, Yu, Shen, Yujun, Wang, Fei
- Local PDF: not downloaded

## Linked summary

- [[summaries/0716 - MimicTalker - A Multimodal Interactive and Memory-Enhanced Framework for Real-Time Dyadic 3D Head Generation]]

## Concepts

- [[concepts/embodied-navigation|Embodied Navigation]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Dyadic interactive head generation aims to synthesize realistic head motions that respond both
verbally and non-verbally to an interlocutor in real-time conversation. The existing works often
focus on offline scenarios, and struggle with a shallow understanding of the multimodal
conversational context while also lacking long-term coherence. To address these limitations, we
propose MimicTalker, a novel method for producing real-time, contextually-aware, and long-term
consistent interactive head motions. To this end, we propose a Multimodal Interactive Context
Extraction (MICE) module to capture both instantaneous and long-term multimodal interactive
information from the interlocutor. To enhance in-depth conversational understanding, we propose a
Semantic-enhanced Dynamic Interaction (SDI) module to integrate the intentions and topics of the
conversation, which are automatically extracted through an LLM-based analyzer. Further, we propose a
semantic-guided Motion Style Memory (MSM) mechanism, enabling the long-term motion consistency
throughout the conversation. We conduct experiments on both short conversational segments (25
seconds) and extended dialogues (6 minutes), and the comprehensive experiments demonstrate that our
method significantly outperforms existing approaches.

