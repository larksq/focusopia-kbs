---
doc_type: short
full_text: sources/1029 - Markovian Scale Prediction - A New Era of Visual Autoregressive Generation.md
---

# 1029. Markovian Scale Prediction: A New Era of Visual Autoregressive Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Markovian Scale Prediction: A New Era of Visual Autoregressive Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Markovian_Scale_Prediction_A_New_Era_of_Visual_Autoregressive_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Markovian_Scale_Prediction_A_New_Era_of_Visual_Autoregressive_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Visual AutoRegressive modeling (VAR) based on next-scale prediction has revitalized autoregressive
visual generation. Although its full-context dependency, i.e., modeling all previous scales for
next-scale prediction, facilitates more stable and comprehensive representation learning by
leveraging complete information flow, the resulting computational inefficiency and substantial
overhead severely hinder VAR's practicality and scalability. This motivates us to develop a new VAR
model with better performance and efficiency without full-context dependency. To address this, we
reformulate VAR as a non-full-context Markov process, proposing Markov-VAR. It is achieved via
Markovian Scale Prediction: we treat each scale as a Markov state and introduce a sliding window
that compresses certain previous scales into a compact history vector to compensate for historical
information loss owing to non-full-context dependency. Integrating the history vector with the
Markov state yields a representative dynamic state that evolves under a Markov process. Extensive
experiments demonstrate that Markov-VAR is extremely simple yet highly effective: Compared to VAR on
ImageNet, Markov-VAR reduces FID by 10.5% (256x256) and decreases peak memory consumption by 83.8%
(1024x1024). We believe Markov-VAR can serve as a foundation for future research on visual
autoregressive generation and other downstream tasks. Project Page.

## Key concepts

- [[concepts/autoregressive-generation|Autoregressive Generation]]
- [[concepts/autoregressive-image-generation|Autoregressive Image Generation]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/visual-autoregressive-models|Visual Autoregressive Models]]

## Source note

- [[sources/1029 - Markovian Scale Prediction - A New Era of Visual Autoregressive Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Yu, Liu, Jingyi, Shi, Yiwei, Zhang, Qi, Miao, Duoqian, Wang, Changwei, Cao, Longbing

