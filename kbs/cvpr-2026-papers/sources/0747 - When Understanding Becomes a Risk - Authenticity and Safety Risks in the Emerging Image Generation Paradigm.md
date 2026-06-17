---
doc_type: source
venue: CVPR 2026
paper_index: 747
---

# 0747. When Understanding Becomes a Risk: Authenticity and Safety Risks in the Emerging Image Generation Paradigm

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Leng_When_Understanding_Becomes_a_Risk_Authenticity_and_Safety_Risks_in_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Leng_When_Understanding_Becomes_a_Risk_Authenticity_and_Safety_Risks_in_CVPR_2026_paper.pdf
- Authors: Leng, Ye, Chu, Junjie, Li, Mingjie, Lin, Chenhao, Shen, Chao, Backes, Michael, Shen, Yun, Zhang, Yang
- Local PDF: not downloaded

## Linked summary

- [[summaries/0747 - When Understanding Becomes a Risk - Authenticity and Safety Risks in the Emerging Image Generation Paradigm]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-safety|Multimodal Safety]]

## Abstract

Recently, multimodal large language models (MLLMs) have emerged as a unified paradigm for language
and image generation. Compared with diffusion models, MLLMs possess a much stronger capability for
semantic understanding, enabling them to process more complex textual inputs and comprehend richer
contextual meanings. However, this enhanced semantic ability may also introduce new and potentially
greater safety risks. Taking diffusion models as a reference point, we systematically analyze and
compare the safety risks of emerging MLLMs along two dimensions: unsafe content generation and fake
image synthesis. Across multiple unsafe generation benchmark datasets, we observe that MLLMs tend to
generate more unsafe images than diffusion models. This difference partly arises because diffusion
models often fail to interpret abstract prompts, producing corrupted outputs, whereas MLLMs can
comprehend these prompts and generate unsafe content. For current advanced fake image detectors,
MLLM-generated images are also notably harder to identify. Even when detectors are retrained with
MLLMs-specific data, they can still be bypassed by simply providing MLLMs with longer and more
descriptive inputs. Our measurements indicate that the emerging safety risks of the cutting-edge
generative paradigm, MLLMs, have not been sufficiently recognized, posing new challenges to
real-world safety.

