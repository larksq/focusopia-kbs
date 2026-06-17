---
doc_type: short
full_text: sources/2981 - Learning from Oblivion - Predicting Knowledge-Overflowed Weights via Retrodiction of Forgetting.md
---

# 2981. Learning from Oblivion: Predicting Knowledge-Overflowed Weights via Retrodiction of Forgetting

**Source type:** CVPR 2026 accepted paper
**Paper title:** Learning from Oblivion: Predicting Knowledge-Overflowed Weights via Retrodiction of Forgetting
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jang_Learning_from_Oblivion_Predicting_Knowledge-Overflowed_Weights_via_Retrodiction_of_Forgetting_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jang_Learning_from_Oblivion_Predicting_Knowledge-Overflowed_Weights_via_Retrodiction_of_Forgetting_CVPR_2026_paper.pdf

## Abstract-backed summary

Pre-trained weights have become a cornerstone of modern deep learning, enabling efficient knowledge
transfer and improving downstream task performance, especially in data-scarce scenarios. However, a
fundamental question remains: how can we obtain better pre-trained weights that encapsulate more
knowledge beyond the given dataset? In this work, we introduce KNowledge-Overflowed Weights (KNOW)
prediction, a novel strategy that leverages structured forgetting and its inversion to synthesize
knowledge-enriched weights. Our key insight is that sequential fine-tuning on progressively
downsized datasets induces a structured forgetting process, which can be modeled and reversed to
recover knowledge as if trained on a larger dataset. We construct a dataset of weight transitions
governed by this controlled forgetting and employ meta-learning to model weight prediction
effectively. Specifically, our KNowledge-Overflowed Weights Nowcaster (KNOWN) acts as a hyper-model
that learns the general evolution of weights and predicts enhanced weights with improved
generalization. Extensive experiments across diverse datasets and architectures demonstrate that
KNOW prediction consistently outperforms Naive fine-tuning and simple weight prediction, leading to
superior downstream performance. Our work provides a new perspective on reinterpreting forgetting
dynamics to push the limits of knowledge transfer. The code and pre-trained model are available at
https://github.com/jjh6297/KNOW

## Key concepts

- [[concepts/continual-learning|Continual Learning]]
- [[concepts/machine-unlearning|Machine Unlearning]]

## Source note

- [[sources/2981 - Learning from Oblivion - Predicting Knowledge-Overflowed Weights via Retrodiction of Forgetting]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jang, Jinhyeok, Kim, Jaehong, Kim, Jung Uk

