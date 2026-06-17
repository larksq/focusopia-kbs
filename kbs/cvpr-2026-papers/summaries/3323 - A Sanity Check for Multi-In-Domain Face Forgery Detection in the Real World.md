---
doc_type: short
full_text: sources/3323 - A Sanity Check for Multi-In-Domain Face Forgery Detection in the Real World.md
---

# 3323. A Sanity Check for Multi-In-Domain Face Forgery Detection in the Real World

**Source type:** CVPR 2026 accepted paper
**Paper title:** A Sanity Check for Multi-In-Domain Face Forgery Detection in the Real World
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cheng_A_Sanity_Check_for_Multi-In-Domain_Face_Forgery_Detection_in_the_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cheng_A_Sanity_Check_for_Multi-In-Domain_Face_Forgery_Detection_in_the_CVPR_2026_paper.pdf

## Abstract-backed summary

Existing methods for deepfake detection aim to develop generalizable detectors. Although
"generalizable" could be the ultimate target once and for all, with limited training forgeries and
domains, it appears idealistic to expect generalization that covers entirely unseen variations,
especially given the diversity, advancement, and vast volume of real-world deepfakes. Therefore,
introducing large-scale multi-domain data for training can be feasible and important for real-world
applications.However, within such a multi-domain scenario, the differences between multiple domains,
rather than the subtle real/fake distinctions, dominate the feature space. As a result, despite
detectors being able to relatively separate real and fake within each domain (i.e., high AUC), they
struggle with single-image real/fake judgments in domain-unspecified conditions (i.e., low ACC).In
this paper, we first define a new research paradigm named Multi-In-Domain Face Forgery Detection
(MID-FFD), which includes sufficient volumes of real-fake domains for training. Then, the detector
should provide definitive real-fake judgments to the domain-unspecified inputs, which simulate the
frame-by-frame independent detection scenario in the real world. Meanwhile, to address the
domain-dominant issue, we propose a two-stage, model-agnostic framework termed DevDet (\underline
Dev eloper for \underline Det ector) to amplify real/fake differences and make them dominant in the
feature space. DevDet consists of a Face Forgery Developer (FFDev) and a Dose-Adaptive detector
Fine-Tuning strategy (DAFT). Experiments demonstrate our superiority in effectively predicting
real-fake under the MID-FFD scenario while maintaining original generalization ability to unseen
data.

## Key concepts

- [[concepts/ai-generated-image-detection|AI-Generated Image Detection]]
- [[concepts/deepfake-detection|Deepfake Detection]]
- [[concepts/synthetic-media-detection|Synthetic Media Detection]]

## Source note

- [[sources/3323 - A Sanity Check for Multi-In-Domain Face Forgery Detection in the Real World]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cheng, Jikang, Yan, Renye, Yan, Zhiyuan, Gan, Yaozhong, Zhang, Xueyi, Wang, Zhongyuan, Peng, Wei, Liang, Ling

