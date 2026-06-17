---
doc_type: short
full_text: sources/2256 - SAM2Text - Towards Prompt-Free and Multi-Resolution Video Scene Text Segmentation.md
---

# 2256. SAM2Text: Towards Prompt-Free and Multi-Resolution Video Scene Text Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** SAM2Text: Towards Prompt-Free and Multi-Resolution Video Scene Text Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_SAM2Text_Towards_Prompt-Free_and_Multi-Resolution_Video_Scene_Text_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_SAM2Text_Towards_Prompt-Free_and_Multi-Resolution_Video_Scene_Text_Segmentation_CVPR_2026_paper.pdf

## Abstract-backed summary

We introduce a novel method for video Scene Text Segmentation (STS), a task critical for
understanding dynamic visual content. Despite the success of foundation models like Segment Anything
Model 2 (SAM2) in generic segmentation, their application to video STS is hindered by the reliance
on external prompts, limited output resolution, and instability in video sequences. To address
these, we present a comprehensive framework based on SAM2. First, we fine-tune the image encoder
using LoRA and integrate a self-prompting module, enabling the model to autonomously generate
text-specific prompts. Second, we augment the decoder with additional upsampling branches at 512x512
and 1024x1024 resolutions, complementing the original 256x256 output to produce high-fidelity,
multi-resolution masks. Third, we enhance the memory mechanism by combining short-term memory with a
top-k selection strategy, ensuring temporally consistent and stable segmentation across video
frames. A significant obstacle in video STS is data scarcity. To this end, we contribute two
datasets: STS-SynthV, containing 1,410 synthetic video clips generated via FlowText, and STS-RealV,
comprising 660 meticulously annotated real-world video sequences. Extensive experiments demonstrate
that our method achieves state-of-the-art performance on multiple video and image scene text
benchmarks. The data and code:https://github.com/insuper-zhang/SAM2Text/.

## Key concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/2256 - SAM2Text - Towards Prompt-Free and Multi-Resolution Video Scene Text Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Jing-Yao, Zhang, Heng, Zhang, Mingsen, Yang, Binbin, Yin, Fei

