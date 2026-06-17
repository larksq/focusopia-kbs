---
doc_type: source
venue: CVPR 2026
paper_index: 3106
---

# 3106. EEGiT: Teaching Vision Transformers to Understand the EEG signal

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhou_EEGiT_Teaching_Vision_Transformers_to_Understand_the_EEG_signal_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhou_EEGiT_Teaching_Vision_Transformers_to_Understand_the_EEG_signal_CVPR_2026_paper.pdf
- Authors: Zhou, Jiahao, Xu, Chenghao, Wang, Wei, Yang, Erkun, Deng, Cheng
- Local PDF: not downloaded

## Linked summary

- [[summaries/3106 - EEGiT - Teaching Vision Transformers to Understand the EEG signal]]

## Concepts

- [[concepts/adversarial-robustness|Adversarial Robustness]]
- [[concepts/ai-generated-image-detection|AI-Generated Image Detection]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]

## Abstract

Decoding visual stimuli from electroencephalography (EEG) signals is a crucial step toward practical
brain-computer interfaces (BCIs). However, this task requires large-scale and high-quality EEG-image
paired datasets. Compared with abundant image data, the limited EEG recordings restrict the decoding
models' performance. To address this challenge, we propose EEGiT, a framework that converts
sequential EEG signals into image-like EEG patches and enables the direct use of a pretrained Vision
Transformer (ViT) as the EEG encoder. To preserve the spatial topology of brain regions and minimize
distributional differences across channels, we group EEG electrodes according to anatomical
structures and apply linear interpolation along the spatial dimension. We then resample the EEG
signals to align the structure of EEG patches with that of image patches in ViT. This design
encourages effective transfer of visual priors learned from large-scale image datasets to EEG
representation learning. Experiments on the THINGS-EEG and EEG-3D datasets show that fine-tuning
pretrained ViTs improves EEG-to-image retrieval and EEG-based visual classification, while
maintaining robustness and strong cross-subject generalization. These results demonstrate a
promising direction for leveraging powerful vision models to mitigate data scarcity in EEG decoding.

