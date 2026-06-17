---
doc_type: source
venue: CVPR 2026
paper_index: 2655
---

# 2655. Single-step Diffusion-based Video Coding with Semantic-Temporal Guidance

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xue_Single-step_Diffusion-based_Video_Coding_with_Semantic-Temporal_Guidance_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xue_Single-step_Diffusion-based_Video_Coding_with_Semantic-Temporal_Guidance_CVPR_2026_paper.pdf
- Authors: Xue, Naifu, Jia, Zhaoyang, Li, Jiahao, Li, Bin, Zheng, Zihan, Zhang, Yuan, Lu, Yan
- Local PDF: not downloaded

## Linked summary

- [[summaries/2655 - Single-step Diffusion-based Video Coding with Semantic-Temporal Guidance]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/instruction-based-video-editing|Instruction-Based Video Editing]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Abstract

While traditional and neural video codecs (NVCs) have achieved remarkable rate-distortion
performance, improving perceptual quality at low bitrates remains challenging. Some NVCs incorporate
perceptual or adversarial objectives but still suffer from artifacts due to limited generation
capacity, whereas others leverage pretrained diffusion models to improve quality at the cost of high
sampling complexity. To overcome these challenges, we propose S2VC, a Single Step diffusion-based
Video Codec that integrates a conditional coding framework with an efficient single-step diffusion
generator, enabling realistic reconstruction at low bitrates with reduced sampling cost. Recognizing
the importance of semantic conditioning in single-step diffusion, we introduce Contextual Semantic
Guidance to extract frame-adaptive semantics from buffered features. This guidance replaces text
captions with efficient, fine-grained conditioning, thereby improving generation realism. In
addition, Temporal Consistency Guidance is incorporated into the diffusion U-Net to enforce temporal
coherence across frames and ensure stable generation. Extensive experiments show that S2VC delivers
state-of-the-art perceptual quality with an average bitrate saving of 51.62% over prior perceptual
method, underscoring the promise of single-step diffusion for efficient, high-quality video
compression. Project: https://onedc-codec.github.io/s2vc/

