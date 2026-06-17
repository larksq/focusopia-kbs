---
doc_type: source
venue: CVPR 2026
paper_index: 1223
---

# 1223. PureCC: Pure Learning for Text-to-Image Concept Customization

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liao_PureCC_Pure_Learning_for_Text-to-Image_Concept_Customization_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liao_PureCC_Pure_Learning_for_Text-to-Image_Concept_Customization_CVPR_2026_paper.pdf
- Authors: Liao, Zhichao, Xian, Xiaole, Li, Qingyu, Qin, Wenyu, Wang, Meng, Xie, Weicheng, Song, Siyang, Feng, Pingfa, Zeng, Long, Pan, Liang
- Local PDF: not downloaded

## Linked summary

- [[summaries/1223 - PureCC - Pure Learning for Text-to-Image Concept Customization]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Abstract

Existing concept customization methods have achieved remarkable outcomes in high-fidelity and
multi-concept customization. However, they often neglect the influence on the original model's
behavior and capabilities when learning new personalized concepts. To address this issue, we propose
PureCC. PureCC introduces a novel decoupled learning objective for concept customization, which
combines the implicit guidance of the target concept with the original conditional prediction. This
separated form enables PureCC to substantially focus on the original model during training.
Moreover, based on this objective, PureCC designs a dual-branch training pipeline that includes a
frozen extractor providing purified target concept representations as implicit guidance and a
trainable flow model producing the original conditional prediction, jointly achieving pure learning
for personalized concepts. Furthermore, PureCC introduces a novel adaptive guidance scale l* to
dynamically adjust the guidance strength of the target concept, balancing customization fidelity and
model preservation. Extensive experiments show that PureCC achieves state-of-the-art performance in
preserving the original behavior and capabilities while enabling high-fidelity concept
customization.

