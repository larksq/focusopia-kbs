---
doc_type: short
full_text: sources/3874 - Differentially Private 2D Human Pose Estimation.md
---

# 3874. Differentially Private 2D Human Pose Estimation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Differentially Private 2D Human Pose Estimation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sivangi_Differentially_Private_2D_Human_Pose_Estimation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sivangi_Differentially_Private_2D_Human_Pose_Estimation_CVPR_2026_paper.pdf

## Abstract-backed summary

Human pose estimation (HPE) underpins critical applications in healthcare, activity recognition, and
human-computer interaction. However, the privacy implications of processing sensitive visual data
present significant deployment barriers in critical domains. %Conventional anonymization techniques
offer weak protection and are unquantifiable, while Differential Privacy (DP) provides formal
guarantees but often results in steep performance costs.We introduce the first unified framework for
differentially private 2D Human Pose Estimation (2D-HPE) that achieves strong privacy-utility
trade-offs for structured visual prediction through complementary noise mitigation mechanisms. Our
Feature-Projective DP integrates: (1) subspace projection that reduces noise variance by a factor
k/p by restricting gradient updates to a k-principal subspace within the full p-dimensional
parameter space, and (2) feature-level privacy, which selectively privatizes sensitive features
while retaining public visual cues. Together these mechanisms yield a multiplicative utility gain
under formal privacy constraints.%We further propose a feature-projective hybrid that combines both
the mechanisms within a single post-processing framework.Extensive experiments on MPII and HumanART
datasets across privacy budgets (\varepsilon \in \ 0.2, 0.4, 0.6, 0.8\ ), clipping thresholds (C \in
\ 0.01, 0.1, 1.0\ ) and training strategies demonstrate consistent improvements over vanilla DP-SGD.
At \varepsilon=0.8, our method achieves 82.61% PCKh@0.5, recovering 73% of the privacy induced
performance gap. Cross-dataset evaluation on the HumanART confirms generalization (51.6 AP). Our
study provides the first rigorous benchmark and a practical blueprint for privacy-preserving pose
estimation in sensitive, real-world applications. Our source code will be made public on acceptance.

## Key concepts

- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-pose-estimation|Human Pose Estimation]]
- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/visual-slam|Visual SLAM]]

## Source note

- [[sources/3874 - Differentially Private 2D Human Pose Estimation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Sivangi, Kaushik Bhargav, Henderson, Paul, Deligianni, Fani

