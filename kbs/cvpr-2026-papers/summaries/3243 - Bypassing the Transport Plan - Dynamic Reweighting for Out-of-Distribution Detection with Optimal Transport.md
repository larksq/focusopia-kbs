---
doc_type: short
full_text: sources/3243 - Bypassing the Transport Plan - Dynamic Reweighting for Out-of-Distribution Detection with Optimal Transport.md
---

# 3243. Bypassing the Transport Plan: Dynamic Reweighting for Out-of-Distribution Detection with Optimal Transport

**Source type:** CVPR 2026 accepted paper
**Paper title:** Bypassing the Transport Plan: Dynamic Reweighting for Out-of-Distribution Detection with Optimal Transport
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xiao_Bypassing_the_Transport_Plan_Dynamic_Reweighting_for_Out-of-Distribution_Detection_with_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xiao_Bypassing_the_Transport_Plan_Dynamic_Reweighting_for_Out-of-Distribution_Detection_with_CVPR_2026_paper.pdf

## Abstract-backed summary

Semi-supervised learning (SSL) has achieved remarkable progress by leveraging both limited labeled
data and abundant unlabeled data. However, unlabeled datasets often contain out-of-distribution
(OOD) samples from unknown classes, which can lead to performance degradation in open-set SSL
scenarios. Current OOD detection methods are constrained by the absence of labeled OOD samples.
Although optimal transport (OT) has proven to be effective to provide pseudo OOD scores for
supervised learning, it still faces two main challenges, i.e., the unavoidable problem of finding
the optimal transport plan and the unreliable OOD score caused by dense solutions. To overcome thess
limitations, we propose a novel open-set OOD detection model named **DREW**, which leverages
**D**ynamic **REW**eighting approach for OT-based OOD detection. Specifically, we start by
formulating OOD detection as a semi-unbalanced optimal transport (SemiUOT) problem. The proposed
DREW model can dynamically transform SemiUOT into the classical OT formula and then directly obtain
the pseudo OOD score from the new source distribution weights. Contrary to existing OT-based
methods, DREW provides theoretically grounded and more accurate pseudo OOD scores, while avoiding
the direct computation of the transport plan. Empirical results demonstrate the superiority of DREW
in terms of both accuracy and efficiency. Extensive analytical experiments are conducted to
elucidate the properties of each component.

## Key concepts

- [[concepts/flow-matching|Flow Matching]]
- [[concepts/out-of-distribution-detection|Out-of-Distribution Detection]]

## Source note

- [[sources/3243 - Bypassing the Transport Plan - Dynamic Reweighting for Out-of-Distribution Detection with Optimal Transport]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xiao, Yang, Liu, Weiming, Dan, Jun, Xu, Tengyue, Wang, Fan, Yu, Hua, Dong, Junhao, Liu, Jiao, Dong, Shunjie, Qi, Lianyong

