---
doc_type: short
full_text: sources/0535 - SldprtNet - A Large-Scale Multimodal Dataset for CAD Generation in Language-Driven 3D Design.md
---

# 0535. SldprtNet: A Large-Scale Multimodal Dataset for CAD Generation in Language-Driven 3D Design

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** SldprtNet: A Large-Scale Multimodal Dataset for CAD Generation in Language-Driven 3D Design
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.13098v1
- PDF: https://arxiv.org/pdf/2603.13098v1

## Abstract-backed summary

We introduce SldprtNet, a large-scale dataset comprising over 242,000 industrial parts, designed for
semantic-driven CAD modeling, geometric deep learning, and the training and fine-tuning of
multimodal models for 3D design. The dataset provides 3D models in both .step and .sldprt formats to
support diverse training and testing. To enable parametric modeling and facilitate dataset
scalability, we developed supporting tools, an encoder and a decoder, which support 13 types of CAD
commands and enable lossless transformation between 3D models and a structured text representation.
Additionally, each sample is paired with a composite image created by merging seven rendered views
from different viewpoints of the 3D model, effectively reducing input token length and accelerating
inference. By combining this image with the parameterized text output from the encoder, we employ
the lightweight multimodal language model Qwen2.5-VL-7B to generate a natural language description
of each part's appearance and functionality. To ensure accuracy, we manually verified and aligned
the generated descriptions, rendered images, and 3D models. These descriptions, along with the
parameterized modeling scripts, rendered images, and 3D model files, are fully aligned to construct
SldprtNet. To assess its effectiveness, we fine-tuned baseline models on a dataset subset, comparing
image-plus-text inputs with text-only inputs. Results confirm the necessity and value of multimodal
datasets for CAD generation. It features carefully selected real-world industrial parts, supporting
tools for scalable dataset expansion, diverse modalities, and ensured diversity in model complexity
and geometric features, making it a comprehensive multimodal dataset built for semantic-driven CAD
modeling and cross-modal learning.

## Key concepts

- [[concepts/fine-tuning|Fine Tuning]]
- [[concepts/language-action|Language Action]]
- [[concepts/natural-language|Natural Language]]
- [[concepts/natural-language-instructions|Natural Language Instructions]]

## Source note

- [[sources/0535 - SldprtNet - A Large-Scale Multimodal Dataset for CAD Generation in Language-Driven 3D Design]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Ruogu Li, Sikai Li, Yao Mu, Mingyu Ding

