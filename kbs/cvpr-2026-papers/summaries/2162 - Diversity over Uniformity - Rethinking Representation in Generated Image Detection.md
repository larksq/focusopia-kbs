---
doc_type: short
full_text: sources/2162 - Diversity over Uniformity - Rethinking Representation in Generated Image Detection.md
---

# 2162. Diversity over Uniformity: Rethinking Representation in Generated Image Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** Diversity over Uniformity: Rethinking Representation in Generated Image Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/He_Diversity_over_Uniformity_Rethinking_Representation_in_Generated_Image_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/He_Diversity_over_Uniformity_Rethinking_Representation_in_Generated_Image_Detection_CVPR_2026_paper.pdf

## Abstract-backed summary

With the rapid advancement of generative models, generated image detection has become an important
task in visual forensics. Although existing methods have achieved remarkable progress, they often
rely, after training, on only a small subset of highly salient forgery cues, which limits their
ability to generalize to unseen generative mechanisms. We argue that reliably generated image
detection should not depend on a single decision path but should preserve multiple judgment
perspectives, enabling the model to understand the differences between real and generated images
from diverse viewpoints. Based on this idea, we propose an anti-feature-collapse learning framework
that filters task-irrelevant components and suppresses excessive overlap among different forgery
cues in the representation space, preventing discriminative information from collapsing into a few
dominant feature directions. This design maintains diverse and complementary evidence within the
model, reduces reliance on a small set of salient cues, and enhances robustness under unseen
generative settings. Extensive experiments on multiple public benchmarks demonstrate that the
proposed method significantly outperforms the state-of-the-art approaches in cross-model scenarios,
achieving an accuracy improvement of 5.02% and exhibiting superior generalization and detection
reliability. The source code is available at https://github.com/Yanmou-Hui/DoU.

## Key concepts

- [[concepts/ai-generated-image-detection|AI-Generated Image Detection]]
- [[concepts/media-forensics|Media Forensics]]
- [[concepts/synthetic-media-detection|Synthetic Media Detection]]

## Source note

- [[sources/2162 - Diversity over Uniformity - Rethinking Representation in Generated Image Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: He, Qinghui, Zhang, Haifeng, Qin, Qiao, Liu, Bo, Bi, Xiuli, Xiao, Bin

