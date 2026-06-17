---
doc_type: source
venue: CVPR 2026
paper_index: 96
---

# 0096. A Frame is Worth One Token: Efficient Generative World Modeling with Delta Tokens

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kerssies_A_Frame_is_Worth_One_Token_Efficient_Generative_World_Modeling_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kerssies_A_Frame_is_Worth_One_Token_Efficient_Generative_World_Modeling_CVPR_2026_paper.pdf
- Authors: Kerssies, Tommie, Berton, Gabriele, He, Ju, Yu, Qihang, Ma, Wufei, de Geus, Daan, Dubbelman, Gijs, Chen, Liang-Chieh
- Local PDF: not downloaded

## Linked summary

- [[summaries/0096 - A Frame is Worth One Token - Efficient Generative World Modeling with Delta Tokens]]

## Concepts

- [[concepts/token-compression|Token Compression]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]
- [[concepts/visual-tokenization|Visual Tokenization]]
- [[concepts/world-models|World Models]]

## Abstract

Anticipating diverse future states is a central challenge in video world modeling. Discriminative
world models produce deterministic predictions that implicitly average over possible futures, while
existing generative world models remain computationally expensive. Recent work demonstrates that
predicting the future in the feature space of a vision foundation model (VFM), rather than a latent
space optimized for pixel reconstruction, requires significantly fewer world model parameters.
However, most such approaches remain discriminative. In this work, we introduce DeltaWorld, a
generative VFM-based world model that efficiently generates diverse plausible futures. At the core
of DeltaWorld is DeltaTok, a tokenizer that encodes the feature difference between consecutive
frames into a single continuous "delta" token, reducing video from a three-dimensional
spatio-temporal representation to a one-dimensional temporal sequence. For example, this yields a
1,024x token reduction with 512x512 frames. Delta tokens enable efficient and effective
multi-hypothesis training, where many diverse futures are generated in parallel and only the best is
supervised. At inference, this leads to diverse predictions in a single forward pass. Experiments on
dense forecasting tasks demonstrate that DeltaWorld forecasts futures that more closely align with
real-world outcomes, while having over 35x fewer parameters and using 2,000x fewer FLOPs than
existing generative world models. Project page: https://deltatok.github.io.

