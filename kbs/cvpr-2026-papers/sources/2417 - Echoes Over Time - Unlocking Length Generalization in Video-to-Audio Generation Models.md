---
doc_type: source
venue: CVPR 2026
paper_index: 2417
---

# 2417. Echoes Over Time: Unlocking Length Generalization in Video-to-Audio Generation Models

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Simon_Echoes_Over_Time_Unlocking_Length_Generalization_in_Video-to-Audio_Generation_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Simon_Echoes_Over_Time_Unlocking_Length_Generalization_in_Video-to-Audio_Generation_Models_CVPR_2026_paper.pdf
- Authors: Simon, Christian, Ishii, Masato, Wang, Wei-Yao, Saito, Koichi, Hayakawa, Akio, Shim, Dongseok, Zhong, Zhi, Cui, Shuyang, Shibuya, Takashi, Takahashi, Shusuke, Mitsufuji, Yuki
- Local PDF: not downloaded

## Linked summary

- [[summaries/2417 - Echoes Over Time - Unlocking Length Generalization in Video-to-Audio Generation Models]]

## Concepts

- [[concepts/audio-visual-generation|Audio-Visual Generation]]
- [[concepts/audio-visual-learning|Audio-Visual Learning]]
- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/video-generation|Video Generation]]

## Abstract

Scaling multimodal alignment between video and audio is challenging, particularly due to limited
data and the mismatch between text descriptions and frame-level video information. In this work, we
tackle the scaling challenge in multimodal-to-audio generation, examining whether models trained on
short instances can generalize to longer ones during testing. To tackle this challenge, we present
multimodal hierarchical networks so-called MMHNet, an enhanced extension of state-of-the-art
video-to-audio models. Our approach integrates a hierarchical method and non-causal Mamba to support
long-form audio generation. Our proposed method significantly improves long audio generation up to
more than 5 minutes. We also prove that training short and testing long is possible in the
video-to-audio generation tasks without training on the longer durations. We show in our experiments
that our proposed method could achieve remarkable results on long-video to audio benchmarks, beating
prior works in video-to-audio tasks. Moreover, we showcase our model capability in generating more
than 5 minutes, while prior video-to-audio methods fall short in generating with long durations. Our
project page: https://echoesovertime.github.io

