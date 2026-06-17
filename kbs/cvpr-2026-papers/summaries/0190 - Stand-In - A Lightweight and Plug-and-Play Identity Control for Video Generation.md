---
doc_type: short
full_text: sources/0190 - Stand-In - A Lightweight and Plug-and-Play Identity Control for Video Generation.md
---

# 0190. Stand-In: A Lightweight and Plug-and-Play Identity Control for Video Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Stand-In: A Lightweight and Plug-and-Play Identity Control for Video Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xue_Stand-In_A_Lightweight_and_Plug-and-Play_Identity_Control_for_Video_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xue_Stand-In_A_Lightweight_and_Plug-and-Play_Identity_Control_for_Video_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Generating high-fidelity human videos that match user-specified identities is important yet
challenging in the field of generative AI.Existing methods often rely on an excessive number of
training parameters and lack compatibility with other AIGC tools.In this paper, we propose Stand-In,
a lightweight and plug-and-play framework for identity preservation in video
generation.Specifically, we introduce a conditional image branch into the pre-trained video
generation model.Identity control is achieved through restricted self-attentions with conditional
position mapping.Thanks to these designs, which greatly preserve the pretrained prior of the video
generation model, our approach is able to outperform other full-parameter training methods in video
quality and identity preservation, even with just 1% additional parameters and only 2000 training
pairs.Moreover, our framework can be seamlessly integrated for other tasks, such as subject-driven
video generation, pose-referenced video generation, stylization, and face swapping.Code and dataset
will be available to the community.

## Key concepts

- [[concepts/personalized-image-generation|Personalized Image Generation]]
- [[concepts/subject-driven-generation|Subject-Driven Generation]]
- [[concepts/subject-driven-image-generation|Subject-Driven Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/0190 - Stand-In - A Lightweight and Plug-and-Play Identity Control for Video Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xue, Bowen, Duan, Zheng-Peng, Yan, Qixin, Wang, Wenjing, Liu, Hao, Guo, Chun-Le, Li, Chongyi, Li, Chen, Lyu, Jing

