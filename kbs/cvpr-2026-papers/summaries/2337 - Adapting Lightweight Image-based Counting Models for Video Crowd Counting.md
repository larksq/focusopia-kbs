---
doc_type: short
full_text: sources/2337 - Adapting Lightweight Image-based Counting Models for Video Crowd Counting.md
---

# 2337. Adapting Lightweight Image-based Counting Models for Video Crowd Counting

**Source type:** CVPR 2026 accepted paper
**Paper title:** Adapting Lightweight Image-based Counting Models for Video Crowd Counting
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shu_Adapting_Lightweight_Image-based_Counting_Models_for_Video_Crowd_Counting_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shu_Adapting_Lightweight_Image-based_Counting_Models_for_Video_Crowd_Counting_CVPR_2026_paper.pdf

## Abstract-backed summary

Video crowd counting aims to predict the people count in each frame of a video. It requires
effectively leveraging spatio-temporal (ST) information in videos while satisfying real-time
constraints. However, most existing methods use ST information from neighboring frames through
auxiliary extraction and fusion modules---resulting in large computational cost and the need to
buffer multiple frames during inference. Such designs limit their practicality in real-world
applications with limited computational resources or stringent real-time requirements. To address
these issues, we revisit video crowd counting from the perspective of lightweight image-based
counting models that enable real-time deployment under limited resources. We analytically define ST
information in a model-independent and statistically interpretable manner, and incorporate it into
training via a statistical regularizer that effectively enhances model performance without adding
modules or inference overhead. Most framework hyperparameters are further formulated as statistical
inference problems, allowing automatic estimation from data and consequently efficient adaptation to
new scenarios.Our framework unifies video crowd counting and image-based counting models under a
compact, principled formulation that is lightweight, portable, and efficient. We also establish
theoretical foundations for adapting image-based counting models to video crowd counting and achieve
state-of-the-art accuracy and efficiency across six benchmarks, including challenging DRONECROWD and
VSCROWD.

## Key concepts

- [[concepts/test-time-adaptation|Test-Time Adaptation]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/2337 - Adapting Lightweight Image-based Counting Models for Video Crowd Counting]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Shu, Weibo, Chan, Antoni B.

