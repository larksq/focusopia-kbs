---
doc_type: short
full_text: sources/1958 - TANGO - Text-Anchored Guided Optimization for Robust Fine-tuning Vision-Language Models under Label Noise.md
---

# 1958. TANGO: Text-Anchored Guided Optimization for Robust Fine-tuning Vision-Language Models under Label Noise

**Source type:** CVPR 2026 accepted paper
**Paper title:** TANGO: Text-Anchored Guided Optimization for Robust Fine-tuning Vision-Language Models under Label Noise
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ma_TANGO_Text-Anchored_Guided_Optimization_for_Robust_Fine-tuning_Vision-Language_Models_under_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ma_TANGO_Text-Anchored_Guided_Optimization_for_Robust_Fine-tuning_Vision-Language_Models_under_CVPR_2026_paper.pdf

## Abstract-backed summary

Fine-tuning large-scale Vision-Language Models (VLMs) is crucial for specialized tasks, but their
performance is often undermined by the label noise prevalent in real-world datasets. Traditional
approaches to learning with noisy labels typically rely on a self-referential loop, using a model's
own predictions to correct errors. While recent VLM-specific methods have begun to leverage
cross-modal information to aid in noise detection, we explore an alternative direction: using the
text modality not just to identify noise, but to establish a source of ground truth that is fully
independent of the training data's potentially corrupt labels. To this end, we propose Text-ANchored
Guided Optimization (TANGO), a framework centered on "semantic anchors"--a set of pure, immutable
reference points generated from diverse text descriptions. Building upon these anchors, our approach
reframes two key aspects of learning with noisy labels. First, we replace the conventional linear
classifier with a parameter-free Text-Anchored Classifier, making predictions a direct, weighted
consensus of the clean anchors. Second, we introduce an Anchor-Guided Refinement mechanism that
validates each sample's given label against this external ground truth, providing a more robust
signal for sample selection and label correction. Extensive experiments demonstrate that this
approach achieves competitive and often state-of-the-art performance. Our code will be publicly
available.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1958 - TANGO - Text-Anchored Guided Optimization for Robust Fine-tuning Vision-Language Models under Label Noise]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ma, Tengfei, Pan, Weiran, Wei, Wei

