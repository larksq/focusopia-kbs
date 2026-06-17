---
doc_type: short
full_text: sources/2521 - H-Sets - Hessian-Guided Discovery of Set-Level Feature Interactions in Image Classifiers.md
---

# 2521. H-Sets: Hessian-Guided Discovery of Set-Level Feature Interactions in Image Classifiers

**Source type:** CVPR 2026 accepted paper
**Paper title:** H-Sets: Hessian-Guided Discovery of Set-Level Feature Interactions in Image Classifiers
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Mehrotra_H-Sets_Hessian-Guided_Discovery_of_Set-Level_Feature_Interactions_in_Image_Classifiers_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Mehrotra_H-Sets_Hessian-Guided_Discovery_of_Set-Level_Feature_Interactions_in_Image_Classifiers_CVPR_2026_paper.pdf

## Abstract-backed summary

Feature attribution methods explain the predictions of deep neural networks by assigning importance
scores to individual input features. However, most existing methods focus solely on marginal
effects, overlooking feature interactions, where groups of features jointly influence model output.
Such interactions are especially important in image classification tasks, where semantic meaning
often arises from pixel interdependencies rather than isolated features. Existing interaction-based
methods for images are either coarse (e.g., superpixel-only) or, fail to satisfy core
interpretability axioms. In this work, we introduce H-Sets, a novel two-stage framework for
discovering and attributing higher-order feature interactions in image classifiers. First, we detect
locally interacting pairs via input Hessians and recursively merge them into semantically coherent
sets; segmentation from Segment Anything (SAM) is used as a spatial grouping prior but can be
replaced by other segmentations. Second, we attribute each set with IDG-Vis, a set-level extension
of Integrated Directional Gradients that integrates directional gradients along pixel-space paths
and aggregates them with Harsanyi dividends. While Hessians introduce additional compute at the
detection stage, this targeted cost consistently yields saliency maps that are sparser and more
faithful. Evaluations across VGG, ResNet, DenseNet and MobileNet models on ImageNet and CUB datasets
show that H-Sets generate more interpretable and faithful saliency maps compared to existing
methods.

## Key concepts

- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/image-quality-assessment|Image Quality Assessment]]
- [[concepts/open-vocabulary-segmentation|Open-Vocabulary Segmentation]]

## Source note

- [[sources/2521 - H-Sets - Hessian-Guided Discovery of Set-Level Feature Interactions in Image Classifiers]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Mehrotra, Ayushi, Bhusal, Dipkamal, Clifford, Michael, Rastogi, Nidhi

