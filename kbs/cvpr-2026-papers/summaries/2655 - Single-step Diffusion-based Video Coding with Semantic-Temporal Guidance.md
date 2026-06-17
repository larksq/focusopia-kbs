---
doc_type: short
full_text: sources/2655 - Single-step Diffusion-based Video Coding with Semantic-Temporal Guidance.md
---

# 2655. Single-step Diffusion-based Video Coding with Semantic-Temporal Guidance

**Source type:** CVPR 2026 accepted paper
**Paper title:** Single-step Diffusion-based Video Coding with Semantic-Temporal Guidance
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xue_Single-step_Diffusion-based_Video_Coding_with_Semantic-Temporal_Guidance_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xue_Single-step_Diffusion-based_Video_Coding_with_Semantic-Temporal_Guidance_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/instruction-based-video-editing|Instruction-Based Video Editing]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Source note

- [[sources/2655 - Single-step Diffusion-based Video Coding with Semantic-Temporal Guidance]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xue, Naifu, Jia, Zhaoyang, Li, Jiahao, Li, Bin, Zheng, Zihan, Zhang, Yuan, Lu, Yan

