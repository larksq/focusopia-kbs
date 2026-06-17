---
doc_type: short
full_text: sources/1690 - UDAPose - Unsupervised Domain Adaptation for Low-Light Human Pose Estimation.md
---

# 1690. UDAPose: Unsupervised Domain Adaptation for Low-Light Human Pose Estimation

**Source type:** CVPR 2026 accepted paper
**Paper title:** UDAPose: Unsupervised Domain Adaptation for Low-Light Human Pose Estimation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_UDAPose_Unsupervised_Domain_Adaptation_for_Low-Light_Human_Pose_Estimation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_UDAPose_Unsupervised_Domain_Adaptation_for_Low-Light_Human_Pose_Estimation_CVPR_2026_paper.pdf

## Abstract-backed summary

Low-visibility scenarios, such as low-light conditions, pose significant challenges to human pose
estimation due to the scarcity of annotated low-light datasets and the loss of visual information
under poor illumination. Recent domain adaptation techniques attempt to utilize well-lit labels by
augmenting well-lit images to mimic low-light conditions. But handcrafted augmentations oversimplify
noise patterns, while learning-based methods often fail to preserve high-frequency low-light
characteristics, producing unrealistic images that lead pose models to generalize poorly to real
low-light scenes. Moreover, recent pose estimators rely on image cues through image-to-keypoint
cross-attention, but these cues become unreliable under low-light conditions. To address these
issues, we propose Unsupervised Domain Adaptation for Pose Estimation (UDAPose), a novel framework
that synthesizes low-light images and dynamically fuses visual cues with pose priors for improved
pose estimation. Specifically, our synthesis method incorporates a Direct-Current-based High-Pass
Filter (DHF) and a Low-light Characteristics Injection Module (LCIM) to inject high-frequency
details from input low-light images, overcoming rigidity or the detail loss in existing approaches.
Furthermore, we introduce a Dynamic Control of Attention (DCA) module that adaptively balances image
cues with learned pose priors in the Transformer architecture. Experiments show that UDAPose
outperforms state-of-the-art methods, with notable AP gains of 10.1 (56.4%) on the ExLPose-test hard
set (LL-H) and 7.4 (31.4%) in cross-dataset validation on EHPT-XC.

## Key concepts

- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-pose-estimation|Human Pose Estimation]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]

## Source note

- [[sources/1690 - UDAPose - Unsupervised Domain Adaptation for Low-Light Human Pose Estimation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Haopeng, Ai, Yihao, Kim, Kabeen, Tan, Robby T., Chen, Yixin, Wang, Bo

