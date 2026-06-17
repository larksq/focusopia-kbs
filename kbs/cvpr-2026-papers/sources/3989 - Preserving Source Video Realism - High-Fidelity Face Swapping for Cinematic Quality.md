---
doc_type: source
venue: CVPR 2026
paper_index: 3989
---

# 3989. Preserving Source Video Realism: High-Fidelity Face Swapping for Cinematic Quality

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Luo_Preserving_Source_Video_Realism_High-Fidelity_Face_Swapping_for_Cinematic_Quality_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Luo_Preserving_Source_Video_Realism_High-Fidelity_Face_Swapping_for_Cinematic_Quality_CVPR_2026_paper.pdf
- Authors: Luo, Zekai, Du, Zongze, Zhu, Zhouhang, Zhong, Hao, Zhu, Muzhi, Wang, Wen, Xi, Yuling, Jing, Chenchen, Chen, Hao, Shen, Chunhua
- Local PDF: not downloaded

## Linked summary

- [[summaries/3989 - Preserving Source Video Realism - High-Fidelity Face Swapping for Cinematic Quality]]

## Concepts

- [[concepts/image-editing|Image Editing]]
- [[concepts/instruction-based-video-editing|Instruction-Based Video Editing]]
- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/video-editing|Video Editing]]

## Abstract

Video face swapping is crucial in film and entertainment production, where achieving high fidelity
and temporal consistency over long and complex video sequences remains a significant challenge.
Inspired by recent advances in reference-guided image editing, we explore whether rich visual
attributes from source videos can be similarly leveraged to enhance both fidelity and temporal
coherence in video face swapping. Building on this insight, this work presents LivingSwap, the first
video reference guided face swapping model. Our approach employs keyframes as conditioning signals
to inject the target identity, enabling flexible and controllable editing. By combining keyframe
conditioning with video reference guidance, the model performs temporal stitching to ensure stable
identity preservation and high-fidelity reconstruction across long video sequences. To address the
scarcity of data for reference-guided training, we construct a paired face-swapping dataset,
Face2Face, and further reverse the data pairs to ensure reliable ground-truth supervision. Extensive
experiments demonstrate that our method achieves state-of-the-art results, seamlessly integrating
the target identity with the source video's expressions, lighting, and motion, while significantly
reducing manual effort in production workflows. Project webpage:
https://aim-uofa.github.io/LivingSwap

