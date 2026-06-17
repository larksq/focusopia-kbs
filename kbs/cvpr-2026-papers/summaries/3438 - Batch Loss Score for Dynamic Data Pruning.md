---
doc_type: short
full_text: sources/3438 - Batch Loss Score for Dynamic Data Pruning.md
---

# 3438. Batch Loss Score for Dynamic Data Pruning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Batch Loss Score for Dynamic Data Pruning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhou_Batch_Loss_Score_for_Dynamic_Data_Pruning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhou_Batch_Loss_Score_for_Dynamic_Data_Pruning_CVPR_2026_paper.pdf

## Abstract-backed summary

Dynamic data pruning accelerates deep learning by selectively omitting less informative samples
during training. While per-sample loss is a common importance metric, obtaining it can be
challenging or infeasible for complex models or loss functions, often requiring significant
implementation effort. This work proposes the Batch Loss Score (BLS), a computationally efficient
alternative using an Exponential Moving Average (EMA) of readily available batch losses to assign
scores to individual samples. We frame the batch loss, from the perspective of a single sample, as a
noisy measurement of its scaled individual loss, with noise originating from stochastic batch
composition. It is formally shown that the EMA mechanism functions as a first-order low-pass filter,
attenuating high-frequency batch composition noise. This yields a score approximating the smoothed
and persistent contribution of the individual sample to the loss, providing a theoretical grounding
for BLS as a proxy for sample importance. BLS demonstrates remarkable code integration simplicity
(three-line injection) and readily adapts existing per-sample loss-based methods (one-line proxy).
Its effectiveness is demonstrated by enhancing two such methods to losslessly prune 20%-50% of
samples across 14 datasets, 11 tasks and 18 models, highlighting its utility and broad
applicability, especially for complex scenarios where per-sample loss is difficult to access. Code
is available at https://github.com/mrazhou/BLS.

## Key concepts

- [[concepts/dynamic-4d-reconstruction|Dynamic 4D Reconstruction]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-grounding|Visual Grounding]]

## Source note

- [[sources/3438 - Batch Loss Score for Dynamic Data Pruning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhou, Qing, Zhao, Bingxuan, Yang, Tao, Zhang, Hongyuan, Gao, Junyu, Wang, Qi

