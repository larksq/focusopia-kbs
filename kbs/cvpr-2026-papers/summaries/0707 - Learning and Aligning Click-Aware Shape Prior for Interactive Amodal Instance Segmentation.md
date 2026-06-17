---
doc_type: short
full_text: sources/0707 - Learning and Aligning Click-Aware Shape Prior for Interactive Amodal Instance Segmentation.md
---

# 0707. Learning and Aligning Click-Aware Shape Prior for Interactive Amodal Instance Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Learning and Aligning Click-Aware Shape Prior for Interactive Amodal Instance Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Learning_and_Aligning_Click-Aware_Shape_Prior_for_Interactive_Amodal_Instance_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Learning_and_Aligning_Click-Aware_Shape_Prior_for_Interactive_Amodal_Instance_CVPR_2026_paper.pdf

## Abstract-backed summary

Amodal instance segmentation aims to segment both visible and occluded regions of object instance,
which are challenging due to lacking inference support under occlusion. Most existing methods employ
the prior knowledge about object mask (shape prior) to support the amodal estimation, but the shape
prior is not always compatible for object instances in the test stage. In this paper, we explore the
task of interactive amodal segmentation, where a few user clicks are available for better segmenting
the complete masks of object instances. For this task, we propose a novel framework based on
learning and aligning click-aware shape prior (termed ClickPriorNet). Specifically, we propose to
learn click-aware shape prior with triplet loss, which forces the retrieved shape priors to have
higher IoU with the ground-truth of target instance and thus could exactly facilitate the
prediction. Besides, considering the inevitable mismatch between shape prior and target instance, we
propose to adaptively align the shape prior with deformable attention. Overall, our model could make
full use of the interactive clicks to retrieve and align shape priors, and thus could estimate more
complete masks. Extensive experiments on three benchmark datasets demonstrate the effectiveness of
our method. Code is available at https://github.com/chenbys/ClickPriorNet.

## Key concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/0707 - Learning and Aligning Click-Aware Shape Prior for Interactive Amodal Instance Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Junjie, Lin, Junwei, Hong, Ren, Liu, Shengjie, Fang, Yuming, Qian, Feng, Zuo, Yifan

