---
doc_type: short
full_text: sources/1826 - Boosting Self-Supervised Tracking with Contextual Prompts and Noise Learning.md
---

# 1826. Boosting Self-Supervised Tracking with Contextual Prompts and Noise Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Boosting Self-Supervised Tracking with Contextual Prompts and Noise Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zheng_Boosting_Self-Supervised_Tracking_with_Contextual_Prompts_and_Noise_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zheng_Boosting_Self-Supervised_Tracking_with_Contextual_Prompts_and_Noise_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

Learning robust contextual knowledge from unlabeled videos is essential for advancing
self-supervised tracking. However, conventional self-supervised trackers lack effective context
modeling, while existing context association methods based on non-semantic queries struggle to adapt
to unlabeled tracking scenarios, making it difficult to learn reliable contextual cues. In this
work, we propose a novel self-supervised tracking framework, named \tracker, which introduces a
dual-modal context association mechanism that jointly leverages fine-grained semantic prompts and
contextual noise to drive the model toward learning robust tracking representations. Adherent to the
easy-to-hard learning principle, our contextual association mechanism operates based on two stages.
During early training, instance patch tokens (prompts) are assigned to both forward and backward
tracking branches to facilitate the acquisition of tracking knowledge. As training progresses,
contextual noise is gradually injected into the model to perturb feature, encouraging the tracker to
learn robust tracking representations in a more complex feature space. Thus, this novel contextual
association mechanism enables our self-supervised model to learn high-quality tracking
representations from unlabeled videos, while being applied exclusively during training to preserve
efficient inference. Extensive experiments demonstrate the superiority of our method.

## Key concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]
- [[concepts/single-object-tracking|Single Object Tracking]]
- [[concepts/slam|SLAM]]

## Source note

- [[sources/1826 - Boosting Self-Supervised Tracking with Contextual Prompts and Noise Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zheng, Yaozong, Liang, Qihua, Zhong, Bineng, Zeng, Shuimu, Xue, Yuanliang, Li, Ning, Song, Shuxiang

