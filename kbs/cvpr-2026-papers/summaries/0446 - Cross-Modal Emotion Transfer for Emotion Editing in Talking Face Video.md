---
doc_type: short
full_text: sources/0446 - Cross-Modal Emotion Transfer for Emotion Editing in Talking Face Video.md
---

# 0446. Cross-Modal Emotion Transfer for Emotion Editing in Talking Face Video

**Source type:** CVPR 2026 accepted paper
**Paper title:** Cross-Modal Emotion Transfer for Emotion Editing in Talking Face Video
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Choi_Cross-Modal_Emotion_Transfer_for_Emotion_Editing_in_Talking_Face_Video_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Choi_Cross-Modal_Emotion_Transfer_for_Emotion_Editing_in_Talking_Face_Video_CVPR_2026_paper.pdf

## Abstract-backed summary

Talking face generation has gained significant attention as a core application of generative
models.To enhance the expressiveness and realism of synthesized videos, emotion editing in talking
face video plays a crucial role.However, existing approaches often limit expressive flexibility and
struggle to generate extended emotions.Label-based methods represent emotions with discrete
categories, which fail to capture a wide range of emotions.Audio-based methods can leverage
emotionally rich speech signals--and even benefit from expressive text-to-speech (TTS)
synthesis--but they fail to express the target emotions because emotions and linguistic contents are
entangled in emotional speeches.Images-based methods, on the other hand, rely on target reference
images to guide emotion transfer, yet they require high-quality frontal views and face challenges in
acquiring reference data for extended emotions (e.g., sarcasm).To address these limitations, we
propose Cross-Modal Emotion Transfer (C-MET), a novel approach that generates facial expressions
based on speeches by modeling emotion semantic vectors between speech and visual feature
spaces.C-MET leverages a large-scale pretrained audio encoder and a disentangled facial expression
encoder to learn emotion semantic vectors that represent the difference between two different
emotional embeddings across modalities.Extensive experiments on the MEAD and CREMA-D datasets
demonstrate that our method improves emotion accuracy by 14% over state-of-the-art methods, while
generating expressive talking face videos--even for unseen extended emotions. Code, checkpoint, and
demo are available at https://chanhyeok-choi.github.io/C-MET/.

## Key concepts

- [[concepts/talking-face-generation|Talking Face Generation]]
- [[concepts/talking-head-generation|Talking Head Generation]]
- [[concepts/talking-head-synthesis|Talking Head Synthesis]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Source note

- [[sources/0446 - Cross-Modal Emotion Transfer for Emotion Editing in Talking Face Video]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Choi, Chanhyuk, Kim, Taesoo, Lee, Donggyu, Jung, Siyeol, Kim, Taehwan

