---
doc_type: source
venue: CVPR 2026
paper_index: 520
---

# 0520. VoxTell: Free-Text Promptable Universal 3D Medical Image Segmentation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Rokuss_VoxTell_Free-Text_Promptable_Universal_3D_Medical_Image_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Rokuss_VoxTell_Free-Text_Promptable_Universal_3D_Medical_Image_Segmentation_CVPR_2026_paper.pdf
- Authors: Rokuss, Maximilian, Langenberg, Moritz, Kirchhoff, Yannick, Isensee, Fabian, Hamm, Benjamin, Ulrich, Constantin, Regnery, Sebastian, Bauer, Lukas, Katsigiannopulos, Efthimios, Norajitra, Tobias, Maier-Hein, Klaus
- Local PDF: not downloaded

## Linked summary

- [[summaries/0520 - VoxTell - Free-Text Promptable Universal 3D Medical Image Segmentation]]

## Concepts

- [[concepts/medical-image-segmentation|Medical Image Segmentation]]
- [[concepts/open-vocabulary-3d-perception|Open-Vocabulary 3D Perception]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

We introduce VoxTell, a vision-language model for text-prompted volumetric medical image
segmentation. It maps free-form descriptions, from single words to full clinical sentences, to 3D
masks. Trained on 62K+ CT, MRI, and PET volumes spanning 1K+ anatomical and pathological classes,
VoxTell uses multi-stage vision-language fusion across decoder layers to align textual and visual
features at multiple scales. It achieves state-of-the-art zero-shot performance across modalities on
unseen datasets, excelling on familiar concepts while generalizing to related unseen classes.
Extensive experiments further demonstrate strong cross-modality transfer, robustness to linguistic
variations and clinical language, as well as accurate instance-specific segmentation from real-world
text. Code is available at: https://github.com/MIC-DKFZ/VoxTell

