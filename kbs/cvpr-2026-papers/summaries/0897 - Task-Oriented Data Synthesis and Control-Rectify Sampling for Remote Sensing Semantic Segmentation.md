---
doc_type: short
full_text: sources/0897 - Task-Oriented Data Synthesis and Control-Rectify Sampling for Remote Sensing Semantic Segmentation.md
---

# 0897. Task-Oriented Data Synthesis and Control-Rectify Sampling for Remote Sensing Semantic Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Task-Oriented Data Synthesis and Control-Rectify Sampling for Remote Sensing Semantic Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_Task-Oriented_Data_Synthesis_and_Control-Rectify_Sampling_for_Remote_Sensing_Semantic_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_Task-Oriented_Data_Synthesis_and_Control-Rectify_Sampling_for_Remote_Sensing_Semantic_CVPR_2026_paper.pdf

## Abstract-backed summary

With the rapid progress of controllable generation, training data synthesis has become a promising
way to expand labeled datasets and alleviate manual annotation in remote sensing (RS). However, the
complexity of semantic mask control and the uncertainty of sampling quality often limit the utility
of synthetic data in downstream semantic segmentation tasks. To address these challenges, we propose
a task-oriented data synthesis framework (TODSynth), including a Multimodal Diffusion Transformer
(MM-DiT) with unified triple attention and a plug-and-play sampling strategy guided by task
feedback. Built upon the powerful DiT-based generative foundation model, we systematically evaluate
different control schemes, showing that a text-image-mask joint attention scheme combined with full
fine-tuning of the image and mask branches significantly enhances the effectiveness of RS semantic
segmentation data synthesis, particularly in few-shot and complex-scene scenarios. Furthermore, we
propose a control-rectify flow matching (CRFM) method, which dynamically adjusts sampling directions
guided by semantic loss during the early high-plasticity stage, mitigating the instability of
generated images and bridging the gap between synthetic data and downstream segmentation tasks.
Extensive experiments demonstrate that our approach consistently outperforms state-of-the-art
controllable generation methods, producing more stable and task-oriented synthetic data for RS
semantic segmentation.

## Key concepts

- [[concepts/earth-observation|Earth Observation]]
- [[concepts/multimodal-remote-sensing|Multimodal Remote Sensing]]
- [[concepts/remote-sensing|Remote Sensing]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]

## Source note

- [[sources/0897 - Task-Oriented Data Synthesis and Control-Rectify Sampling for Remote Sensing Semantic Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Yunkai, Zhang, Yudong, Zhang, Kunquan, Zhang, Jinxiao, Chen, Xinying, Fu, Haohuan, Dong, Runmin

