---
doc_type: short
full_text: sources/0019 - White-Balance First, Adjust Later - Cross-Camera Color Constancy via Vision-Language Evaluation.md
---

# 0019. White-Balance First, Adjust Later: Cross-Camera Color Constancy via Vision-Language Evaluation

**Source type:** CVPR 2026 accepted paper
**Paper title:** White-Balance First, Adjust Later: Cross-Camera Color Constancy via Vision-Language Evaluation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_White-Balance_First_Adjust_Later_Cross-Camera_Color_Constancy_via_Vision-Language_Evaluation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_White-Balance_First_Adjust_Later_Cross-Camera_Color_Constancy_via_Vision-Language_Evaluation_CVPR_2026_paper.pdf

## Abstract-backed summary

Color constancy aims to keep object colors consistent under varying illumination. Cross-camera
generalization in color constancy remains challenging because learning-based models often overfit to
the color response characteristics of the training camera, resulting in degraded performance on
images captured by other cameras. We propose VLM-CC, a feedback-guided framework that formulates
color constancy as an iterative refinement process. Instead of directly estimating the illuminant
from raw input, VLM-CC performs iterative correction driven by vision-language model (VLM)-based
evaluation. At each iteration, the image is white-balanced using the current estimate and converted
to pseudo-sRGB. A lightweight LoRA-tuned VLM then assesses the corrected image, identifying the
dominant residual color cast and providing qualitative feedback. This feedback is mapped to a
residual illumination direction (red, green, or blue) and used to update the illuminant estimate
until convergence. Our key idea is to reframe color constancy as an iterative perceptual feedback
problem, leveraging VLM evaluation instead of direct RGB regression. By replacing direct RGB
estimation with VLM-guided perceptual feedback, VLM-CC achieves state-of-the-art robustness in
cross-camera color constancy across multiple datasets.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0019 - White-Balance First, Adjust Later - Cross-Camera Color Constancy via Vision-Language Evaluation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Shuwei, Tan, Lei, Tan, Robby T.

