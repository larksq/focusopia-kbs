---
doc_type: short
full_text: sources/1431 - Frame2Freq - Spectral Adapters for Fine-Grained Video Understanding.md
---

# 1431. Frame2Freq: Spectral Adapters for Fine-Grained Video Understanding

**Source type:** CVPR 2026 accepted paper
**Paper title:** Frame2Freq: Spectral Adapters for Fine-Grained Video Understanding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ponbagavathi_Frame2Freq_Spectral_Adapters_for_Fine-Grained_Video_Understanding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ponbagavathi_Frame2Freq_Spectral_Adapters_for_Fine-Grained_Video_Understanding_CVPR_2026_paper.pdf

## Abstract-backed summary

Adapting image-pretrained backbones to video typically relies on time-domain adapters tuned to a
single temporal scale. Our experiments show that these modules pick up static image cues and very
fast flicker changes, while overlooking medium-speed motion. Capturing dynamics across multiple
time-scales is, however, crucial for fine-grained temporal analysis (i.e., opening vs. closing
bottle).To address this, we introduce Frame2Freq -- a family of frequency-aware adapters that
perform spectral encoding during image-to-video adaptation of pretrained Vision Foundation Models
(VFMs), improving fine-grained action recognition. Frame2Freq uses Fast Fourier Transform (FFT)
along time and learns frequency-band specific embeddings that adaptively highlight the most
discriminative frequency ranges. Across five fine-grained activity recognition datasets, Frame2Freq
outperforms prior PEFT methods and even surpasses fully fine-tuned models on four of them. These
results provide encouraging evidence, that frequency analysis methods are a powerful tool for
modeling temporal dynamics in image-to-video transfer.

## Key concepts

- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/parameter-efficient-fine-tuning|Parameter-Efficient Fine-Tuning]]
- [[concepts/video-understanding|Video Understanding]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/1431 - Frame2Freq - Spectral Adapters for Fine-Grained Video Understanding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ponbagavathi, Thinesh Thiyakesan, Seibold, Constantin, Roitberg, Alina

