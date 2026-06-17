---
doc_type: short
full_text: sources/0621 - Bridging Human Evaluation to Infrared and Visible Image Fusion.md
---

# 0621. Bridging Human Evaluation to Infrared and Visible Image Fusion

**Source type:** CVPR 2026 accepted paper
**Paper title:** Bridging Human Evaluation to Infrared and Visible Image Fusion
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_Bridging_Human_Evaluation_to_Infrared_and_Visible_Image_Fusion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_Bridging_Human_Evaluation_to_Infrared_and_Visible_Image_Fusion_CVPR_2026_paper.pdf

## Abstract-backed summary

Infrared and visible image fusion (IVIF) integrates complementary modalities to enhance scene
perception. Current methods predominantly focus on optimizing handcrafted losses and objective
metrics, often resulting in fusion outcomes that do not align with human visual preferences. This
challenge is further exacerbated by the ill-posed nature of IVIF, which severely limits its
effectiveness in human perceptual environments such as security surveillance and driver assistance
systems. To address these limitations, we propose a feedback reinforcement framework that bridges
human evaluation to infrared and visible image fusion. To address the lack of human-centric
evaluation metrics and data, we introduce the first large-scale human feedback dataset for IVIF,
containing multidimensional subjective scores and artifact annotations, and enriched by a fine-tuned
large language model with expert review. Based on this dataset, we design a domain-specific reward
function and train a reward model to quantify perceptual quality. Guided by this reward, we
fine-tune the fusion network through Group Relative Policy Optimization, achieving state-of-the-art
performance that better aligns fused images with human aesthetics. Code is available at
https://github.com/ALKA-Wind/EVAFusion.

## Key concepts

- [[concepts/image-fusion|Image Fusion]]
- [[concepts/image-quality-assessment|Image Quality Assessment]]
- [[concepts/infrared-visible-image-fusion|Infrared-Visible Image Fusion]]
- [[concepts/thermal-imaging|Thermal Imaging]]

## Source note

- [[sources/0621 - Bridging Human Evaluation to Infrared and Visible Image Fusion]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Jinyuan, Li, Xingyuan, Mei, Qingyun, Xu, Haoyuan, Jiang, Zhiying, Ma, Long, Liu, Risheng, Fan, Xin

