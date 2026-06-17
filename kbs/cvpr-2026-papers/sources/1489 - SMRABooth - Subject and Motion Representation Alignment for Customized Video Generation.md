---
doc_type: source
venue: CVPR 2026
paper_index: 1489
---

# 1489. SMRABooth: Subject and Motion Representation Alignment for Customized Video Generation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_SMRABooth_Subject_and_Motion_Representation_Alignment_for_Customized_Video_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_SMRABooth_Subject_and_Motion_Representation_Alignment_for_Customized_Video_Generation_CVPR_2026_paper.pdf
- Authors: Xu, Xuancheng, Li, Yaning, You, Sisi, Bao, Bing-Kun
- Local PDF: not downloaded

## Linked summary

- [[summaries/1489 - SMRABooth - Subject and Motion Representation Alignment for Customized Video Generation]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]
- [[concepts/text-to-video-generation|Text-to-Video Generation]]
- [[concepts/video-generation|Video Generation]]

## Abstract

Customized video generation aims to produce videos that faithfully preserve the subject's appearance
from reference images while maintaining temporally consistent motion from reference videos. Existing
methods struggle to ensure both subject appearance similarity and motion pattern consistency due to
the lack of object-level guidance for subject and motion. To address this, we propose SMRABooth,
which leverages the self-supervised encoder and optical flow encoder to provide object-level subject
appearance and motion representations. These representations are aligned with the model during the
LoRA fine-tuning process. Our approach is structured in three core stages: (1) We exploit subject
representations via a self-supervised encoder to guide subject alignment, enabling the model to
capture overall structure of subject and enhance high-level semantic consistency. (2) We utilize
motion representations from an optical flow encoder to capture structurally coherent and
object-level motion trajectories independent of appearance. (3) We propose a subject-motion
association decoupling strategy that applies sparse LoRAs injection across both locations and
timing, effectively reducing interference between subject and motion LoRAs. Extensive experiments
show that SMRABooth excels in subject and motion customization, maintaining consistent subject
appearance and motion patterns, proving its effectiveness in controllable text-to-video generation.

