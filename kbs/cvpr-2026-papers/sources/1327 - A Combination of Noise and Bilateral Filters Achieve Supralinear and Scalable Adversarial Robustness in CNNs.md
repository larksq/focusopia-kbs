---
doc_type: source
venue: CVPR 2026
paper_index: 1327
---

# 1327. A Combination of Noise and Bilateral Filters Achieve Supralinear and Scalable Adversarial Robustness in CNNs

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Stalder_A_Combination_of_Noise_and_Bilateral_Filters_Achieve_Supralinear_and_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Stalder_A_Combination_of_Noise_and_Bilateral_Filters_Achieve_Supralinear_and_CVPR_2026_paper.pdf
- Authors: Stalder, Nicolas, Grewe, Benjamin F., Saponati, Matteo, Aceituno, Pau Vilimelis
- Local PDF: not downloaded

## Linked summary

- [[summaries/1327 - A Combination of Noise and Bilateral Filters Achieve Supralinear and Scalable Adversarial Robustness in CNNs]]

## Concepts

- [[concepts/adversarial-attacks|Adversarial Attacks]]
- [[concepts/adversarial-robustness|Adversarial Robustness]]

## Abstract

The vulnerability of deep neural networks to adversarial examples poses a significant challenge for
real-world deployment. Existing techniques to enhance deep network robustness rely on adversarial
training, an approach that is powerful but computationally intensive and typically tailored to
specific attack types. To address these limitations, existing works have explored techniques such as
adding gaussian noise or filtering images, both of which can boost the network robustness to various
adversarial attacks, albeit modestly. Here, we theoretically demonstrate that these two approaches
enhance robustness against adversarial attacks through complementary mechanisms, resulting in
supralinear robustness when combined.Building on this insight, we experimentally show that a simple
preprocessor combining Gaussian noise and bilateral filtering yields supralinear improvements in
adversarial robustness with minimal computational cost. Next, we combine our preprocessor with
adversarial training and test on RobustBench to assess its supralinear improvement over
state-of-the-art defenses. First, this combination ranks second on AutoAttack and third overall,
while using only ~35% of the training FLOPs, using a model with 50% less parametets, trained with
~33% of the epochs and ~15% the data compared to state-of-the-art defenses. Second, our method
scales efficiently, matching the accuracy of competing models with roughly 2-8x less total compute
across ~3 orders of magnitude. Overall, our approach provides a principled and easily integrable
framework for enhancing adversarial robustness, offering negligible computational overhead and a
simple yet theoretically grounded design.

