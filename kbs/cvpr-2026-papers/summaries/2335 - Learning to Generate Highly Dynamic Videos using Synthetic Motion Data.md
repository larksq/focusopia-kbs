---
doc_type: short
full_text: sources/2335 - Learning to Generate Highly Dynamic Videos using Synthetic Motion Data.md
---

# 2335. Learning to Generate Highly Dynamic Videos using Synthetic Motion Data

**Source type:** CVPR 2026 accepted paper
**Paper title:** Learning to Generate Highly Dynamic Videos using Synthetic Motion Data
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jin_Learning_to_Generate_Highly_Dynamic_Videos_using_Synthetic_Motion_Data_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jin_Learning_to_Generate_Highly_Dynamic_Videos_using_Synthetic_Motion_Data_CVPR_2026_paper.pdf

## Abstract-backed summary

Despite recent progress, video diffusion models still struggle to synthesize realistic videos
involving highly dynamic motions or requiring fine-grained motion controllability. A central
limitation lies in the scarcity of such examples in commonly used training datasets. To address
this, we introduce DynaVid, a video synthesis framework that leverages synthetic motion data in
training, which is represented as optical flow and rendered using computer graphics pipelines. This
approach offers two key advantages. First, synthetic motion offers diverse motion patterns and
precise control signals that are difficult to obtain from real data. Second, unlike rendered videos
with artificial appearances, rendered optical flow encodes only motion and is decoupled from
appearance, thereby preventing models from reproducing the unnatural look of synthetic videos.
Building on this idea, DynaVid adopts a two-stage generation framework: a motion generator first
synthesizes motion, and then a motion-guided video generator produces video frames conditioned on
that motion. This decoupled formulation enables the model to learn dynamic motion patterns from
synthetic data while preserving visual realism from real-world videos. We validate our framework on
two challenging scenarios, vigorous human motion generation and extreme camera motion control, where
existing datasets are particularly limited. Extensive experiments demonstrate that DynaVid improves
the realism and controllability in dynamic motion generation and camera motion control.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Source note

- [[sources/2335 - Learning to Generate Highly Dynamic Videos using Synthetic Motion Data]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jin, Wonjoon, Won, Jiyun, Han, Janghyeok, Dai, Qi, Luo, Chong, Baek, Seung-Hwan, Cho, Sunghyun

