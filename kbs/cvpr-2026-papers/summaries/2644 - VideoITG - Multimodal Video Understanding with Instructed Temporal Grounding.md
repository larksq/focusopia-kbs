---
doc_type: short
full_text: sources/2644 - VideoITG - Multimodal Video Understanding with Instructed Temporal Grounding.md
---

# 2644. VideoITG: Multimodal Video Understanding with Instructed Temporal Grounding

**Source type:** CVPR 2026 accepted paper
**Paper title:** VideoITG: Multimodal Video Understanding with Instructed Temporal Grounding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_VideoITG_Multimodal_Video_Understanding_with_Instructed_Temporal_Grounding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_VideoITG_Multimodal_Video_Understanding_with_Instructed_Temporal_Grounding_CVPR_2026_paper.pdf

## Abstract-backed summary

While Video Large Language Models (Video-LLMs) have shown significant potential in multimodal
understanding and reasoning tasks, how to efficiently select the most informative frames from videos
remains a critical challenge. Existing methods attempt to optimize frame sampling by reducing
inter-frame redundancy or employing unsupervised event localization. However, these approaches often
fall short in handling complex instruction-following tasks and scenarios that demand precise
temporal modeling, resulting in limited performance in both semantic alignment and temporal
reasoning. To address the above challenges, we introduce Instructed Temporal Grounding for Videos
(VideoITG), a framework aiming to adaptively customize frame sampling strategies based on user
instructions. Specifically, we design the VidThinker pipeline, which automates annotation by
generating instruction-conditioned captions, retrieving relevant video segments, and selecting key
frames to enable efficient supervision. Using VidThinker, we build the VideoITG-40K dataset with 40K
videos and 500K temporal grounding annotations. Our plug-and-play VideoITG model leverages
Video-LLMs' visual-language alignment and reasoning for discriminative frame selection. VideoITG
consistently boosts the performance on multiple multimodal video understanding benchmarks,
demonstrating its effectiveness and potential.

## Key concepts

- [[concepts/video-temporal-grounding|Video Temporal Grounding]]
- [[concepts/video-understanding|Video Understanding]]
- [[concepts/video-language-understanding|Video-Language Understanding]]
- [[concepts/visual-grounding|Visual Grounding]]

## Source note

- [[sources/2644 - VideoITG - Multimodal Video Understanding with Instructed Temporal Grounding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Shihao, Chen, Guo, Huang, De-An, Li, Zhiqi, Li, Minghan, Liu, Guilin, Kautz, Jan, Alvarez, Jose M., Zhang, Lei, Yu, Zhiding

