---
doc_type: source
venue: CVPR 2026
paper_index: 455
---

# 0455. I'm a Map! Interpretable Motion-Attentive Maps: Spatio-Temporally Localizing Concepts in Video Diffusion Transformers

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jun_Im_a_Map_Interpretable_Motion-Attentive_Maps_Spatio-Temporally_Localizing_Concepts_in_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jun_Im_a_Map_Interpretable_Motion-Attentive_Maps_Spatio-Temporally_Localizing_Concepts_in_CVPR_2026_paper.pdf
- Authors: Jun, Youngjun, Kang, Seil, Han, Woojung, Hwang, Seong Jae
- Local PDF: not downloaded

## Linked summary

- [[summaries/0455 - I'm a Map! Interpretable Motion-Attentive Maps - Spatio-Temporally Localizing Concepts in Video Diffusion Transformers]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Abstract

Video Diffusion Transformers (DiTs) have been synthesizing high-quality video with high fidelity
from given text descriptions involving motion. However, understanding how Video DiTs convert motion
words into video remains insufficient. Furthermore, while prior studies on interpretable saliency
maps primarily target objects, motion-related behavior in Video DiTs remains largely unexplored. In
this paper, we investigate concrete motion features that specify when and which object moves for a
given motion concept. First, to spatially localize, we introduce GramCol, which adaptively produces
per-frame saliency maps for any text concept, including both motion and non-motion. Second, we
propose a motion-feature selection algorithm to obtain an Interpretable Motion-Attentive Map (IMAP)
that localizes motion spatially and temporally. Our method discovers concept saliency maps without
the need for any gradient calculation or parameter update. Experimentally, our method shows
outstanding localization capability on the motion localization task and zero-shot video semantic
segmentation, providing interpretable and clearer saliency maps for both motion and non-motion
concepts.

