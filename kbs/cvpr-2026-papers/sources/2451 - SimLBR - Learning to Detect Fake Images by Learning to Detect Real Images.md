---
doc_type: source
venue: CVPR 2026
paper_index: 2451
---

# 2451. SimLBR: Learning to Detect Fake Images by Learning to Detect Real Images

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Dhakal_SimLBR_Learning_to_Detect_Fake_Images_by_Learning_to_Detect_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Dhakal_SimLBR_Learning_to_Detect_Fake_Images_by_Learning_to_Detect_CVPR_2026_paper.pdf
- Authors: Dhakal, Aayush, Khanal, Subash, Sastry, Srikumar, Arndt, Jacob, Dias, Philipe, Lunga, Dalton, Jacobs, Nathan
- Local PDF: not downloaded

## Linked summary

- [[summaries/2451 - SimLBR - Learning to Detect Fake Images by Learning to Detect Real Images]]

## Concepts

- [[concepts/ai-generated-image-detection|AI-Generated Image Detection]]

## Abstract

The rapid advancement of generative models has made the detection of AI-generated images a critical
challenge for both research and society. Recent works have shown that most state-of-the-art fake
image detection methods overfit to their training data and catastrophically fail when evaluated on
curated hard test sets with strong distribution shifts. In this work, we argue that it is more
principled to learn a tight decision boundary around the real image distribution and treat the fake
category as a sink class. To this end, we propose SimLBR, a simple and efficient framework for fake
image detection with Latent Blending Regularization (LBR). Our method significantly improves
cross-generator generalization, achieving up to +24.85% accuracy and +69.62% recall on the
challenging Chameleon benchmark. SimLBR is also highly efficient, training orders of magnitude
faster than existing approaches. Furthermore, we emphasize the need for reliability-oriented
evaluation in fake image detection, introducing risk-adjusted metrics and worst-case estimates to
better assess model robustness. All the code and models are availabe at: \href
https://github.com/mvrl/SimLBR https://github.com/mvrl/SimLBR .

