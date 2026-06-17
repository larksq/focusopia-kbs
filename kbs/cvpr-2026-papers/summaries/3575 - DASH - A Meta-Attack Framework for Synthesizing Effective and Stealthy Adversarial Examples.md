---
doc_type: short
full_text: sources/3575 - DASH - A Meta-Attack Framework for Synthesizing Effective and Stealthy Adversarial Examples.md
---

# 3575. DASH: A Meta-Attack Framework for Synthesizing Effective and Stealthy Adversarial Examples

**Source type:** CVPR 2026 accepted paper
**Paper title:** DASH: A Meta-Attack Framework for Synthesizing Effective and Stealthy Adversarial Examples
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Al_Nomaan_Nafi_DASH_A_Meta-Attack_Framework_for_Synthesizing_Effective_and_Stealthy_Adversarial_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Al_Nomaan_Nafi_DASH_A_Meta-Attack_Framework_for_Synthesizing_Effective_and_Stealthy_Adversarial_CVPR_2026_paper.pdf

## Abstract-backed summary

Numerous techniques have been proposed for generating adversarial examples under strict Lp-norm
constraints. However, such norm-bounded examples often fail to align well with human perception, and
only a few methods specifically explore perceptually aligned adversarial examples. Moreover, it
remains unclear whether insights from Lp-constrained attacks can be effectively leveraged to improve
perceptual efficacy. In this paper, we introduce DASH, a differentiable meta-attack framework that
generates effective and perceptually aligned adversarial examples by strategically composing
existing Lp-based attack methods. DASH operates in a multi-stage fashion: at each stage, it
aggregates candidate adversarial examples from multiple base attacks using learned, adaptive weights
and propagates the result to the next stage. A meta-loss function guides this process by jointly
minimizing misclassification loss and perceptual distortion, enabling the framework to dynamically
modulate the contribution of each base attack throughout the stages. We evaluate DASH on
adversarially trained robust models across CIFAR-10, CIFAR-100, and ImageNet while considering
visual perception metrics (e.g. SSIM, FID, LPIPS) in the perturbation budget (instead of Lp-norm).
Despite relying solely on Lp-constrained based methods, DASH significantly outperforms
state-of-the-art perceptual attacks such as AdvAD, achieving higher attack success rates (e.g.,
20.63% improvement) and superior visual quality, as measured by SSIM, LPIPS, and FID (improvements
of 11, 0.015, and 5.7, respectively). DASH generalizes well to unseen defenses and different
white-box/black-box scenarios, making it a practical and strong baseline for evaluating robustness.

## Key concepts

- [[concepts/adversarial-attacks|Adversarial Attacks]]
- [[concepts/adversarial-robustness|Adversarial Robustness]]
- [[concepts/backdoor-attacks|Backdoor Attacks]]

## Source note

- [[sources/3575 - DASH - A Meta-Attack Framework for Synthesizing Effective and Stealthy Adversarial Examples]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Al Nomaan Nafi, Abdullah, Rahaman, Habibur, Haider, Zafaryab, Mahfuz, Tanzim, Suya, Fnu, Bhunia, Swarup, Chakraborty, Prabuddha

