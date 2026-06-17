---
doc_type: short
full_text: sources/0736 - GazeMoE - Perception of Gaze Target with Mixture-Of-Experts.md
---

# 0736. GazeMoE: Perception of Gaze Target with Mixture-Of-Experts

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** GazeMoE: Perception of Gaze Target with Mixture-Of-Experts
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.06256v1
- PDF: https://arxiv.org/pdf/2603.06256v1

## Abstract-backed summary

Estimating human gaze target from visible images is a critical task for robots to understand human
attention, yet the development of generalizable neural architectures and training paradigms remains
challenging. While recent advances in pre-trained vision foundation models offer promising avenues
for locating gaze targets, the integration of multi-modal cues -- including eyes, head poses,
gestures, and contextual features -- demands adaptive and efficient decoding mechanisms. Inspired by
Mixture-of-Experts (MoE) for adaptive domain expertise in large vision-language models, we propose
GazeMoE, a novel end-to-end framework that selectively leverages gaze-target-related cues from a
frozen foundation model through MoE modules. To address class imbalance in gaze target
classification (in-frame vs. out-of-frame) and enhance robustness, GazeMoE incorporates a
class-balancing auxiliary loss alongside strategic data augmentations, including region-specific
cropping and photometric transformations. Extensive experiments on benchmark datasets demonstrate
that our GazeMoE achieves state-of-the-art performance, outperforming existing methods on
challenging gaze estimation tasks. The code and pre-trained models are released at
https://huggingface.co/zdai257/GazeMoE

## Key concepts

- [[concepts/multi-modal|Multi Modal]]
- [[concepts/pre-trained|Pre Trained]]
- [[concepts/recent-advances|Recent Advances]]
- [[concepts/remains-challenging|Remains Challenging]]

## Source note

- [[sources/0736 - GazeMoE - Perception of Gaze Target with Mixture-Of-Experts]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Zhuangzhuang Dai, Zhongxi Lu, Vincent G. Zakka, Luis J. Manso, Jose M Alcaraz Calero, Chen Li

