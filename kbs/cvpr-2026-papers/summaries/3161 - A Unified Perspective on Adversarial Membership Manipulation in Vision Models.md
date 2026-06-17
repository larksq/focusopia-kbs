---
doc_type: short
full_text: sources/3161 - A Unified Perspective on Adversarial Membership Manipulation in Vision Models.md
---

# 3161. A Unified Perspective on Adversarial Membership Manipulation in Vision Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** A Unified Perspective on Adversarial Membership Manipulation in Vision Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Gao_A_Unified_Perspective_on_Adversarial_Membership_Manipulation_in_Vision_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Gao_A_Unified_Perspective_on_Adversarial_Membership_Manipulation_in_Vision_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Membership inference attacks (MIAs) aim to determine whether a specific data point was part of a
model's training set, serving as effective tools for evaluating privacy leakage of vision models.
However, existing MIAs implicitly assume honest query inputs, and their adversarial robustness
remains unexplored. We show that MIAs for vision models expose a previously overlooked adversarial
surface: adversarial membership manipulation, where imperceptible perturbations can reliably push
non-member images into the member region of state-of-the-art MIAs. In this paper, we provide the
first unified perspective on this phenomenon by analyzing its mechanism and implications. We begin
by demonstrating that adversarial membership fabrication is consistently effective across diverse
architectures and datasets. We then reveal a distinctive geometric signature--a characteristic
gradient-norm collapse trajectory--that reliably separates fabricated from true members despite
their nearly identical semantic representations. Building on this insight, we introduce a principled
detection strategy grounded in gradient-geometry signals and develop a robust inference framework
that substantially mitigates adversarial manipulation. Extensive experiments show that fabrication
is broadly effective, while our detection and robust inference strategies significantly enhance
resilience. This work establishes the first comprehensive framework for adversarial membership
manipulation in vision models.

## Key concepts

- [[concepts/adversarial-robustness|Adversarial Robustness]]
- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/3161 - A Unified Perspective on Adversarial Membership Manipulation in Vision Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Gao, Ruize, Zhou, Kaiwen, Chen, Yongqiang, Liu, Feng

