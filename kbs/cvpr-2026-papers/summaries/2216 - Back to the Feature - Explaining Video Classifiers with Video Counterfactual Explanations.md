---
doc_type: short
full_text: sources/2216 - Back to the Feature - Explaining Video Classifiers with Video Counterfactual Explanations.md
---

# 2216. Back to the Feature: Explaining Video Classifiers with Video Counterfactual Explanations

**Source type:** CVPR 2026 accepted paper
**Paper title:** Back to the Feature: Explaining Video Classifiers with Video Counterfactual Explanations
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Back_to_the_Feature_Explaining_Video_Classifiers_with_Video_Counterfactual_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Back_to_the_Feature_Explaining_Video_Classifiers_with_Video_Counterfactual_CVPR_2026_paper.pdf

## Abstract-backed summary

Counterfactual explanations (CFEs) are minimal and semantically meaningful modifications of the
input of a model that alter the model predictions. They highlight the decisive features the model
relies on, providing contrastive interpretations for classifiers. State-of-the-art visual
counterfactual explanation methods have primarily focused on interpreting image classifiers, leaving
the domain of video models relatively underexplored. For the video CFEs to be useful, they have to
be physically plausible, temporally coherent, and exhibit smooth motion trajectories. Existing CFE
image-based methods, designed to explain image classifiers, lack the capacity to generate temporally
coherent, smooth and physically plausible video CFEs. To address this, we propose Back To The
Feature (BTTF), an optimization framework that generates video CFEs. Our method introduces two novel
features, 1) an optimization scheme to retrieve the initial latent noise conditioned by the first
frame of the input video, 2) a two-stage optimization strategy to enable the search for
counterfactual videos in the vicinity of the input video. Both optimization processes are guided
solely by the target classifier, ensuring the explanation is faithful. To accelerate convergence, we
also introduce a progressive optimization strategy that incrementally increases the number of
denoising steps. Extensive experiments on video datasets such as Shape-Moving (motion
classification), MEAD (emotion classification), and NTU RGB+D (action classification) show that our
BTTF effectively generates valid, visually similar and realistic counterfactual videos that provide
concrete insights into the classifier's decision-making mechanism.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/2216 - Back to the Feature - Explaining Video Classifiers with Video Counterfactual Explanations]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Chao, Che, Chengan, Chen, Xinyue, Tsoka, Sophia, Garcia-Peraza-Herrera, Luis C.

