---
doc_type: short
full_text: sources/2021 - TGT - Text-Grounded Trajectories for Locally Controlled Video Generation.md
---

# 2021. TGT: Text-Grounded Trajectories for Locally Controlled Video Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** TGT: Text-Grounded Trajectories for Locally Controlled Video Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_TGT_Text-Grounded_Trajectories_for_Locally_Controlled_Video_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_TGT_Text-Grounded_Trajectories_for_Locally_Controlled_Video_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Text-to-video generation has advanced rapidly in visual fidelity, whereas standard methods still
have limited ability to control the subject composition of generated scenes. Prior work shows that
adding localized text control signals, such as bounding boxes or segmentation masks, can help.
However, these methods struggle in complex scenarios and degrade in multi-object settings, offering
limited precision and lacking a clear correspondence between individual trajectories and visual
entities as the number of controllable objects increases. We introduce Text-Grounded Trajectories
(TGT), a framework that conditions video generation on trajectories paired with localized text
descriptions. We propose Location-Aware Cross-Attention (LACA) to integrate these signals and adopt
a dual-CFG scheme to separately modulate local and global text guidance. In addition, we develop a
data processing pipeline that produces trajectories with localized descriptions of tracked entities,
and we annotate two million high quality video clips to train TGT. Together, these components enable
TGT to use point trajectories as intuitive motion handles, pairing each trajectory with text to
control both appearance and motion. Extensive experiments show that TGT achieves higher visual
quality, more accurate text alignment, and improved motion controllability compared with prior
approaches.

## Key concepts

- [[concepts/multi-object-tracking|Multi-Object Tracking]]
- [[concepts/text-to-video-generation|Text-to-Video Generation]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/2021 - TGT - Text-Grounded Trajectories for Locally Controlled Video Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Guofeng, Wang, Angtian, Fang, Jacob Zhiyuan, Jiang, Liming, Yang, Haotian, Liu, Bo, Yang, Yiding, Chen, Guang, Wen, Longyin, Yuille, Alan, Ma, Chongyang

